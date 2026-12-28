import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackGradient?: string;
  aspectClass?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackGradient = 'from-sky-100 via-blue-50 to-amber-50',
  aspectClass = 'aspect-[4/3]',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex w-full items-center justify-center bg-gradient-to-br ${fallbackGradient} text-slate-600 ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex flex-col items-center gap-1.5 px-3 text-center">
          <ImageOff className="h-7 w-7 opacity-60" aria-hidden="true" />
          <span className="font-display text-sm font-semibold text-slate-700">
            {fallbackLabel || alt}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
