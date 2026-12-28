import { useCallback, useEffect, useRef, useState } from 'react';
import type { AutoPlayItem, Lang } from '../types';

let cachedVoices: SpeechSynthesisVoice[] = [];

function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const list = window.speechSynthesis.getVoices();
  if (list.length > 0) cachedVoices = list;
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', () => {
    loadVoices();
  });
}

function scoreVoice(v: SpeechSynthesisVoice, targetLang: Lang): number {
  const lang = v.lang.toLowerCase().replace('_', '-');
  const name = v.name.toLowerCase();
  let score = 0;

  if (targetLang === 'hi') {
    if (lang === 'hi-in') score += 100;
    else if (lang.startsWith('hi')) score += 70;
    else return -1;
    if (/natural|neural|google|swara|lekha|kalpana|heera|neerja|madhur|shruti/.test(name)) score += 30;
    if (/female|woman|swara|lekha|kalpana|heera|shruti/.test(name)) score += 10;
  } else {
    if (lang === 'en-in') score += 100;
    else if (lang === 'en-us') score += 88;
    else if (lang === 'en-gb') score += 75;
    else if (lang.startsWith('en')) score += 50;
    else return -1;
    if (/natural|neural|google|neerja|samantha|aria|jenny|veena|rishi|zira/.test(name)) score += 30;
    if (/female|neerja|veena|samantha|aria|jenny/.test(name)) score += 8;
  }
  return score;
}

export function pickBestVoice(targetLang: Lang): SpeechSynthesisVoice | null {
  const voices = loadVoices();
  let best: SpeechSynthesisVoice | null = null;
  let bestScore = -1;
  for (const v of voices) {
    const s = scoreVoice(v, targetLang);
    if (s > bestScore) {
      bestScore = s;
      best = v;
    }
  }
  return best;
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancel errors in restricted browsers
    }
  }
}

export function speakText(
  text: string,
  lang: Lang,
  hooks?: { onStart?: () => void; onEnd?: () => void; rate?: number; pitch?: number }
): void {
  const clean = text.trim();
  if (!clean || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    hooks?.onEnd?.();
    return;
  }

  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(clean);
    const chosenVoice = pickBestVoice(lang);
    utterance.lang = chosenVoice?.lang || (lang === 'hi' ? 'hi-IN' : 'en-IN');
    if (chosenVoice) utterance.voice = chosenVoice;
    // User spec: slightly slower rate (0.85 - 0.90) and natural pitch (1.05)
    utterance.rate = hooks?.rate ?? (lang === 'hi' ? 0.86 : 0.88);
    utterance.pitch = hooks?.pitch ?? 1.05;
    utterance.volume = 1;

    let ended = false;
    const finish = () => {
      if (ended) return;
      ended = true;
      hooks?.onEnd?.();
    };

    utterance.onstart = () => hooks?.onStart?.();
    utterance.onend = finish;
    utterance.onerror = finish;

    window.speechSynthesis.speak(utterance);
  } catch {
    hooks?.onEnd?.();
  }
}

export function playChime(type: 'tap' | 'correct' | 'wrong' | 'win' = 'tap'): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const freqs =
      type === 'correct'
        ? [523.25, 659.25, 783.99]
        : type === 'win'
          ? [523.25, 659.25, 783.99, 1046.5]
          : type === 'wrong'
            ? [290, 230]
            : [640];

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type === 'wrong' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.08);
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.07, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.24);
    });
  } catch {
    // Audio playback optional when blocked
  }
}

export function useAutoPlay(defaultLang: Lang) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const runIdRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const keepAliveRef = useRef<number | null>(null);
  const onFinishRef = useRef<(() => void) | null>(null);

  const clearKeepAlive = () => {
    if (keepAliveRef.current !== null) {
      window.clearInterval(keepAliveRef.current);
      keepAliveRef.current = null;
    }
  };

  const stop = useCallback(() => {
    runIdRef.current += 1;
    clearKeepAlive();
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    stopSpeaking();
    setIsPlaying(false);
    setActiveId(null);
    const cb = onFinishRef.current;
    onFinishRef.current = null;
    cb?.();
  }, []);

  const start = useCallback(
    (
      items: AutoPlayItem[],
      startIndex = 0,
      onFinish?: () => void,
      options?: { loop?: boolean }
    ) => {
      stop();
      if (!items.length) return;
      onFinishRef.current = onFinish ?? null;
      const shouldLoop = Boolean(options?.loop);
      const myRun = ++runIdRef.current;
      setIsPlaying(true);

      // Keep Chromium/Android WebView speechSynthesis awake during long non-stop playback
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        keepAliveRef.current = window.setInterval(() => {
          if (runIdRef.current !== myRun) {
            clearKeepAlive();
            return;
          }
          try {
            if (window.speechSynthesis.paused) {
              window.speechSynthesis.resume();
            }
          } catch {
            // Ignore restricted browser errors
          }
        }, 4000);
      }

      const step = (idx: number) => {
        if (runIdRef.current !== myRun) return;
        let currentIdx = idx;
        if (currentIdx >= items.length) {
          if (shouldLoop) {
            currentIdx = 0; // Non-stop: smoothly restart at Folder 1!
          } else {
            clearKeepAlive();
            setIsPlaying(false);
            setActiveId(null);
            const cb = onFinishRef.current;
            onFinishRef.current = null;
            cb?.();
            return;
          }
        }
        const item = items[currentIdx];
        setActiveId(item.id);
        item.onSelect?.();

        requestAnimationFrame(() => {
          const el = document.querySelector(`[data-ap-id="${CSS.escape(item.id)}"]`);
          el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });

        let advanced = false;
        const advance = () => {
          if (advanced || runIdRef.current !== myRun) return;
          advanced = true;
          if (timerRef.current !== null) window.clearTimeout(timerRef.current);
          timerRef.current = window.setTimeout(() => step(currentIdx + 1), 420);
        };

        // Safety fallback so sequence NEVER stalls even if a mobile browser drops onend
        const estDurationMs = Math.max(4200, Math.min(18000, item.text.length * 130));
        timerRef.current = window.setTimeout(advance, estDurationMs);

        speakText(item.text, item.lang ?? defaultLang, {
          onEnd: () => {
            if (timerRef.current !== null) window.clearTimeout(timerRef.current);
            advance();
          },
        });
      };

      step(startIndex);
    },
    [defaultLang, stop]
  );

  const speakOne = useCallback(
    (id: string, text: string, lang?: Lang, onDone?: () => void) => {
      stop();
      const myRun = ++runIdRef.current;
      onFinishRef.current = onDone ?? null;
      setActiveId(id);
      setIsPlaying(false);
      speakText(text, lang ?? defaultLang, {
        onEnd: () => {
          if (runIdRef.current === myRun) {
            setActiveId(null);
            const cb = onFinishRef.current;
            onFinishRef.current = null;
            cb?.();
          }
        },
      });
    },
    [defaultLang, stop]
  );

  useEffect(() => stop, [stop]);

  return { activeId, isPlaying, start, stop, speakOne };
}
