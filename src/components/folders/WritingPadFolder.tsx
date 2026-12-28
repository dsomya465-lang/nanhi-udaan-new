import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, Eraser, Pencil, Trash2, Undo2 } from 'lucide-react';
import type { Lang } from '../../types';
import { SafeImage } from '../SafeImage';

interface WritingPadFolderProps {
  lang: Lang;
}

type PadSurface = 'paper' | 'chalk' | 'grid';
type GuideSet = 'none' | 'abc' | 'hindi' | 'nums';

const INK_COLORS = [
  { hex: '#2b2140', label: { en: 'Dark Ink', hi: 'काला' } },
  { hex: '#e11d48', label: { en: 'Red', hi: 'लाल' } },
  { hex: '#ea580c', label: { en: 'Orange', hi: 'नारंगी' } },
  { hex: '#eab308', label: { en: 'Yellow', hi: 'पीला' } },
  { hex: '#16a34a', label: { en: 'Green', hi: 'हरा' } },
  { hex: '#0284c7', label: { en: 'Sky Blue', hi: 'नीला' } },
  { hex: '#7c3aed', label: { en: 'Purple', hi: 'बैंगनी' } },
  { hex: '#db2777', label: { en: 'Pink', hi: 'गुलाबी' } },
  { hex: '#92400e', label: { en: 'Brown', hi: 'भूरा' } },
  { hex: '#ffffff', label: { en: 'White Chalk', hi: 'सफेद चॉक' } },
];

const BRUSH_SIZES = [
  { size: 4, label: { en: 'Thin', hi: 'पतला' } },
  { size: 9, label: { en: 'Medium', hi: 'मध्यम' } },
  { size: 18, label: { en: 'Thick', hi: 'मोटा' } },
];

const TRACE_ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const TRACE_HINDI = ['अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ए', 'ऐ', 'ओ', 'औ', 'क', 'ख', 'ग', 'घ', 'च', 'छ', 'ज', 'झ', 'ट', 'ठ', 'ड', 'ढ', 'त', 'थ', 'द', 'ध', 'न', 'प', 'फ', 'ब', 'भ', 'म', 'य', 'र', 'ल', 'व', 'श', 'स', 'ह'];
const TRACE_NUMS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];

