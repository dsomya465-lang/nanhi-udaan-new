// Peaceful devotional Indian background music synthesizer (Web Audio API)
// Plays a soft Tanpura drone (Sa–Pa–Sa), gentle bansuri/harmonium raga notes, and soft manjira/bell shimmer.
// Automatically keeps volume warm and gentle so chanting remains crystal clear.

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let melodyTimer: number | null = null;
let bellTimer: number | null = null;
let activeNodes: Array<{ stop: () => void }> = [];
let playing = false;

// Raag Bhupali / Yaman serene pentatonic frequencies (Base Sa = C4 ~ 261.63Hz)
const SA = 261.63;
const RE = 293.66;
const GA = 329.63;
const PA = 392.0;
const DHA = 440.0;
const SA_HIGH = 523.25;

const RAGA_PHRASES: number[][] = [
  [SA, RE, GA, PA, GA, RE, SA],
  [GA, PA, DHA, SA_HIGH, DHA, PA, GA],
  [SA, GA, PA, DHA, PA, GA, RE, SA],
  [PA, DHA, SA_HIGH, DHA, PA, GA, RE, SA],
];

function createTempleBell(audioCtx: AudioContext, dest: AudioNode, atTime: number) {
  // Soft harmonic bronze chime
  const partials = [
    { freq: 523.25, gain: 0.045, decay: 2.2 },
    { freq: 1046.5, gain: 0.02, decay: 1.4 },
    { freq: 1567.98, gain: 0.012, decay: 0.9 },
  ];
  partials.forEach((p) => {
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(p.freq, atTime);
    g.gain.setValueAtTime(0.0001, atTime);
    g.gain.exponentialRampToValueAtTime(p.gain, atTime + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, atTime + p.decay);
    osc.connect(g);
    g.connect(dest);
    osc.start(atTime);
    osc.stop(atTime + p.decay + 0.05);
  });
}

function playSoftFluteNote(audioCtx: AudioContext, dest: AudioNode, freq: number, dur = 1.2) {
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const harmonic = audioCtx.createOscillator();
  const filter = audioCtx.createBiquadFilter();
  const g = audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  harmonic.type = 'triangle';
  harmonic.frequency.setValueAtTime(freq * 2, now);

  const hGain = audioCtx.createGain();
  hGain.gain.setValueAtTime(0.12, now);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1100, now);

  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(0.06, now + 0.22);
  g.gain.exponentialRampToValueAtTime(0.032, now + dur * 0.7);
  g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  osc.connect(filter);
  harmonic.connect(hGain);
  hGain.connect(filter);
  filter.connect(g);
  g.connect(dest);

  osc.start(now);
  harmonic.start(now);
  osc.stop(now + dur + 0.05);
  harmonic.stop(now + dur + 0.05);
}

export function startBhajanMusic(volume = 0.28): void {
  if (playing || typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(Math.max(0.05, Math.min(0.6, volume)), ctx.currentTime + 1.2);
    masterGain.connect(ctx.destination);

    // Warm Tanpura drone (Sa low, Pa low, Sa mid)
    const droneFreqs = [130.81, 196.0, 261.63];
    const droneLevels = [0.06, 0.04, 0.032];
    activeNodes = [];

    droneFreqs.forEach((f, idx) => {
      if (!ctx || !masterGain) return;
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();

      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f, ctx.currentTime);

      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.18 + idx * 0.07, ctx.currentTime);
      lfoGain.gain.setValueAtTime(0.012, ctx.currentTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(340 + idx * 120, ctx.currentTime);

      g.gain.setValueAtTime(droneLevels[idx], ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);

      osc.connect(filter);
      filter.connect(g);
      g.connect(masterGain);

      osc.start();
      lfo.start();
      activeNodes.push(osc, lfo);
    });

    // Opening temple bell
    createTempleBell(ctx, masterGain, ctx.currentTime + 0.08);

    // Gentle repeating raga flute melody
    let phraseIdx = 0;
    let noteIdx = 0;
    melodyTimer = window.setInterval(() => {
      if (!playing || !ctx || !masterGain) return;
      const phrase = RAGA_PHRASES[phraseIdx % RAGA_PHRASES.length];
      const freq = phrase[noteIdx % phrase.length];
      playSoftFluteNote(ctx, masterGain, freq, 1.35);
      noteIdx += 1;
      if (noteIdx >= phrase.length) {
        noteIdx = 0;
        phraseIdx += 1;
      }
    }, 1150);

    // Soft distant manjira / temple bell every 5.2s
    bellTimer = window.setInterval(() => {
      if (!playing || !ctx || !masterGain) return;
      createTempleBell(ctx, masterGain, ctx.currentTime + 0.02);
    }, 5200);

    playing = true;
  } catch {
    playing = false;
  }
}

export function stopBhajanMusic(): void {
  playing = false;
  if (melodyTimer !== null) {
    window.clearInterval(melodyTimer);
    melodyTimer = null;
  }
  if (bellTimer !== null) {
    window.clearInterval(bellTimer);
    bellTimer = null;
  }
  if (ctx && masterGain) {
    try {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.001, masterGain.gain.value), now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    } catch {
      // Ignore fade errors
    }
  }
  const oldCtx = ctx;
  const oldNodes = activeNodes;
  activeNodes = [];
  ctx = null;
  masterGain = null;

  window.setTimeout(() => {
    oldNodes.forEach((n) => {
      try {
        n.stop();
      } catch {
        // Ignore already stopped oscillators
      }
    });
    if (oldCtx && oldCtx.state !== 'closed') {
      oldCtx.close().catch(() => {});
    }
  }, 400);
}

export function isBhajanPlaying(): boolean {
  return playing;
}
