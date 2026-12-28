import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, RotateCcw, Star, Trophy } from 'lucide-react';
import type { Lang } from '../types';
import { playChime } from '../utils/speech';

interface RoadObject {
  id: number;
  lane: 0 | 1 | 2;
  y: number; // 0 (top) to 110 (bottom)
  kind: 'star' | 'coin' | 'cone' | 'car-blue' | 'car-green';
}

const BEST_KEY = 'nanhi_udaan_car_best_v1';

export function CarGame({ lang }: { lang: Lang }) {
  const isHi = lang === 'hi';
  const [lane, setLane] = useState<0 | 1 | 2>(1);
  const [objects, setObjects] = useState<RoadObject[]>([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [best, setBest] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(BEST_KEY) || 0) || 0;
    } catch {
      return 0;
    }
  });
  const [roadOffset, setRoadOffset] = useState(0);
  const [flash, setFlash] = useState<'none' | 'hit' | 'coin'>('none');

  const laneRef = useRef<0 | 1 | 2>(1);
  const nextIdRef = useRef(1);
  const gameOverRef = useRef(false);
  const scoreRef = useRef(0);
  const livesRef = useRef(3);

  useEffect(() => {
    laneRef.current = lane;
  }, [lane]);

  useEffect(() => {
    gameOverRef.current = gameOver;
  }, [gameOver]);

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  useEffect(() => {
    livesRef.current = lives;
  }, [lives]);

  const moveLeft = useCallback(() => {
    if (gameOverRef.current) return;
    setLane((prev) => (prev > 0 ? ((prev - 1) as 0 | 1 | 2) : 0));
    playChime('tap');
  }, []);

  const moveRight = useCallback(() => {
    if (gameOverRef.current) return;
    setLane((prev) => (prev < 2 ? ((prev + 1) as 0 | 1 | 2) : 2));
    playChime('tap');
  }, []);

  const resetGame = useCallback(() => {
    setLane(1);
    setObjects([]);
    setScore(0);
    setLives(3);
    setGameOver(false);
    setFlash('none');
    playChime('tap');
  }, []);

  // Keyboard arrows support
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') moveLeft();
      else if (e.key === 'ArrowRight') moveRight();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [moveLeft, moveRight]);

  // Spawn stars/coins & friendly obstacle cars
  useEffect(() => {
    if (gameOver) return;
    const spawner = window.setInterval(() => {
      const laneIdx = Math.floor(Math.random() * 3) as 0 | 1 | 2;
      const r = Math.random();
      const kind: RoadObject['kind'] =
        r < 0.34
          ? 'star'
          : r < 0.56
            ? 'coin'
            : r < 0.72
              ? 'cone'
              : r < 0.86
                ? 'car-blue'
                : 'car-green';
      const id = nextIdRef.current++;
      setObjects((prev) => [...prev, { id, lane: laneIdx, y: -12, kind }]);
    }, 950);
    return () => window.clearInterval(spawner);
  }, [gameOver]);

  // Smooth 60fps road scroll + object movement + collision detection
  useEffect(() => {
    if (gameOver) return;
    let rafId = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(40, now - last) / 16.67;
      last = now;
      const speed = 0.72 + Math.min(0.65, scoreRef.current * 0.015);

      setRoadOffset((prev) => (prev + speed * 4.5 * dt) % 64);

      setObjects((prev) => {
        const next: RoadObject[] = [];
        for (const obj of prev) {
          const newY = obj.y + speed * dt;
          const inHitZone = newY >= 74 && newY <= 92 && obj.lane === laneRef.current;

          if (inHitZone) {
            if (obj.kind === 'star' || obj.kind === 'coin') {
              const pts = obj.kind === 'star' ? 2 : 1;
              playChime('correct');
              setFlash('coin');
              window.setTimeout(() => setFlash('none'), 160);
              setScore((s) => {
                const updated = s + pts;
                if (updated > best) {
                  setBest(updated);
                  try {
                    localStorage.setItem(BEST_KEY, String(updated));
                  } catch {
                    // Ignore storage restrictions
                  }
                }
                return updated;
              });
              continue; // consumed
            } else {
              playChime('wrong');
              setFlash('hit');
              window.setTimeout(() => setFlash('none'), 240);
              setLives((lv) => {
                const rem = Math.max(0, lv - 1);
                if (rem === 0) setGameOver(true);
                return rem;
              });
              continue; // consumed
            }
          }

          if (newY < 112) next.push({ ...obj, y: newY });
        }
        return next;
      });

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [gameOver, best]);

  const lanePercent = (l: 0 | 1 | 2) => (l === 0 ? '16.66%' : l === 1 ? '50%' : '83.33%');

  return (
    <div className="space-y-4">
      {/* Scoreboard Bar */}
      <div className="panel-3d flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 font-display text-lg font-bold text-pink-600 tabular-nums">
            <Star className="h-5 w-5 fill-amber-400 text-amber-500" aria-hidden="true" />
            <span>{isHi ? `स्कोर: ${score}` : `Score: ${score}`}</span>
          </div>
          <div className="flex items-center gap-1.5 font-display text-sm font-bold text-purple-700 tabular-nums">
            <Trophy className="h-4 w-4 text-purple-600" aria-hidden="true" />
            <span>{isHi ? `बेस्ट: ${best}` : `Best: ${best}`}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1" aria-label={`Lives: ${lives}`}>
            {[0, 1, 2].map((i) => (
              <Heart
                key={i}
                className={`h-5 w-5 ${
                  i < lives ? 'fill-rose-500 text-rose-500' : 'text-slate-300'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
          <button
            type="button"
            onClick={resetGame}
            className="btn-3d btn-white px-3 py-1.5 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{isHi ? 'नया खेल' : 'Reset'}</span>
          </button>
        </div>
      </div>

      {/* Interactive 3-Lane Highway */}
      <div
        className={`relative mx-auto h-[430px] w-full max-w-lg overflow-hidden rounded-[2rem] border-4 border-white shadow-[0_12px_0_0_#d9c8f5,0_20px_36px_-14px_rgba(91,33,182,0.28)] select-none transition-shadow ${
          flash === 'hit'
            ? 'ring-4 ring-rose-400'
            : flash === 'coin'
              ? 'ring-4 ring-amber-300'
              : ''
        }`}
        role="application"
        aria-label={isHi ? 'कार रेसिंग खेल' : 'Car Racing Game'}
      >
        {/* Grass Borders */}
        <div className="absolute inset-y-0 left-0 w-[10%] bg-gradient-to-b from-emerald-400 to-green-500" aria-hidden="true" />
        <div className="absolute inset-y-0 right-0 w-[10%] bg-gradient-to-b from-emerald-400 to-green-500" aria-hidden="true" />

        {/* Trees scrolling on sides */}
        {[0, 1, 2, 3, 4].map((idx) => {
          const topPct = ((idx * 24 + roadOffset * 1.4) % 120) - 10;
          return (
            <div key={idx} aria-hidden="true">
              <span
                className="pointer-events-none absolute left-[2%] text-xl"
                style={{ top: `${topPct}%` }}
              >
                🌳
              </span>
              <span
                className="pointer-events-none absolute right-[2%] text-xl"
                style={{ top: `${(topPct + 12) % 110}%` }}
              >
                🌸
              </span>
            </div>
          );
        })}

        {/* Dark Slate Road */}
        <div className="absolute inset-y-0 left-[10%] right-[10%] bg-gradient-to-b from-slate-700 to-slate-800">
          {/* Tappable lane zones */}
          <div className="absolute inset-0 grid grid-cols-3">
            {([0, 1, 2] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => {
                  if (!gameOver) {
                    setLane(l);
                    playChime('tap');
                  }
                }}
                aria-label={`Lane ${l + 1}`}
                className="h-full w-full cursor-pointer bg-transparent focus:outline-none"
              />
            ))}
          </div>

          {/* Dashed scrolling lane dividers */}
          <div
            className="pointer-events-none absolute inset-y-0 left-1/3 w-1.5 -translate-x-1/2"
            style={{
              backgroundImage: 'repeating-linear-gradient(to bottom, #fde047 0 28px, transparent 28px 64px)',
              backgroundPositionY: `${roadOffset}px`,
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 left-2/3 w-1.5 -translate-x-1/2"
            style={{
              backgroundImage: 'repeating-linear-gradient(to bottom, #fde047 0 28px, transparent 28px 64px)',
              backgroundPositionY: `${roadOffset}px`,
            }}
            aria-hidden="true"
          />

          {/* Road Objects */}
          {objects.map((obj) => (
            <div
              key={obj.id}
              style={{
                left: lanePercent(obj.lane),
                top: `${obj.y}%`,
              }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              aria-hidden="true"
            >
              {obj.kind === 'star' && (
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-300/40 text-3xl drop-shadow">
                  ⭐
                </span>
              )}
              {obj.kind === 'coin' && (
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-400 border-2 border-amber-600 font-display text-lg font-bold text-amber-900 shadow">
                  🪙
                </span>
              )}
              {obj.kind === 'cone' && <span className="text-4xl drop-shadow">🚧</span>}
              {obj.kind === 'car-blue' && <span className="text-5xl drop-shadow">🚙</span>}
              {obj.kind === 'car-green' && <span className="text-5xl drop-shadow">🚜</span>}
            </div>
          ))}

          {/* Player Cute Glossy Toy Race Car */}
          <div
            style={{
              left: lanePercent(lane),
              bottom: '8%',
            }}
            className="pointer-events-none absolute -translate-x-1/2 transition-all duration-150 ease-out"
            aria-hidden="true"
          >
            <svg viewBox="0 0 70 96" className="h-24 w-16 drop-shadow-[0_10px_10px_rgba(0,0,0,0.45)]">
              {/* Wheels */}
              <rect x="4" y="16" width="12" height="22" rx="5" fill="#1e293b" />
              <rect x="54" y="16" width="12" height="22" rx="5" fill="#1e293b" />
              <rect x="4" y="60" width="12" height="22" rx="5" fill="#1e293b" />
              <rect x="54" y="60" width="12" height="22" rx="5" fill="#1e293b" />
              {/* Car body */}
              <rect x="11" y="6" width="48" height="84" rx="18" fill="#ec4899" stroke="#9d174d" strokeWidth="3" />
              {/* Racing stripe */}
              <rect x="30" y="8" width="10" height="80" fill="#fef08a" opacity="0.9" />
              {/* Windshield */}
              <rect x="17" y="24" width="36" height="22" rx="8" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
              {/* Roof */}
              <rect x="19" y="42" width="32" height="26" rx="9" fill="#f472b6" />
              {/* Headlights */}
              <circle cx="20" cy="12" r="4" fill="#fef08a" />
              <circle cx="50" cy="12" r="4" fill="#fef08a" />
              {/* Happy tail glow */}
              <rect x="17" y="85" width="10" height="4" rx="2" fill="#fda4af" />
              <rect x="43" y="85" width="10" height="4" rx="2" fill="#fda4af" />
            </svg>
          </div>
        </div>

        {/* Game Over Overlay */}
        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#2b2140]/80 p-6 text-center text-white backdrop-blur-sm">
            <h3 className="font-display text-3xl font-bold">
              {isHi ? 'शानदार रेस!' : 'Great Race!'}
            </h3>
            <p className="font-display text-xl text-amber-300 tabular-nums">
              {isHi ? `आपका स्कोर: ${score}` : `Your Score: ${score}`}
            </p>
            <button
              type="button"
              onClick={resetGame}
              className="btn-3d btn-green px-7 py-3 text-base"
            >
              <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'फिर से खेलें' : 'Play Again'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Big Easy Touch Controls for Kids */}
      <div className="mx-auto flex max-w-lg items-center justify-center gap-4">
        <button
          type="button"
          onClick={moveLeft}
          className="btn-3d btn-violet flex-1 py-4 text-lg"
          aria-label={isHi ? 'बाईं तरफ जाएं' : 'Move Left'}
        >
          <ChevronLeft className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>{isHi ? 'बाएं' : 'Left'}</span>
        </button>
        <button
          type="button"
          onClick={moveRight}
          className="btn-3d btn-pink flex-1 py-4 text-lg"
          aria-label={isHi ? 'दाईं तरफ जाएं' : 'Move Right'}
        >
          <span>{isHi ? 'दाएं' : 'Right'}</span>
          <ChevronRight className="h-6 w-6 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
