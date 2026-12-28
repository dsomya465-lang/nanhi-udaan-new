import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Star, Trophy } from 'lucide-react';
import type { Lang } from '../types';
import { playChime } from '../utils/speech';

interface Balloon {
  id: number;
  x: number; // % left
  y: number; // % bottom
  speed: number;
  color: string;
  highlight: string;
  size: number;
  points: number;
  isStar?: boolean;
}

interface Burst {
  id: number;
  x: number;
  y: number;
  color: string;
}

const BEST_KEY = 'nanhi_udaan_balloon_best_v1';

const COLORS = [
  { color: '#ec4899', highlight: '#fbcfe8', points: 1 },
  { color: '#8b5cf6', highlight: '#ddd6fe', points: 1 },
  { color: '#0ea5e9', highlight: '#bae6fd', points: 1 },
  { color: '#10b981', highlight: '#a7f3d0', points: 1 },
  { color: '#f97316', highlight: '#fed7aa', points: 1 },
  { color: '#f59e0b', highlight: '#fef08a', points: 3, isStar: true },
];

export function BalloonPopGame({ lang }: { lang: Lang }) {
  const isHi = lang === 'hi';
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(BEST_KEY) || 0) || 0;
    } catch {
      return 0;
    }
  });
  const [popMsg, setPopMsg] = useState<string>('');
  const nextIdRef = useRef(1);

  const spawnBalloon = useCallback(() => {
    const palette =
      Math.random() < 0.16
        ? COLORS[5] // golden bonus balloon!
        : COLORS[Math.floor(Math.random() * 5)];
    const id = nextIdRef.current++;
    setBalloons((prev) => {
      if (prev.length >= 10) return prev;
      return [
        ...prev,
        {
          id,
          x: 8 + Math.random() * 76,
          y: -18,
          speed: 0.38 + Math.random() * 0.42,
          color: palette.color,
          highlight: palette.highlight,
          size: palette.isStar ? 70 : 58 + Math.random() * 14,
          points: palette.points,
          isStar: palette.isStar,
        },
      ];
    });
  }, []);

  useEffect(() => {
    // Spawn a welcoming batch immediately
    spawnBalloon();
    const spawnTimer = window.setInterval(spawnBalloon, 1050);

    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(40, now - last) / 16.67;
      last = now;
      setBalloons((prev) =>
        prev
          .map((b) => ({ ...b, y: b.y + b.speed * dt }))
          .filter((b) => b.y < 118)
      );
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      window.clearInterval(spawnTimer);
      cancelAnimationFrame(rafId);
    };
  }, [spawnBalloon]);

  const handlePop = (b: Balloon) => {
    playChime(b.isStar ? 'win' : 'correct');
    setBalloons((prev) => prev.filter((item) => item.id !== b.id));

    const burstId = nextIdRef.current++;
    setBursts((prev) => [...prev, { id: burstId, x: b.x, y: b.y, color: b.color }]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((x) => x.id !== burstId));
    }, 360);

    const nextScore = score + b.points;
    setScore(nextScore);
    if (nextScore > best) {
      setBest(nextScore);
      try {
        localStorage.setItem(BEST_KEY, String(nextScore));
      } catch {
        // Ignore storage error
      }
    }

    const cheers = isHi
      ? ['वाह! शाबाश!', 'पॉप! कमाल!', 'बहुत बढ़िया!', 'सुपर स्टार!']
      : ['Yay! Pop!', 'Awesome!', 'Super Pop!', 'Star Catch!'];
    setPopMsg(b.isStar ? (isHi ? '+3 सुनहरा सितारा!' : '+3 Golden Star!') : cheers[nextScore % cheers.length]);
  };

  const resetScore = () => {
    setScore(0);
    setPopMsg('');
    playChime('tap');
  };

  return (
    <div className="space-y-4">
      {/* Top scoreboard bar */}
      <div className="panel-3d flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 font-display text-lg font-bold text-pink-600 tabular-nums">
            <Star className="h-5 w-5 fill-amber-400 text-amber-500" aria-hidden="true" />
            <span>{isHi ? `स्कोर: ${score}` : `Score: ${score}`}</span>
          </div>
          <div className="flex items-center gap-1.5 font-display text-sm font-bold text-purple-700 tabular-nums">
            <Trophy className="h-4 w-4 text-purple-600" aria-hidden="true" />
            <span>{isHi ? `सर्वश्रेष्ठ: ${best}` : `Best: ${best}`}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {popMsg && (
            <span className="font-display text-sm font-bold text-emerald-700">{popMsg}</span>
          )}
          <button
            type="button"
            onClick={resetScore}
            className="btn-3d btn-white px-3 py-1.5 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{isHi ? 'नया खेल' : 'Reset'}</span>
          </button>
        </div>
      </div>

      {/* Interactive Sky Balloon Pop Playground */}
      <div
        className="relative h-[430px] w-full overflow-hidden rounded-[2rem] border-4 border-white bg-gradient-to-b from-[#bae6fd] via-[#ede9fe] to-[#fce7f3] shadow-[0_12px_0_0_#e2d4f0,0_20px_36px_-14px_rgba(91,33,182,0.22)] select-none sm:h-[470px]"
        role="application"
        aria-label={isHi ? 'गुब्बारे फोड़ने का खेल' : 'Balloon Pop Game'}
      >
        {/* Soft decorative clouds */}
        <div className="pointer-events-none absolute left-6 top-8 h-10 w-24 rounded-full bg-white/80 blur-[1px]" aria-hidden="true" />
        <div className="pointer-events-none absolute right-10 top-14 h-12 w-28 rounded-full bg-white/75 blur-[1px]" aria-hidden="true" />
        <div className="pointer-events-none absolute left-1/3 top-24 h-8 w-20 rounded-full bg-white/60" aria-hidden="true" />

        {/* Hint inside empty sky */}
        {balloons.length === 0 && (
          <div className="flex h-full items-center justify-center font-display text-xl font-bold text-purple-700">
            {isHi ? 'गुब्बारे आ रहे हैं...' : 'Balloons coming...'}
          </div>
        )}

        {/* Pop bursts */}
        {bursts.map((b) => (
          <span
            key={b.id}
            style={{
              left: `${b.x}%`,
              bottom: `${b.y}%`,
              borderColor: b.color,
            }}
            className="pointer-events-none absolute h-20 w-20 -translate-x-1/2 translate-y-1/2 rounded-full border-4 opacity-70 transition-all duration-300 scale-125"
            aria-hidden="true"
          />
        ))}

        {/* Floating clickable glossy 3D Balloons */}
        {balloons.map((b) => (
          <button
            key={b.id}
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              handlePop(b);
            }}
            onClick={() => handlePop(b)}
            style={{
              left: `${b.x}%`,
              bottom: `${b.y}%`,
              width: `${b.size}px`,
              height: `${b.size * 1.18}px`,
              background: `radial-gradient(circle at 32% 28%, ${b.highlight} 0%, ${b.color} 55%, ${b.color}dd 100%)`,
              boxShadow: '0 10px 18px -8px rgba(30,41,59,0.28), inset 0 -6px 12px rgba(0,0,0,0.12)',
            }}
            className="absolute -translate-x-1/2 flex cursor-pointer items-center justify-center rounded-[50%_50%_46%_46%] transition-transform active:scale-125 focus-visible:outline-amber-400"
            aria-label={b.isStar ? (isHi ? 'सुनहरा गुब्बारा फोड़ें' : 'Pop golden balloon') : (isHi ? 'गुब्बारा फोड़ें' : 'Pop balloon')}
          >
            {/* Glossy reflection */}
            <span
              className="pointer-events-none absolute left-[22%] top-[16%] h-[22%] w-[16%] rounded-full bg-white/70"
              style={{ transform: 'rotate(-24deg)' }}
              aria-hidden="true"
            />
            {b.isStar && (
              <Star className="h-7 w-7 fill-white text-white drop-shadow" aria-hidden="true" />
            )}
            {/* String */}
            <span
              className="pointer-events-none absolute -bottom-7 left-1/2 h-7 w-0.5 -translate-x-1/2 bg-white/90"
              aria-hidden="true"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
