import { ArrowLeft, Eye, EyeOff, Globe, Play, Square } from 'lucide-react';
import type { Lang } from '../types';

interface HeaderProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  activeFolderTitle?: string;
  onBack?: () => void;
  isAutoPlaying: boolean;
  onToggleFullPlay: () => void;
  playLabel?: { en: string; hi: string; shortEn: string; shortHi: string };
  stopLabel?: { en: string; hi: string };
  hidePlay?: boolean;
  eyeProtect: boolean;
  onToggleEyeProtect: () => void;
}

export function Header({
  lang,
  onToggleLang,
  activeFolderTitle,
  onBack,
  isAutoPlaying,
  onToggleFullPlay,
  playLabel,
  stopLabel,
  hidePlay = false,
  eyeProtect,
  onToggleEyeProtect,
}: HeaderProps) {
  const isHi = lang === 'hi';
  const defaultPlay = {
    en: 'Play Full App',
    hi: 'पूरा ऐप सुनें',
    shortEn: 'Play',
    shortHi: 'सुनें',
  };
  const label = playLabel ?? defaultPlay;
  const sLabel = stopLabel ?? { en: 'Stop', hi: 'रोकें' };

  return (
    <header className="sticky top-0 z-40 border-b border-pink-200/80 bg-[#fff9f5]/95 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3">
        {/* Left: Brand + Play All right beside Nanhi Udaan on Home, OR Back + Title inside a Folder */}
        {onBack ? (
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onBack}
              className="btn-3d btn-white px-3 py-2 text-sm sm:px-4"
              aria-label={isHi ? 'वापस होम पर जाएं' : 'Back to Home'}
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'वापस' : 'Back'}</span>
            </button>
            {activeFolderTitle && (
              <h1 className="hidden truncate font-display text-lg font-bold text-[#2b2140] md:block lg:text-xl">
                {activeFolderTitle}
              </h1>
            )}
          </div>
        ) : (
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-2 whitespace-nowrap shrink-0">
              <div
                className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-500 text-white shadow-[0_4px_0_0_#6d28d9]"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 fill-current">
                  <path d="M12 2l2.8 6.3 6.9.7-5.2 4.6 1.6 6.7L12 16.8 5.9 20.3l1.6-6.7L2.3 9l6.9-.7L12 2z" />
                </svg>
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-[#2b2140] sm:text-2xl">
                {isHi ? 'नन्ही उड़ान' : 'Nanhi Udaan'}
              </span>
            </div>

            {!hidePlay && (
              <button
                type="button"
                onClick={onToggleFullPlay}
                className={`btn-3d px-3 py-2 text-xs sm:px-4 sm:text-sm ${
                  isAutoPlaying ? 'btn-rose' : 'btn-green'
                }`}
                aria-label={
                  isAutoPlaying
                    ? isHi
                      ? sLabel.hi
                      : sLabel.en
                    : isHi
                      ? label.hi
                      : label.en
                }
              >
                {isAutoPlaying ? (
                  <>
                    <Square className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
                    <span>{isHi ? sLabel.hi : sLabel.en}</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
                    <span className="hidden sm:inline">{isHi ? label.hi : label.en}</span>
                    <span className="sm:hidden">{isHi ? label.shortHi : label.shortEn}</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}

        {/* Right: Folder Play button (when inside a folder) + Hindi/English Toggle */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-2.5">
          {onBack && !hidePlay && (
            <button
              type="button"
              onClick={onToggleFullPlay}
              className={`btn-3d px-3 py-2 text-xs sm:px-4 sm:text-sm ${
                isAutoPlaying ? 'btn-rose' : 'btn-green'
              }`}
              aria-label={
                isAutoPlaying
                  ? isHi
                    ? sLabel.hi
                    : sLabel.en
                  : isHi
                    ? label.hi
                    : label.en
              }
            >
              {isAutoPlaying ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
                  <span>{isHi ? sLabel.hi : sLabel.en}</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">{isHi ? label.hi : label.en}</span>
                  <span className="sm:hidden">{isHi ? label.shortHi : label.shortEn}</span>
                </>
              )}
            </button>
          )}

          {/* Eye Protection Blue-Light Care Toggle */}
          <button
            type="button"
            onClick={onToggleEyeProtect}
            className={`btn-3d px-2.5 py-2 text-xs sm:px-3 sm:text-sm ${
              eyeProtect ? 'btn-amber' : 'btn-white'
            }`}
            aria-pressed={eyeProtect}
            aria-label={
              isHi
                ? eyeProtect
                  ? 'आँख सुरक्षा बंद करें'
                  : 'आँख सुरक्षा चालू करें'
                : eyeProtect
                  ? 'Turn off eye protection'
                  : 'Turn on eye protection'
            }
            title={isHi ? 'आँख सुरक्षा (नीली रोशनी से बचाव)' : 'Eye Protection (Blue-light filter)'}
          >
            {eyeProtect ? (
              <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <EyeOff className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden lg:inline">{isHi ? 'आँख सुरक्षा' : 'Eye Care'}</span>
          </button>

          {/* Global Hindi / English Switch */}
          <div
            className="inline-flex items-center rounded-2xl border-2 border-purple-200 bg-purple-50/90 p-0.5 shadow-inner"
            role="group"
            aria-label={isHi ? 'भाषा चुनें' : 'Choose language'}
          >
            <Globe className="ml-1.5 mr-0.5 hidden h-4 w-4 text-purple-600 sm:block" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onToggleLang('hi')}
              className={`rounded-xl px-2.5 py-1.5 font-display text-xs font-bold whitespace-nowrap transition-all sm:px-3 sm:text-sm cursor-pointer ${
                isHi
                  ? 'bg-gradient-to-b from-pink-400 to-pink-500 text-white shadow-[0_2px_0_0_#9d174d]'
                  : 'text-[#5b4d70] hover:text-[#2b2140]'
              }`}
              aria-pressed={isHi}
            >
              हिंदी
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`rounded-xl px-2.5 py-1.5 font-display text-xs font-bold whitespace-nowrap transition-all sm:px-3 sm:text-sm cursor-pointer ${
                !isHi
                  ? 'bg-gradient-to-b from-purple-500 to-purple-600 text-white shadow-[0_2px_0_0_#5b21b6]'
                  : 'text-[#5b4d70] hover:text-[#2b2140]'
              }`}
              aria-pressed={!isHi}
            >
              English
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
