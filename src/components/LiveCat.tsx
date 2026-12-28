import { useEffect, useState } from 'react';

interface LiveCatProps {
  phase: 'starting' | 'listening' | 'speaking' | 'stopped' | 'error';
  level: number; // 0..1 live audio amplitude
  onPet: () => void;
  petMood: boolean;
}

export function LiveCat({ phase, level, onPet, petMood }: LiveCatProps) {
  const [blinking, setBlinking] = useState(false);

  // Natural blinking every ~3.2s
  useEffect(() => {
    let closeTimer: number | null = null;
    const interval = window.setInterval(() => {
      setBlinking(true);
      closeTimer = window.setTimeout(() => setBlinking(false), 160);
    }, 3200);
    return () => {
      window.clearInterval(interval);
      if (closeTimer !== null) window.clearTimeout(closeTimer);
    };
  }, []);

  const isListening = phase === 'listening';
  const isSpeaking = phase === 'speaking';

  // Real-time lip-sync mouth opening when speaking
  const mouthOpen = isSpeaking ? Math.max(0.18, Math.min(1, level * 1.15)) : petMood ? 0.55 : 0;
  const mouthRy = 3 + mouthOpen * 22;
  const mouthRx = 14 + mouthOpen * 9;

  // Dynamic gentle head tilt & ear twitch
  const headRotate = isListening ? -4 + Math.sin(level * 4) * 3 : isSpeaking ? Math.sin(level * 12) * 3.5 : petMood ? 5 : 0;
  const earWiggle = isListening ? Math.min(7, level * 12) : isSpeaking ? level * 5 : 0;
  const bodyBounce = isSpeaking ? -level * 9 : petMood ? -8 : 0;

  return (
    <button
      type="button"
      onClick={onPet}
      aria-label="Tap cute cat"
      className="group relative mx-auto flex h-72 w-72 cursor-pointer items-center justify-center rounded-[2.5rem] border-4 border-white bg-gradient-to-b from-[#f3e8ff] via-[#fff1f2] to-[#fef3c7] shadow-[0_14px_0_0_#e9d5ff,0_24px_40px_-14px_rgba(124,58,237,0.3)] transition-transform active:scale-95 sm:h-80 sm:w-80 focus-visible:outline-amber-400"
    >
      {/* Subtle listening pulse ring */}
      {isListening && (
        <span
          className="pointer-events-none absolute inset-3 rounded-[2rem] border-4 border-emerald-400/70 transition-opacity"
          style={{
            opacity: 0.35 + level * 0.65,
            transform: `scale(${0.97 + level * 0.05})`,
          }}
          aria-hidden="true"
        />
      )}

      {/* Subtle speaking golden aura */}
      {isSpeaking && (
        <span
          className="pointer-events-none absolute inset-2 rounded-[2rem] border-4 border-pink-400/80"
          style={{
            opacity: 0.4 + level * 0.6,
            boxShadow: `0 0 ${16 + level * 26}px rgba(236,72,153,0.45)`,
          }}
          aria-hidden="true"
        />
      )}

      <svg
        viewBox="0 0 280 280"
        className="h-full w-full select-none overflow-visible"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="catFur" cx="42%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#fff7ed" />
            <stop offset="65%" stopColor="#fed7aa" />
            <stop offset="100%" stopColor="#fb923c" />
          </radialGradient>
          <radialGradient id="catBelly" cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#ffedd5" />
          </radialGradient>
          <radialGradient id="innerEar" cx="50%" cy="60%" r="60%">
            <stop offset="0%" stopColor="#fda4af" />
            <stop offset="100%" stopColor="#f472b6" />
          </radialGradient>
          <radialGradient id="eyeIris" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="65%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#d97706" />
          </radialGradient>
          <linearGradient id="collarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#db2777" />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse
          cx="140"
          cy="252"
          rx={68 - Math.abs(bodyBounce) * 1.2}
          ry="12"
          fill="#c4b5fd"
          opacity="0.45"
        />

        {/* Animated Swaying Tail */}
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="-8 195 215; 10 195 215; -8 195 215"
            dur={isSpeaking ? '0.6s' : petMood ? '0.45s' : '2.1s'}
            repeatCount="indefinite"
          />
          <path
            d="M188 220 C230 220, 248 182, 228 158 C218 146, 206 156, 212 168 C220 184, 212 204, 184 206"
            fill="url(#catFur)"
            stroke="#c2410c"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M218 160 C223 153, 229 156, 228 163" fill="#fff7ed" />
        </g>

        {/* Whole body gentle breathing + bounce */}
        <g
          style={{
            transform: `translateY(${bodyBounce}px)`,
            transition: 'transform 70ms linear',
          }}
        >
          {/* Body */}
          <ellipse
            cx="140"
            cy="210"
            rx="54"
            ry="44"
            fill="url(#catFur)"
            stroke="#ea580c"
            strokeWidth="2.5"
          />
          {/* White belly patch */}
          <ellipse cx="140" cy="216" rx="33" ry="30" fill="url(#catBelly)" />

          {/* Tiny cute paws */}
          <ellipse cx="110" cy="244" rx="18" ry="12" fill="#fff7ed" stroke="#ea580c" strokeWidth="2.2" />
          <ellipse cx="170" cy="244" rx="18" ry="12" fill="#fff7ed" stroke="#ea580c" strokeWidth="2.2" />
          {/* Pink toe beans */}
          <circle cx="104" cy="245" r="3" fill="#f9a8d4" />
          <circle cx="110" cy="243" r="3.4" fill="#f9a8d4" />
          <circle cx="116" cy="245" r="3" fill="#f9a8d4" />
          <circle cx="164" cy="245" r="3" fill="#f9a8d4" />
          <circle cx="170" cy="243" r="3.4" fill="#f9a8d4" />
          <circle cx="176" cy="245" r="3" fill="#f9a8d4" />

          {/* Cute collar + golden bell */}
          <path
            d="M100 175 Q140 192 180 175"
            fill="none"
            stroke="url(#collarGrad)"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <circle cx="140" cy="190" r="8" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
          <circle cx="140" cy="191" r="2" fill="#78350f" />

          {/* Animated HEAD group (tilts curiously when listening / talking!) */}
          <g
            style={{
              transformOrigin: '140px 145px',
              transform: `rotate(${headRotate}deg)`,
              transition: 'transform 120ms ease-out',
            }}
          >
            {/* Left Ear */}
            <g
              style={{
                transformOrigin: '95px 88px',
                transform: `rotate(${-earWiggle}deg)`,
                transition: 'transform 100ms ease-out',
              }}
            >
              <path
                d="M72 108 L64 42 Q64 32 76 38 L120 68 Z"
                fill="url(#catFur)"
                stroke="#ea580c"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path d="M80 96 L74 52 L106 72 Z" fill="url(#innerEar)" />
            </g>

            {/* Right Ear */}
            <g
              style={{
                transformOrigin: '185px 88px',
                transform: `rotate(${earWiggle}deg)`,
                transition: 'transform 100ms ease-out',
              }}
            >
              <path
                d="M208 108 L216 42 Q216 32 204 38 L160 68 Z"
                fill="url(#catFur)"
                stroke="#ea580c"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path d="M200 96 L206 52 L174 72 Z" fill="url(#innerEar)" />
            </g>

            {/* Head Oval */}
            <ellipse
              cx="140"
              cy="124"
              rx="74"
              ry="60"
              fill="url(#catFur)"
              stroke="#ea580c"
              strokeWidth="2.5"
            />

            {/* Soft cream muzzle cheeks */}
            <ellipse cx="140" cy="146" rx="40" ry="26" fill="#fffaf3" />

            {/* Forehead stripes */}
            <path d="M126 68 Q140 82 154 68" fill="none" stroke="#ea580c" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
            <path d="M140 66 L140 84" stroke="#ea580c" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
            <path d="M114 74 Q122 86 128 76" fill="none" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" opacity="0.45" />
            <path d="M166 74 Q158 86 152 76" fill="none" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" opacity="0.45" />

            {/* Rosy Cheeks */}
            <ellipse cx="92" cy="138" rx="14" ry="9" fill="#f472b6" opacity={petMood || isSpeaking ? '0.6' : '0.35'} />
            <ellipse cx="188" cy="138" rx="14" ry="9" fill="#f472b6" opacity={petMood || isSpeaking ? '0.6' : '0.35'} />

            {/* Expressive Eyes (Blink + Happy Arcs when petted!) */}
            {petMood ? (
              <>
                <path d="M96 116 Q110 100 124 116" fill="none" stroke="#451a03" strokeWidth="5" strokeLinecap="round" />
                <path d="M156 116 Q170 100 184 116" fill="none" stroke="#451a03" strokeWidth="5" strokeLinecap="round" />
              </>
            ) : blinking ? (
              <>
                <path d="M96 115 Q110 122 124 115" fill="none" stroke="#451a03" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M156 115 Q170 122 184 115" fill="none" stroke="#451a03" strokeWidth="4.5" strokeLinecap="round" />
              </>
            ) : (
              <>
                {/* Left Eye */}
                <circle cx="110" cy="112" r="17" fill="#ffffff" stroke="#78350f" strokeWidth="2" />
                <circle cx="111" cy="113" r="12" fill="url(#eyeIris)" />
                <circle cx="112" cy="113" r="6" fill="#1c0a00" />
                <circle cx="106" cy="107" r="4.5" fill="#ffffff" />
                <circle cx="117" cy="118" r="2.2" fill="#ffffff" />
                {/* Right Eye */}
                <circle cx="170" cy="112" r="17" fill="#ffffff" stroke="#78350f" strokeWidth="2" />
                <circle cx="169" cy="113" r="12" fill="url(#eyeIris)" />
                <circle cx="168" cy="113" r="6" fill="#1c0a00" />
                <circle cx="164" cy="107" r="4.5" fill="#ffffff" />
                <circle cx="175" cy="118" r="2.2" fill="#ffffff" />
              </>
            )}

            {/* Whiskers */}
            <g stroke="#9a3412" strokeWidth="2.4" strokeLinecap="round" opacity="0.6">
              <line x1="60" y1="128" x2="90" y2="132" />
              <line x1="56" y1="140" x2="88" y2="140" />
              <line x1="62" y1="152" x2="90" y2="148" />
              <line x1="220" y1="128" x2="190" y2="132" />
              <line x1="224" y1="140" x2="192" y2="140" />
              <line x1="218" y1="152" x2="190" y2="148" />
            </g>

            {/* Cute Pink Heart-shaped Nose */}
            <path
              d="M140 135 C132 126, 128 134, 140 142 C152 134, 148 126, 140 135 Z"
              fill="#f43f5e"
            />

            {/* LIVE ANIMATED MOUTH — moves & opens dynamically with real voice level! */}
            {isSpeaking || petMood ? (
              <g>
                {/* Open mouth cavity */}
                <ellipse
                  cx="140"
                  cy={148 + mouthOpen * 8}
                  rx={mouthRx}
                  ry={mouthRy}
                  fill="#881337"
                  stroke="#4c0519"
                  strokeWidth="2"
                />
                {/* Cute pink tongue moving inside */}
                {mouthOpen > 0.2 && (
                  <ellipse
                    cx="140"
                    cy={152 + mouthOpen * 17}
                    rx={mouthRx * 0.58}
                    ry={Math.max(4, mouthRy * 0.48)}
                    fill="#fb7185"
                  />
                )}
                {/* Upper cute smile lip */}
                <path
                  d="M124 144 Q132 150 140 143 Q148 150 156 144"
                  fill="none"
                  stroke="#7c2d12"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </g>
            ) : (
              /* Cute calm kitten smile */
              <path
                d="M124 146 Q132 154 140 144 Q148 154 156 146"
                fill="none"
                stroke="#7c2d12"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            )}
          </g>
        </g>

        {/* Happy floating hearts when tapped */}
        {petMood && (
          <g fill="#ec4899">
            <path d="M74 62 C74 56 66 56 66 62 C66 68 74 73 74 73 C74 73 82 68 82 62 C82 56 74 56 74 62 Z" />
            <path d="M210 54 C210 49 203 49 203 54 C203 59 210 64 210 64 C210 64 217 59 217 54 C217 49 210 49 210 54 Z" />
          </g>
        )}
      </svg>
    </button>
  );
}