export function WritingPadFolder({ lang }: WritingPadFolderProps) {
  const isHi = lang === 'hi';
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const historyRef = useRef<string[]>([]);

  const [color, setColor] = useState('#7c3aed');
  const [brushSize, setBrushSize] = useState(9);
  const [isEraser, setIsEraser] = useState(false);
  const [surface, setSurface] = useState<PadSurface>('paper');
  const [guideSet, setGuideSet] = useState<GuideSet>('none');
  const [traceChar, setTraceChar] = useState('A');
  const [undoCount, setUndoCount] = useState(0);

  const surfaceBg = surface === 'chalk' ? '#1e3a34' : '#fffdf8';

  const pushSnapshot = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const snap = canvas.toDataURL('image/png');
      historyRef.current = [...historyRef.current.slice(-20), snap];
      setUndoCount(historyRef.current.length);
    } catch {
      // Ignore snapshot errors
    }
  }, []);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const prevSnap = canvas.width > 0 && canvas.height > 0 ? canvas.toDataURL('image/png') : null;
    const rect = container.getBoundingClientRect();
    const width = Math.max(300, Math.floor(rect.width));
    const height = Math.max(340, Math.min(480, Math.floor(window.innerHeight * 0.56)));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (prevSnap) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, width, height);
      };
      img.src = prevSnap;
    }
  }, []);

  useEffect(() => {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [resizeCanvas]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pushSnapshot();
    isDrawingRef.current = true;
    const pt = getPoint(e);
    lastPointRef.current = pt;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.beginPath();
    ctx.fillStyle = isEraser ? surfaceBg : color;
    ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
    ctx.arc(pt.x, pt.y, (isEraser ? brushSize * 2.2 : brushSize) / 2, 0, Math.PI * 2);
    ctx.fill();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || !lastPointRef.current) return;

    const pt = getPoint(e);
    ctx.beginPath();
    ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
    ctx.strokeStyle = isEraser ? 'rgba(0,0,0,1)' : color;
    ctx.lineWidth = isEraser ? brushSize * 2.2 : brushSize;
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || historyRef.current.length === 0) return;
    const last = historyRef.current[historyRef.current.length - 1];
    historyRef.current = historyRef.current.slice(0, -1);
    setUndoCount(historyRef.current.length);

    const rect = canvas.getBoundingClientRect();
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, rect.width, rect.height);
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, rect.width, rect.height);
    };
    img.src = last;
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    pushSnapshot();
    const rect = canvas.getBoundingClientRect();
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, rect.width, rect.height);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const ectx = exportCanvas.getContext('2d');
    if (!ectx) return;

    const dpr = canvas.width / Math.max(1, rect.width);
    ectx.scale(dpr, dpr);
    ectx.fillStyle = surfaceBg;
    ectx.fillRect(0, 0, rect.width, rect.height);

    if (guideSet !== 'none' && traceChar) {
      ectx.save();
      ectx.fillStyle = surface === 'chalk' ? 'rgba(255,255,255,0.2)' : 'rgba(124,58,237,0.12)';
      ectx.font = `700 ${Math.floor(Math.min(rect.width, rect.height) * 0.62)}px "Fredoka", "Noto Sans Devanagari", sans-serif`;
      ectx.textAlign = 'center';
      ectx.textBaseline = 'middle';
      ectx.fillText(traceChar, rect.width / 2, rect.height / 2);
      ectx.restore();
    }

    ectx.setTransform(1, 0, 0, 1, 0, 0);
    ectx.drawImage(canvas, 0, 0);

    const url = exportCanvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nanhi-udaan-drawing.png';
    a.click();
  };

  const handleSurfaceChange = (next: PadSurface) => {
    setSurface(next);
    if (next === 'chalk' && color === '#2b2140') setColor('#ffffff');
    if (next !== 'chalk' && color === '#ffffff') setColor('#7c3aed');
  };

  const activeGuideList =
    guideSet === 'abc' ? TRACE_ABC : guideSet === 'hindi' ? TRACE_HINDI : guideSet === 'nums' ? TRACE_NUMS : [];

  return (
    <div className="space-y-5">
      <div className="panel-3d flex flex-col items-center gap-4 p-4 sm:flex-row sm:p-5">
        <div className="w-36 shrink-0 overflow-hidden rounded-2xl border-2 border-white shadow-md sm:w-44">
          <SafeImage
            src="/src/assets/images/writing_pad_3d_banner_1798487449171.jpg"
            alt={isHi ? 'मैजिक राइटिंग पैड' : 'Magic Writing Pad'}
            className="aspect-[16/10] w-full object-cover"
            aspectClass="aspect-[16/10]"
          />
        </div>
        <div className="text-center sm:text-left">
          <h3 className="font-display text-xl font-bold text-[#2b2140] sm:text-2xl">
            {isHi ? 'मैजिक राइटिंग पैड और ड्राइंग स्लेट' : 'Magic Writing Pad & Drawing Slate'}
          </h3>
          <p className="mt-1 text-sm font-medium text-[#5c4f73]">
            {isHi
              ? 'उंगली या माउस से लिखें, रंग भरें, अक्षर ट्रेस करें और अपनी ड्राइंग सेव करें!'
              : 'Write, doodle, trace letters & numbers with your finger or mouse, and save your art!'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'paper', en: 'Cream Paper', hi: 'कागज़' },
              { id: 'grid', en: 'Copy Lines', hi: 'कॉपी लाइन' },
              { id: 'chalk', en: 'Chalkboard', hi: 'स्लेट बोर्ड' },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSurfaceChange(s.id)}
              className={`btn-3d px-3.5 py-2 text-xs sm:text-sm ${
                surface === s.id ? 'btn-violet' : 'btn-white'
              }`}
            >
              {isHi ? s.hi : s.en}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-display text-xs font-bold text-[#5c4f73] sm:text-sm">
            {isHi ? 'ट्रेसिंग:' : 'Trace:'}
          </span>
          {(
            [
              { id: 'none', en: 'Free', hi: 'फ़्री' },
              { id: 'abc', en: 'A–Z', hi: 'A–Z' },
              { id: 'hindi', en: 'अ–ह', hi: 'अ–ह' },
              { id: 'nums', en: '1–10', hi: '1–10' },
            ] as const
          ).map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                setGuideSet(g.id);
                if (g.id === 'abc') setTraceChar('A');
                else if (g.id === 'hindi') setTraceChar('अ');
                else if (g.id === 'nums') setTraceChar('1');
              }}
              className={`btn-3d px-3 py-1.5 text-xs ${
                guideSet === g.id ? 'btn-pink' : 'btn-white'
              }`}
            >
              {isHi ? g.hi : g.en}
            </button>
          ))}
        </div>
      </div>

      {activeGuideList.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {activeGuideList.map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => setTraceChar(ch)}
              className={`btn-3d h-11 min-w-[2.75rem] px-2.5 text-lg font-bold ${
                traceChar === ch ? 'btn-amber' : 'btn-white'
              }`}
            >
              {ch}
            </button>
          ))}
        </div>
      )}

      <div
        ref={containerRef}
        className="relative overflow-hidden rounded-[2rem] border-4 border-white shadow-[0_12px_0_0_#e5d2e3,0_20px_34px_-12px_rgba(91,33,182,0.2)]"
        style={{ backgroundColor: surfaceBg }}
      >
        {surface === 'grid' && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, transparent 0, transparent 43px, rgba(124,58,237,0.18) 43px, rgba(124,58,237,0.18) 45px)',
            }}
            aria-hidden="true"
          />
        )}

        {guideSet !== 'none' && traceChar && (
          <div
            className="pointer-events-none absolute inset-0 flex select-none items-center justify-center font-display font-bold"
            style={{
              fontSize: 'clamp(10rem, 32vw, 18rem)',
              color:
                surface === 'chalk'
                  ? 'rgba(255, 255, 255, 0.16)'
                  : 'rgba(124, 58, 237, 0.13)',
            }}
            aria-hidden="true"
          >
            {traceChar}
          </div>
        )}

        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative z-10 block w-full cursor-crosshair touch-none"
          aria-label={isHi ? 'लिखने और चित्र बनाने का पैड' : 'Interactive writing and drawing pad'}
        />
      </div>

      <div className="panel-3d flex flex-col gap-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {INK_COLORS.map((c) => {
            const selected = !isEraser && color === c.hex;
            return (
              <button
                key={c.hex}
                type="button"
                onClick={() => {
                  setColor(c.hex);
                  setIsEraser(false);
                }}
                aria-label={isHi ? c.label.hi : c.label.en}
                title={isHi ? c.label.hi : c.label.en}
                className={`h-9 w-9 cursor-pointer rounded-full border-2 transition-transform sm:h-10 sm:w-10 ${
                  selected
                    ? 'scale-115 border-amber-400 ring-4 ring-amber-200'
                    : 'border-slate-300 hover:scale-105'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {BRUSH_SIZES.map((b) => (
              <button
                key={b.size}
                type="button"
                onClick={() => setBrushSize(b.size)}
                className={`btn-3d px-3 py-2 text-xs sm:text-sm ${
                  brushSize === b.size ? 'btn-violet' : 'btn-white'
                }`}
              >
                <span
                  className="inline-block rounded-full bg-current"
                  style={{ width: Math.min(16, b.size + 2), height: Math.min(16, b.size + 2) }}
                />
                <span>{isHi ? b.label.hi : b.label.en}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsEraser(false)}
              className={`btn-3d px-3.5 py-2 text-xs sm:text-sm ${
                !isEraser ? 'btn-pink' : 'btn-white'
              }`}
            >
              <Pencil className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'पेंसिल' : 'Pen'}</span>
            </button>
            <button
              type="button"
              onClick={() => setIsEraser(true)}
              className={`btn-3d px-3.5 py-2 text-xs sm:text-sm ${
                isEraser ? 'btn-amber' : 'btn-white'
              }`}
            >
              <Eraser className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'रबर' : 'Eraser'}</span>
            </button>
            <button
              type="button"
              onClick={handleUndo}
              disabled={undoCount === 0}
              className="btn-3d btn-white px-3.5 py-2 text-xs sm:text-sm"
            >
              <Undo2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'पीछे' : 'Undo'}</span>
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="btn-3d btn-rose px-3.5 py-2 text-xs sm:text-sm"
            >
              <Trash2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'साफ करें' : 'Clear'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="btn-3d btn-green px-3.5 py-2 text-xs sm:text-sm"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'सेव करें' : 'Save'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
