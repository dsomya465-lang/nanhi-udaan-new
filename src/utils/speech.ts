import { useCallback, useEffect, useRef, useState } from 'react';
import type { AutoPlayItem, Lang } from '../types';

let cachedVoices: SpeechSynthesisVoice[] = [];
let activeUtterance: SpeechSynthesisUtterance | null = null;
let globalSpeechToken = 0;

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

function splitIntoChunks(text: string, maxLen = 160): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  // Prefer splitting on sentence boundaries (Hindi danda, period, question, exclamation)
  const sentences = clean.split(/(?<=[।.!?])\s+/);
  const chunks: string[] = [];
  let current = '';

  for (const s of sentences) {
    const part = s.trim();
    if (!part) continue;
    if (part.length > maxLen) {
      if (current) {
        chunks.push(current);
        current = '';
      }
      // Fallback split on commas or spaces
      const words = part.split(/\s+/);
      let buf = '';
      for (const w of words) {
        if ((buf + ' ' + w).trim().length > maxLen) {
          if (buf) chunks.push(buf.trim());
          buf = w;
        } else {
          buf = buf ? `${buf} ${w}` : w;
        }
      }
      if (buf) chunks.push(buf.trim());
    } else if ((current + ' ' + part).trim().length > maxLen) {
      if (current) chunks.push(current);
      current = part;
    } else {
      current = current ? `${current} ${part}` : part;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

export function stopSpeaking(): void {
  globalSpeechToken += 1;
  activeUtterance = null;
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
  const chunks = splitIntoChunks(text);
  if (chunks.length === 0 || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    hooks?.onEnd?.();
    return;
  }

  const myToken = ++globalSpeechToken;
  const wasBusy = window.speechSynthesis.speaking || window.speechSynthesis.pending;
  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
    if (wasBusy) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // Ignore restricted synthesis errors
  }

  const speakChunk = (chunkIdx: number) => {
    if (myToken !== globalSpeechToken) return;
    if (chunkIdx >= chunks.length) {
      activeUtterance = null;
      hooks?.onEnd?.();
      return;
    }

    const chunk = chunks[chunkIdx];
    try {
      const utterance = new SpeechSynthesisUtterance(chunk);
      const chosenVoice = pickBestVoice(lang);
      utterance.lang = chosenVoice?.lang || (lang === 'hi' ? 'hi-IN' : 'en-IN');
      if (chosenVoice) utterance.voice = chosenVoice;
      // Slightly slower rate (0.85 - 0.90) and warm natural pitch (1.05) for clarity
      utterance.rate = hooks?.rate ?? (lang === 'hi' ? 0.86 : 0.88);
      utterance.pitch = hooks?.pitch ?? 1.05;
      utterance.volume = 1;

      // Pin active utterance so Chromium never garbage-collects it mid-speech
      activeUtterance = utterance;

      let finished = false;
      const doneChunk = () => {
        if (finished || myToken !== globalSpeechToken) return;
        finished = true;
        window.setTimeout(() => speakChunk(chunkIdx + 1), chunkIdx + 1 < chunks.length ? 90 : 0);
      };

      utterance.onstart = () => {
        if (chunkIdx === 0 && myToken === globalSpeechToken) {
          hooks?.onStart?.();
        }
      };
      utterance.onend = doneChunk;
      utterance.onerror = (ev) => {
        if (myToken !== globalSpeechToken) return;
        // Ignore cancel/interrupt emitted by our own teardown
        if (ev.error === 'canceled' || ev.error === 'interrupted') return;
        doneChunk();
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      if (myToken === globalSpeechToken) {
        activeUtterance = null;
        hooks?.onEnd?.();
      }
    }
  };

  // Give Chromium/Android WebView a tiny breath after cancel() so the next utterance isn't dropped
  if (wasBusy) {
    window.setTimeout(() => speakChunk(0), 65);
  } else {
    speakChunk(0);
  }
}

export function playChime(type: 'tap' | 'correct' | 'wrong' | 'win' = 'tap'): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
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
  const itemsRef = useRef<AutoPlayItem[]>([]);
  const currentIdxRef = useRef(0);
  const shouldLoopRef = useRef(false);

  const clearKeepAlive = () => {
    if (keepAliveRef.current !== null) {
      window.clearInterval(keepAliveRef.current);
      keepAliveRef.current = null;
    }
  };

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const internalStop = useCallback((notifyFinish: boolean) => {
    runIdRef.current += 1;
    clearKeepAlive();
    clearTimer();
    stopSpeaking();
    setIsPlaying(false);
    setActiveId(null);
    const cb = onFinishRef.current;
    onFinishRef.current = null;
    if (notifyFinish) cb?.();
  }, []);

  const stop = useCallback(() => {
    internalStop(true);
  }, [internalStop]);

  const start = useCallback(
    (
      items: AutoPlayItem[],
      startIndex = 0,
      onFinish?: () => void,
      options?: { loop?: boolean }
    ) => {
      // Do NOT fire previous onFinish when restarting/jumping so playScope never flickers to null
      internalStop(false);
      if (!items.length) return;

      itemsRef.current = items;
      shouldLoopRef.current = Boolean(options?.loop);
      onFinishRef.current = onFinish ?? null;
      const myRun = ++runIdRef.current;
      setIsPlaying(true);

      // Keep Chromium / Android WebView speechSynthesis awake during marathon nonstop sessions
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
        const list = itemsRef.current;
        let currentIdx = idx;

        if (currentIdx >= list.length) {
          if (shouldLoopRef.current) {
            currentIdx = 0; // Nonstop: wrap cleanly back to Folder 1!
          } else {
            clearKeepAlive();
            clearTimer();
            setIsPlaying(false);
            setActiveId(null);
            const cb = onFinishRef.current;
            onFinishRef.current = null;
            cb?.();
            return;
          }
        }

        currentIdxRef.current = currentIdx;
        const item = list[currentIdx];
        setActiveId(item.id);
        item.onSelect?.();

        requestAnimationFrame(() => {
          try {
            const el = document.querySelector(`[data-ap-id="${CSS.escape(item.id)}"]`);
            el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          } catch {
            // Ignore scroll errors
          }
        });

        let advanced = false;
        const advance = () => {
          if (advanced || runIdRef.current !== myRun) return;
          advanced = true;
          clearTimer();
          timerRef.current = window.setTimeout(() => step(currentIdx + 1), 380);
        };

        // Generous fallback timeout proportional to chunk count so long stories finish naturally
        // yet playback NEVER gets permanently stuck if a mobile browser drops onend
        const estDurationMs = Math.max(4800, Math.min(45000, item.text.length * 145));
        timerRef.current = window.setTimeout(advance, estDurationMs);

        speakText(item.text, item.lang ?? defaultLang, {
          onEnd: () => {
            clearTimer();
            advance();
          },
        });
      };

      step(startIndex);
    },
    [defaultLang, internalStop]
  );

  const speakOne = useCallback(
    (id: string, text: string, lang?: Lang, onDone?: () => void) => {
      internalStop(true);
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
    [defaultLang, internalStop]
  );

  useEffect(() => () => internalStop(false), [internalStop]);

  return { activeId, isPlaying, start, stop, speakOne };
}
