import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Loader2,
  Send,
  Trash2,
  Upload,
} from 'lucide-react';
import type { Lang } from '../../types';
import { stopSpeaking } from '../../utils/speech';

interface ScanAnswer {
  title: string;
  steps: string[];
  finalAnswer: string;
  funTip: string;
}

interface ScannerFolderProps {
  lang: Lang;
  onSpeakOne: (id: string, text: string, itemLang?: Lang) => void;
  suppressStopOnUnmount?: boolean;
}

export function ScannerFolder({
  lang,
  onSpeakOne,
  suppressStopOnUnmount = false,
}: ScannerFolderProps) {
  const isHi = lang === 'hi';
  const [question, setQuestion] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageMime, setImageMime] = useState<string>('image/jpeg');
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [answer, setAnswer] = useState<ScanAnswer | null>(null);
  const [answerLang, setAnswerLang] = useState<Lang>(lang);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraOpen(false);
  }, []);

  const suppressRef = useRef(suppressStopOnUnmount);
  useEffect(() => {
    suppressRef.current = suppressStopOnUnmount;
  }, [suppressStopOnUnmount]);

  useEffect(() => {
    return () => {
      stopCamera();
      if (!suppressRef.current) {
        stopSpeaking();
      }
    };
  }, [stopCamera]);

  const buildSpokenAnswer = useCallback(
    (ans: ScanAnswer, useLang: Lang) => {
      const stepsJoined = ans.steps
        .map((s, i) => (useLang === 'hi' ? `कदम ${i + 1}: ${s}` : `Step ${i + 1}: ${s}`))
        .join('. ');
      return useLang === 'hi'
        ? `${ans.title}। ${stepsJoined}। अंतिम उत्तर: ${ans.finalAnswer}। ${ans.funTip}`
        : `${ans.title}. ${stepsJoined}. Final answer: ${ans.finalAnswer}. ${ans.funTip}`;
    },
    []
  );

  const openLiveCamera = async () => {
    setCameraError(null);
    setApiError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        fileInputRef.current?.click();
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOpen(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      });
    } catch {
      setCameraError(
        isHi
          ? 'कैमरा उपलब्ध नहीं है। आप नीचे "गैलरी से चुनें" बटन से फ़ोटो चुन सकते हैं।'
          : 'Camera permission is unavailable. You can use "Upload Photo" to pick a picture.'
      );
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    if (!video) return;
    const w = Math.min(1280, video.videoWidth || 640);
    const h = Math.round(((video.videoHeight || 480) / (video.videoWidth || 640)) * w);
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, w, h);
    setImagePreview(canvas.toDataURL('image/jpeg', 0.85));
    setImageMime('image/jpeg');
    stopCamera();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setApiError(null);
    if (file.size > 6 * 1024 * 1024) {
      setApiError(
        isHi ? 'कृपया 6 MB से छोटी फ़ोटो चुनें।' : 'Please choose a photo smaller than 6 MB.'
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
        setImageMime(file.type || 'image/jpeg');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSolve = async (e?: React.FormEvent) => {
    e?.preventDefault();
    stopSpeaking();
    setApiError(null);

    if (!question.trim() && !imagePreview) {
      setApiError(
        isHi ? 'कृपया अपना प्रश्न लिखें या फ़ोटो जोड़ें।' : 'Please type a question or add a photo first.'
      );
      return;
    }

    setLoading(true);
    setAnswer(null);

    try {
      const response = await fetch('/api/scan-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: question.trim(),
          imageData: imagePreview,
          mimeType: imageMime,
          lang,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setApiError(
          data.error ||
            (isHi ? 'उत्तर लाने में समस्या आई। कृपया फिर प्रयास करें।' : 'Unable to solve right now. Please try again.')
        );
        return;
      }
      setAnswer(data.answer);
      setAnswerLang(lang);
      onSpeakOne('scanner-result', buildSpokenAnswer(data.answer, lang), lang);
    } catch {
      setApiError(
        isHi ? 'नेटवर्क समस्या आई। कृपया दोबारा प्रयास करें।' : 'Network error while connecting. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="panel-3d p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={cameraOpen ? stopCamera : openLiveCamera}
            className={`btn-3d px-4 py-2.5 text-sm ${cameraOpen ? 'btn-rose' : 'btn-violet'}`}
          >
            <Camera className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {cameraOpen
                ? isHi ? 'कैमरा बंद करें' : 'Close Camera'
                : isHi ? 'कैमरा से फ़ोटो लें' : 'Take Live Photo'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="btn-3d btn-white px-4 py-2.5 text-sm"
          >
            <Upload className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isHi ? 'गैलरी से चुनें' : 'Upload Photo'}</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {cameraError && (
          <div className="flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-sm font-medium text-amber-900">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{cameraError}</span>
          </div>
        )}

        {cameraOpen && (
          <div className="space-y-3 overflow-hidden rounded-2xl bg-[#2b2140] p-3">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="aspect-[4/3] w-full rounded-xl object-cover"
            />
            <div className="flex justify-center gap-3">
              <button type="button" onClick={capturePhoto} className="btn-3d btn-amber px-6 py-2.5 text-sm">
                <Camera className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'फ़ोटो खींचें' : 'Capture Photo'}</span>
              </button>
            </div>
          </div>
        )}

        {imagePreview && !cameraOpen && (
          <div className="relative overflow-hidden rounded-2xl border-2 border-purple-200 bg-purple-50 p-2">
            <img
              src={imagePreview}
              alt={isHi ? 'चुनी हुई फ़ोटो' : 'Selected question photo'}
              className="max-h-72 w-full rounded-xl object-contain"
            />
            <button
              type="button"
              onClick={() => setImagePreview(null)}
              className="btn-3d btn-rose absolute right-4 top-4 px-3 py-1.5 text-xs"
              aria-label={isHi ? 'फ़ोटो हटाएं' : 'Remove photo'}
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'हटाएं' : 'Remove'}</span>
            </button>
          </div>
        )}

        <form onSubmit={handleSolve} className="space-y-4">
          <textarea
            id="scanner-q-input"
            rows={3}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={
              isHi
                ? 'अपना सवाल यहाँ लिखें (उदाहरण: 24 में से 9 घटाने पर कितना बचता है?)'
                : 'Type your question here (e.g., How do I subtract 24 minus 9?)'
            }
            className="w-full rounded-2xl border-2 border-pink-200 bg-pink-50/40 p-3.5 text-base text-[#2b2140] placeholder:text-[#8c7da3] focus:border-purple-500 focus:bg-white focus:outline-none"
          />

          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" disabled={loading} className="btn-3d btn-pink px-6 py-3 text-base">
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin shrink-0" aria-hidden="true" />
              ) : (
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {loading
                  ? isHi ? 'उत्तर तैयार हो रहा है...' : 'Solving...'
                  : isHi ? 'सरल उत्तर पाएं' : 'Get Answer'}
              </span>
            </button>

            {(question || imagePreview || answer) && (
              <button
                type="button"
                onClick={() => {
                  setQuestion('');
                  setImagePreview(null);
                  setAnswer(null);
                  setApiError(null);
                  stopSpeaking();
                }}
                className="btn-3d btn-white px-4 py-3 text-sm"
              >
                {isHi ? 'साफ़ करें' : 'Clear'}
              </button>
            )}
          </div>
        </form>
      </div>

      {apiError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border-2 border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-800"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{apiError}</span>
        </div>
      )}

      {answer && (
        <button
          type="button"
          data-ap-id="scanner-result"
          onClick={() => onSpeakOne('scanner-result', buildSpokenAnswer(answer, answerLang), answerLang)}
          className="card-3d card-3d-hover block w-full space-y-4 p-5 text-left sm:p-6 cursor-pointer"
        >
          <h3 className="font-display text-2xl font-bold text-[#2b2140]">{answer.title}</h3>

          {answer.steps.length > 0 && (
            <ol className="space-y-2.5">
              {answer.steps.map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-2xl border border-purple-100 bg-purple-50/70 p-3.5 text-sm font-medium leading-relaxed text-[#2b2140]"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-purple-600 font-display text-sm font-bold text-white tabular-nums">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          )}

          {answer.finalAnswer && (
            <div className="flex items-start gap-2.5 rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-4 text-base font-bold text-emerald-900">
              <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-emerald-600" aria-hidden="true" />
              <span>
                {answerLang === 'hi' ? 'अंतिम उत्तर: ' : 'Final Answer: '}
                {answer.finalAnswer}
              </span>
            </div>
          )}

          {answer.funTip && (
            <p className="text-sm font-medium text-amber-800">{answer.funTip}</p>
          )}
        </button>
      )}
    </div>
  );
}
