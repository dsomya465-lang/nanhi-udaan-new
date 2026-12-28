import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, Car, Gamepad2, Mic, Square, Volume2 } from 'lucide-react';
import type { Lang } from '../../types';
import { LiveCat } from '../LiveCat';
import { BalloonPopGame } from '../BalloonPopGame';
import { CarGame } from '../CarGame';
import { playChime } from '../../utils/speech';

type CatPhase = 'starting' | 'listening' | 'speaking' | 'stopped' | 'error';
type FunTab = 'cat' | 'game' | 'car';

interface CopyCatFolderProps {
  lang: Lang;
  suppressAutoStart?: boolean;
}

export function CopyCatFolder({ lang, suppressAutoStart = false }: CopyCatFolderProps) {
  const isHi = lang === 'hi';
  const [tab, setTab] = useState<FunTab>('cat');
  const [phase, setPhase] = useState<CatPhase>('starting');
  const [level, setLevel] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [pitchRate, setPitchRate] = useState<number>(1.42);
  const [repeatCount, setRepeatCount] = useState<number>(0);
  const [petMood, setPetMood] = useState<boolean>(false);

  const runningRef = useRef<boolean>(false);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const silenceTimerRef = useRef<number | null>(null);
  const maxClipTimerRef = useRef<number | null>(null);
  const restartTimerRef = useRef<number | null>(null);
  const petTimerRef = useRef<number | null>(null);
  const pitchRef = useRef<number>(pitchRate);

  useEffect(() => {
    pitchRef.current = pitchRate;
  }, [pitchRate]);

  const clearTimers = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (silenceTimerRef.current !== null) {
      window.clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    if (maxClipTimerRef.current !== null) {
      window.clearTimeout(maxClipTimerRef.current);
      maxClipTimerRef.current = null;
    }
    if (restartTimerRef.current !== null) {
      window.clearTimeout(restartTimerRef.current);
      restartTimerRef.current = null;
    }
  }, []);

  const stopAll = useCallback(
    (finalPhase: CatPhase = 'stopped') => {
      runningRef.current = false;
      clearTimers();

      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        try {
          recorderRef.current.stop();
        } catch {
          // Ignore stop errors
        }
      }
      recorderRef.current = null;

      if (sourceRef.current) {
        try {
          sourceRef.current.stop();
        } catch {
          // Ignore already stopped source
        }
        sourceRef.current = null;
      }

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }

      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
      audioCtxRef.current = null;
      analyserRef.current = null;

      setLevel(0);
      setPhase(finalPhase);
    },
    [clearTimers]
  );

  const pickMimeType = () => {
    if (typeof MediaRecorder === 'undefined') return '';
    const candidates = [
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/mp4',
      'audio/ogg;codecs=opus',
    ];
    for (const c of candidates) {
      if (MediaRecorder.isTypeSupported?.(c)) return c;
    }
    return '';
  };

  const beginListenCycle = useCallback(() => {
    const stream = streamRef.current;
    const audioCtx = audioCtxRef.current;
    const analyser = analyserRef.current;
    if (!runningRef.current || !stream || !audioCtx || !analyser) return;

    clearTimers();
    setPhase('listening');

    const mimeType = pickMimeType();
    let recorder: MediaRecorder;
    try {
      recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
    } catch {
      setErrorMsg(
        isHi
          ? 'इस ब्राउज़र में रिकॉर्डिंग समर्थित नहीं है।'
          : 'Audio recording is not supported in this browser.'
      );
      stopAll('error');
      return;
    }

    recorderRef.current = recorder;
    const chunks: BlobPart[] = [];
    let heardSpeech = false;
    let lastLoudAt = 0;

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    recorder.onstop = async () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (maxClipTimerRef.current !== null) {
        window.clearTimeout(maxClipTimerRef.current);
        maxClipTimerRef.current = null;
      }
      if (!runningRef.current) return;

      if (!heardSpeech || chunks.length === 0) {
        restartTimerRef.current = window.setTimeout(() => {
          if (runningRef.current) beginListenCycle();
        }, 120);
        return;
      }

      const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
      if (blob.size < 1200) {
        restartTimerRef.current = window.setTimeout(() => {
          if (runningRef.current) beginListenCycle();
        }, 120);
        return;
      }

      try {
        if (audioCtx.state === 'suspended') {
          await audioCtx.resume();
        }
        const arrayBuf = await blob.arrayBuffer();
        const audioBuf = await audioCtx.decodeAudioData(arrayBuf.slice(0));
        if (!runningRef.current) return;

        setPhase('speaking');
        setRepeatCount((c) => c + 1);

        // Route playback through a REAL dedicated AnalyserNode so the cat's mouth moves in real time with the audio!
        const src = audioCtx.createBufferSource();
        src.buffer = audioBuf;
        src.playbackRate.value = pitchRef.current;

        const playAnalyser = audioCtx.createAnalyser();
        playAnalyser.fftSize = 256;
        playAnalyser.smoothingTimeConstant = 0.35;

        const gain = audioCtx.createGain();
        gain.gain.value = 1.25;

        src.connect(gain);
        gain.connect(playAnalyser);
        playAnalyser.connect(audioCtx.destination);
        sourceRef.current = src;

        const playData = new Uint8Array(playAnalyser.fftSize);
        const lipSyncLoop = () => {
          if (!runningRef.current || sourceRef.current !== src) return;
          playAnalyser.getByteTimeDomainData(playData);
          let sum = 0;
          for (let i = 0; i < playData.length; i++) {
            const v = (playData[i] - 128) / 128;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / playData.length);
          // Map real loudness sharply to mouth open factor 0..1
          setLevel(Math.min(1, rms * 5.2));
          rafRef.current = requestAnimationFrame(lipSyncLoop);
        };
        rafRef.current = requestAnimationFrame(lipSyncLoop);

        src.onended = () => {
          sourceRef.current = null;
          if (rafRef.current !== null) {
            cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
          }
          setLevel(0);
          if (runningRef.current) {
            restartTimerRef.current = window.setTimeout(() => {
              if (runningRef.current) beginListenCycle();
            }, 260);
          }
        };

        src.start(0);
      } catch {
        if (runningRef.current) {
          restartTimerRef.current = window.setTimeout(() => {
            if (runningRef.current) beginListenCycle();
          }, 180);
        }
      }
    };

    try {
      recorder.start(100);
    } catch {
      return;
    }

    const dataArr = new Uint8Array(analyser.fftSize);
    const monitor = () => {
      if (!runningRef.current || recorder.state !== 'recording') return;
      analyser.getByteTimeDomainData(dataArr);
      let sum = 0;
      for (let i = 0; i < dataArr.length; i++) {
        const v = (dataArr[i] - 128) / 128;
        sum += v * v;
      }
      const rms = Math.sqrt(sum / dataArr.length);
      setLevel(Math.min(1, rms * 5.5));

      const now = performance.now();
      if (rms > 0.032) {
        heardSpeech = true;
        lastLoudAt = now;
        if (silenceTimerRef.current !== null) {
          window.clearTimeout(silenceTimerRef.current);
          silenceTimerRef.current = null;
        }
      } else if (heardSpeech && now - lastLoudAt > 950) {
        try {
          recorder.stop();
        } catch {
          // Ignore stop error
        }
        return;
      }

      rafRef.current = requestAnimationFrame(monitor);
    };
    rafRef.current = requestAnimationFrame(monitor);

    maxClipTimerRef.current = window.setTimeout(() => {
      if (runningRef.current && recorder.state === 'recording') {
        try {
          recorder.stop();
        } catch {
          // Ignore stop error
        }
      }
    }, 5500);
  }, [clearTimers, isHi, stopAll]);

  const startCopyCat = useCallback(async () => {
    stopAll('starting');
    setErrorMsg(null);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setErrorMsg(
        isHi
          ? 'माइक्रोफ़ोन इस डिवाइस या ब्राउज़र में उपलब्ध नहीं है।'
          : 'Microphone is not available on this device or browser.'
      );
      setPhase('error');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
        video: false,
      });

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) {
        stream.getTracks().forEach((t) => t.stop());
        setErrorMsg(isHi ? 'ऑडियो सिस्टम उपलब्ध नहीं है।' : 'Web Audio is unavailable in this browser.');
        setPhase('error');
        return;
      }

      const audioCtx = new AudioCtx();
      if (audioCtx.state === 'suspended') {
        await audioCtx.resume();
      }
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);

      streamRef.current = stream;
      audioCtxRef.current = audioCtx;
      analyserRef.current = analyser;
      runningRef.current = true;

      beginListenCycle();
    } catch {
      setErrorMsg(
        isHi
          ? 'माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया माइक अनुमति चालू करके दोबारा "शुरू करें" दबाएं।'
          : 'Microphone permission was blocked. Please allow microphone access and tap Start.'
      );
      setPhase('error');
    }
  }, [beginListenCycle, isHi, stopAll]);

  // Auto-start when entering the Copy Cat tab manually, but stay quiet when Play All tours Folder 11
  useEffect(() => {
    if (tab === 'cat' && !suppressAutoStart) {
      startCopyCat();
    } else {
      stopAll('stopped');
    }
    return () => {
      stopAll('stopped');
      if (petTimerRef.current !== null) window.clearTimeout(petTimerRef.current);
    };
  }, [tab, suppressAutoStart, startCopyCat, stopAll]);

  const handlePetCat = () => {
    playChime('win');
    setPetMood(true);
    if (petTimerRef.current !== null) window.clearTimeout(petTimerRef.current);
    petTimerRef.current = window.setTimeout(() => setPetMood(false), 950);
  };

  const isRunning = phase === 'listening' || phase === 'speaking' || phase === 'starting';

  return (
    <div className="space-y-6">
      {/* Fun & Game Sub-Tabs */}
      <div className="flex flex-wrap justify-center gap-3" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'cat'}
          onClick={() => setTab('cat')}
          className={`btn-3d px-5 py-2.5 text-sm sm:text-base ${
            tab === 'cat' ? 'btn-pink' : 'btn-white'
          }`}
        >
          <Mic className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{isHi ? 'कॉपी कैट' : 'Copy Cat'}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'game'}
          onClick={() => setTab('game')}
          className={`btn-3d px-5 py-2.5 text-sm sm:text-base ${
            tab === 'game' ? 'btn-violet' : 'btn-white'
          }`}
        >
          <Gamepad2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{isHi ? 'गुब्बारे फोड़ो गेम' : 'Balloon Pop Game'}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'car'}
          onClick={() => setTab('car')}
          className={`btn-3d px-5 py-2.5 text-sm sm:text-base ${
            tab === 'car' ? 'btn-orange' : 'btn-white'
          }`}
        >
          <Car className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{isHi ? 'कार गेम' : 'Car Game'}</span>
        </button>
      </div>

      {tab === 'cat' ? (
        <div className="mx-auto max-w-2xl text-center">
          <div className="panel-3d flex flex-col items-center p-6 sm:p-8">
            <div
              className={`mb-4 inline-flex items-center gap-2 font-display text-lg font-bold ${
                phase === 'speaking'
                  ? 'text-pink-600'
                  : phase === 'listening'
                    ? 'text-emerald-700'
                    : phase === 'error'
                      ? 'text-rose-600'
                      : 'text-[#675b7c]'
              }`}
            >
              {phase === 'listening' && <Mic className="h-5 w-5" aria-hidden="true" />}
              {phase === 'speaking' && <Volume2 className="h-5 w-5" aria-hidden="true" />}
              <span>
                {phase === 'starting' && (isHi ? 'माइक चालू हो रहा है...' : 'Starting microphone...')}
                {phase === 'listening' && (isHi ? 'सुन रही हूँ... कुछ बोलिए!' : 'Listening... Say something!')}
                {phase === 'speaking' && (isHi ? 'मैं बोलकर दोहरा रही हूँ!' : 'Copying your voice!')}
                {phase === 'stopped' && (isHi ? 'कॉपी कैट रुकी हुई है' : 'Copy Cat stopped')}
                {phase === 'error' && (isHi ? 'माइक चालू नहीं हो सका' : 'Microphone unavailable')}
              </span>
            </div>

            {/* LIVE Animated Mouth-Moving Kitten */}
            <LiveCat
              phase={phase}
              level={level}
              onPet={handlePetCat}
              petMood={petMood}
            />

            {/* Live Sound Bars */}
            <div className="mt-5 flex h-10 items-end justify-center gap-1.5" aria-hidden="true">
              {[0.5, 0.85, 1, 0.75, 0.95, 0.65, 0.45].map((mult, idx) => {
                const h = isRunning ? Math.max(8, Math.round(level * mult * 38)) : 8;
                return (
                  <span
                    key={idx}
                    className={`w-2.5 rounded-full transition-all duration-75 ${
                      phase === 'speaking'
                        ? 'bg-gradient-to-t from-pink-500 to-amber-400'
                        : phase === 'listening'
                          ? 'bg-gradient-to-t from-emerald-500 to-teal-300'
                          : 'bg-purple-200'
                    }`}
                    style={{ height: `${h}px` }}
                  />
                );
              })}
            </div>

            {/* Voice pitch selector */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {[
                { rate: 1.42, en: 'Cute Cat', hi: 'प्यारी बिल्ली' },
                { rate: 1.68, en: 'Tiny Kitten', hi: 'छोटी बिल्ली' },
                { rate: 1.0, en: 'Real Voice', hi: 'असली आवाज़' },
              ].map((opt) => (
                <button
                  key={opt.rate}
                  type="button"
                  onClick={() => setPitchRate(opt.rate)}
                  className={`btn-3d px-3.5 py-2 text-xs sm:text-sm ${
                    pitchRate === opt.rate ? 'btn-violet' : 'btn-white'
                  }`}
                >
                  {isHi ? opt.hi : opt.en}
                </button>
              ))}
            </div>

            {/* Stop / Start — runs endlessly until Stop is pressed */}
            <div className="mt-6">
              {isRunning ? (
                <button
                  type="button"
                  onClick={() => stopAll('stopped')}
                  className="btn-3d btn-rose px-8 py-3.5 text-lg"
                >
                  <Square className="h-5 w-5 fill-current shrink-0" aria-hidden="true" />
                  <span>{isHi ? 'रोकें' : 'Stop'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={startCopyCat}
                  className="btn-3d btn-green px-8 py-3.5 text-lg"
                >
                  <Mic className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{isHi ? 'फिर शुरू करें' : 'Start Again'}</span>
                </button>
              )}
            </div>

            {repeatCount > 0 && (
              <p className="mt-3 text-xs font-semibold text-[#675b7c] tabular-nums">
                {isHi ? `अब तक ${repeatCount} बार दोहराया` : `Repeated ${repeatCount} times`}
              </p>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="mt-5 flex w-full items-start gap-2 rounded-2xl border-2 border-rose-200 bg-rose-50 p-3.5 text-left text-sm font-medium text-rose-800"
              >
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>
        </div>
      ) : tab === 'game' ? (
        <div className="mx-auto max-w-3xl">
          <BalloonPopGame lang={lang} />
        </div>
      ) : (
        <div className="mx-auto max-w-3xl">
          <CarGame lang={lang} />
        </div>
      )}
    </div>
  );
}
