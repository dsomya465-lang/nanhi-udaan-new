import { Volume2 } from 'lucide-react';
import type { Lang } from '../../types';
import { ENGLISH_ALPHABETS } from '../../data/basicsData';

interface EnglishAzFolderProps {
  lang: Lang;
  activeId: string | null;
  onSpeakOne: (id: string, text: string, itemLang?: Lang) => void;
}

export function EnglishAzFolder({ lang, activeId, onSpeakOne }: EnglishAzFolderProps) {
  const isHi = lang === 'hi';

  const spellWord = (word: string) =>
    word
      .toUpperCase()
      .split('')
      .filter((ch) => /[A-Z]/.test(ch))
      .join(' ');

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {ENGLISH_ALPHABETS.map((a) => {
        const cardId = `az-${a.letter}`;
        const cardSpeaking = activeId === cardId;

        const allWordsSpeech = a.words
          .map((w) =>
            isHi
              ? `${spellWord(w.word)}, ${w.word} माने ${w.hi}`
              : `${spellWord(w.word)}, ${w.word}`
          )
          .join('. ');

        return (
          <div
            key={cardId}
            data-ap-id={cardId}
            style={{ backgroundColor: a.color, ['--card-lip' as string]: '#e2d2e4' }}
            className={`card-3d flex flex-col gap-3 p-4 transition-all ${
              cardSpeaking ? 'is-speaking-active' : ''
            }`}
          >
            {/* Big Letter Header (tap to read all 3 words) */}
            <button
              type="button"
              onClick={() =>
                onSpeakOne(
                  cardId,
                  isHi
                    ? `${a.letter}। ${allWordsSpeech}`
                    : `${a.letter}, sound ${a.phonics}. ${allWordsSpeech}`,
                  isHi ? 'hi' : 'en'
                )
              }
              className="flex items-center justify-between gap-3 rounded-2xl bg-white/80 px-3.5 py-2.5 text-left shadow-sm transition-transform hover:scale-[1.01] cursor-pointer"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-4xl font-bold leading-none text-[#2b2140]">
                  {a.letter}
                  <span className="ml-0.5 text-3xl text-purple-600">
                    {a.letter.toLowerCase()}
                  </span>
                </span>
                <span className="text-xs font-bold text-purple-700">
                  {isHi ? `ध्वनि: "${a.phonics}"` : `Sound: "${a.phonics}"`}
                </span>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>

            {/* 3 Spellings + Meanings + Picture Badges */}
            <div className="flex flex-col gap-2">
              {a.words.map((w, idx) => {
                const wordId = `az-${a.letter}-${idx}`;
                const speakingWord = activeId === wordId;
                const spacedSpelling = w.word
                  .toUpperCase()
                  .split('')
                  .filter((ch) => /[A-Z]/.test(ch))
                  .join('-');

                return (
                  <button
                    key={wordId}
                    type="button"
                    data-ap-id={wordId}
                    onClick={() =>
                      onSpeakOne(
                        wordId,
                        isHi
                          ? `${spellWord(w.word)}। ${w.word}। हिंदी अर्थ: ${w.hi}`
                          : `${spellWord(w.word)}. ${w.word}. Meaning in Hindi: ${w.hi}`,
                        isHi ? 'hi' : 'en'
                      )
                    }
                    className={`flex items-center gap-3 rounded-2xl border-2 border-white bg-white/90 px-3 py-2 text-left shadow-[0_3px_0_0_rgba(107,33,168,0.12)] transition-all hover:bg-white hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer ${
                      speakingWord ? 'is-speaking-active ring-2 ring-purple-400' : ''
                    }`}
                  >
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-3xl shadow-inner"
                      style={{ backgroundColor: a.color }}
                      aria-hidden="true"
                    >
                      {w.icon}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-base font-bold text-[#2b2140] truncate">
                          {w.word}
                        </span>
                        <span className="shrink-0 text-xs font-bold text-pink-600">
                          {w.hi}
                        </span>
                      </div>
                      <div className="mt-0.5 flex items-center justify-between gap-2 text-[11px] font-semibold tracking-wide text-purple-700/90">
                        <span className="truncate">{spacedSpelling}</span>
                        {!isHi && (
                          <span className="shrink-0 text-[#675b7c] font-medium">
                            {w.en}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
