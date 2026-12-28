import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { HelpCircle, RotateCcw, SkipForward, Sparkles, Star } from 'lucide-react';
import type { Lang } from '../../types';
import {
  BARAHKHADI_BASE,
  buildBarahkhadi,
  SWAR,
  VYANJAN,
  WORD_BUILD_LIST,
} from '../../data/basicsData';
import { playChime, speakText } from '../../utils/speech';

export type HindiTab = 'swar' | 'vyanjan' | 'words' | 'barahkhadi';

interface HindiBasicsFolderProps {
  lang: Lang;
  tab: HindiTab;
  onTabChange: (tab: HindiTab) => void;
  activeId: string | null;
  onSpeakOne: (id: string, text: string, itemLang?: Lang) => void;
}

const WORD_STARS_KEY = 'nanhi_udaan_word_stars_v1';

const TABS: Array<{ id: HindiTab; en: string; hi: string }> = [
  { id: 'swar', en: 'Vowels (Swar)', hi: 'स्वर (अ–अः)' },
  { id: 'vyanjan', en: 'Consonants', hi: 'व्यंजन (क–ज्ञ)' },
  { id: 'words', en: 'Word Builder (क+म+ल)', hi: 'शब्द बनाओ (क+म+ल)' },
  { id: 'barahkhadi', en: 'Barahkhadi', hi: 'बारहखड़ी' },
];

interface TileOption {
  uid: string;
  char: string;
  used: boolean;
}

function buildTilesForWord(targetLetters: string[]): TileOption[] {
  const pool = VYANJAN.map((v) => v.char).filter(
    (ch) => ch !== 'ङ' && ch !== 'ञ' && !targetLetters.includes(ch)
  );
  // Pick 2 distinct distractors deterministically shuffled
  const shuffledPool = [...pool].sort(() => Math.random() - 0.5);
  const distractors = shuffledPool.slice(0, 2);
  const allChars = [...targetLetters, ...distractors];
  const tiles = allChars.map((char, idx) => ({
    uid: `${char}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
    char,
    used: false,
  }));
  return tiles.sort(() => Math.random() - 0.5);
}

export function HindiBasicsFolder({
  lang,
  tab,
  onTabChange,
  activeId,
  onSpeakOne,
}: HindiBasicsFolderProps) {
  const [selectedBase, setSelectedBase] = useState<string>('क');
  const isHi = lang === 'hi';
  const barahkhadiRows = useMemo(() => buildBarahkhadi(selectedBase), [selectedBase]);

  // Live Word Builder State (क + म + ल = कमल)
  const [wordIdx, setWordIdx] = useState<number>(0);
  const [placed, setPlaced] = useState<Array<TileOption | null>>([]);
  const [tiles, setTiles] = useState<TileOption[]>([]);
  const [solved, setSolved] = useState<boolean>(false);
  const [shakeSlot, setShakeSlot] = useState<boolean>(false);
  const [hintChar, setHintChar] = useState<string | null>(null);
  const [stars, setStars] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(WORD_STARS_KEY) || 0) || 0;
    } catch {
      return 0;
    }
  });
  const advanceTimerRef = useRef<number | null>(null);

  const currentWord = WORD_BUILD_LIST[wordIdx % WORD_BUILD_LIST.length];

  const loadWord = useCallback((idx: number) => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    const item = WORD_BUILD_LIST[idx % WORD_BUILD_LIST.length];
    setWordIdx(idx % WORD_BUILD_LIST.length);
    setPlaced(Array.from({ length: item.letters.length }, () => null));
    setTiles(buildTilesForWord(item.letters));
    setSolved(false);
    setShakeSlot(false);
    setHintChar(null);
  }, []);

  useEffect(() => {
    loadWord(0);
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, [loadWord]);

  const handleTileTap = (tile: TileOption) => {
    if (solved || tile.used) return;
    const nextSlotIdx = placed.findIndex((p) => p === null);
    if (nextSlotIdx === -1) return;

    const expected = currentWord.letters[nextSlotIdx];
    if (tile.char === expected) {
      playChime('tap');
      speakText(tile.char, 'hi');

      const nextPlaced = [...placed];
      nextPlaced[nextSlotIdx] = tile;
      const nextTiles = tiles.map((t) => (t.uid === tile.uid ? { ...t, used: true } : t));

      setPlaced(nextPlaced);
      setTiles(nextTiles);
      setHintChar(null);

      // Check if word is completely built!
      if (nextPlaced.every((p) => p !== null)) {
        setSolved(true);
        playChime('win');
        setStars((prev) => {
          const updated = prev + 1;
          try {
            localStorage.setItem(WORD_STARS_KEY, String(updated));
          } catch {
            // Ignore storage errors
          }
          return updated;
        });
        const joinedSpell = currentWord.letters.join(', ');
        window.setTimeout(() => {
          speakText(`शाबाश! ${joinedSpell}, मिलकर बन गया ${currentWord.word}!`, 'hi');
        }, 420);
        advanceTimerRef.current = window.setTimeout(() => {
          loadWord((wordIdx + 1) % WORD_BUILD_LIST.length);
        }, 3200);
      }
    } else {
      playChime('wrong');
      setShakeSlot(true);
      speakText(`नहीं, ${tile.char} नहीं। फिर से कोशिश करो!`, 'hi');
      window.setTimeout(() => setShakeSlot(false), 450);
    }
  };

  const handleHint = () => {
    if (solved) return;
    const nextSlotIdx = placed.findIndex((p) => p === null);
    if (nextSlotIdx === -1) return;
    const expected = currentWord.letters[nextSlotIdx];
    setHintChar(expected);
    speakText(`अगला अक्षर है ${expected}`, 'hi');
  };

  const handleClear = () => {
    if (solved) return;
    setPlaced(Array.from({ length: currentWord.letters.length }, () => null));
    setTiles((prev) => prev.map((t) => ({ ...t, used: false })));
    setHintChar(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => onTabChange(t.id)}
            className={`btn-3d shrink-0 px-4 py-2.5 text-sm ${
              tab === t.id ? 'btn-orange' : 'btn-white'
            }`}
          >
            {isHi ? t.hi : t.en}
          </button>
        ))}
      </div>

      {tab === 'swar' && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {SWAR.map((item) => {
            const id = `sw-${item.char}`;
            const speaking = activeId === id;
            return (
              <button
                key={id}
                type="button"
                data-ap-id={id}
                onClick={() => onSpeakOne(id, `${item.char} से ${item.wordHi}`, 'hi')}
                style={{ ['--card-lip' as string]: '#f5cfa5' }}
                className={`card-3d card-3d-hover flex flex-col items-center p-4 text-center cursor-pointer ${
                  speaking ? 'is-speaking-active' : ''
                }`}
              >
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-2xl text-4xl shadow-inner border-2 border-white"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                >
                  {item.icon}
                </div>
                <span className="mt-2 font-display text-4xl font-bold text-orange-600">
                  {item.char}
                </span>
                <span className="mt-1 font-display text-lg font-semibold text-[#2b2140]">
                  {isHi ? item.wordHi : item.wordEn}
                </span>
                <span className="mt-0.5 text-xs font-medium text-[#675b7c]">
                  {isHi ? item.meaning.hi : item.meaning.en}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {tab === 'vyanjan' && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {VYANJAN.map((item) => {
            const id = `vy-${item.char}`;
            const speaking = activeId === id;
            return (
              <button
                key={id}
                type="button"
                data-ap-id={id}
                onClick={() => onSpeakOne(id, `${item.char} से ${item.wordHi}`, 'hi')}
                style={{ ['--card-lip' as string]: '#b7e4c7' }}
                className={`card-3d card-3d-hover flex flex-col items-center p-3.5 text-center cursor-pointer ${
                  speaking ? 'is-speaking-active' : ''
                }`}
              >
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl text-3xl shadow-inner border-2 border-white"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                >
                  {item.icon}
                </div>
                <span className="mt-1.5 font-display text-3xl font-bold text-emerald-700">
                  {item.char}
                </span>
                <span className="mt-1 font-display text-base font-semibold text-[#2b2140]">
                  {isHi ? item.wordHi : item.wordEn}
                </span>
                <span className="mt-0.5 text-xs text-[#675b7c]">
                  {isHi ? item.meaning.hi : item.meaning.en}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* LIVE HINDI WORD BUILDER (क + म + ल = कमल) */}
      {tab === 'words' && (
        <div className="mx-auto max-w-2xl space-y-5">
          <div className="panel-3d p-5 sm:p-7 text-center">
            {/* Top Counter + Stars */}
            <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-bold">
              <span className="rounded-xl bg-orange-100 px-3 py-1.5 text-orange-700 tabular-nums">
                {isHi
                  ? `शब्द ${wordIdx + 1} / ${WORD_BUILD_LIST.length}`
                  : `Word ${wordIdx + 1} / ${WORD_BUILD_LIST.length}`}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-amber-100 px-3 py-1.5 text-amber-800 tabular-nums">
                <Star className="h-4 w-4 fill-amber-500 text-amber-500" aria-hidden="true" />
                {stars}
              </span>
            </div>

            {/* Picture Cue + Meaning */}
            <div className="mt-5 flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => speakText(currentWord.word, 'hi')}
                className="flex h-28 w-28 items-center justify-center rounded-3xl border-4 border-white bg-gradient-to-b from-amber-50 to-orange-100 text-6xl shadow-[0_8px_0_0_#fed7aa,0_14px_24px_-8px_rgba(234,88,12,0.25)] transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                aria-label={currentWord.word}
              >
                {currentWord.icon}
              </button>
              <p className="mt-1 font-display text-lg font-bold text-[#2b2140]">
                {isHi ? currentWord.meaning.hi : `${currentWord.meaning.en} (${currentWord.meaning.hi})`}
              </p>
              <p className="text-xs font-semibold text-[#675b7c]">
                {isHi
                  ? 'नीचे से सही अक्षर चुनकर जोड़ें'
                  : 'Tap the right letters below to join the word'}
              </p>
            </div>

            {/* Equation Slots: [ क ] + [ म ] + [ ल ] = [ कमल ] */}
            <div
              className={`mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3 transition-transform ${
                shakeSlot ? 'translate-x-1' : ''
              }`}
            >
              {currentWord.letters.map((_, idx) => {
                const filled = placed[idx];
                return (
                  <div key={idx} className="flex items-center gap-2 sm:gap-3">
                    <div
                      className={`flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl border-3 font-display text-3xl sm:text-4xl font-bold transition-all ${
                        filled
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-700 shadow-[0_5px_0_0_#6ee7b7] scale-105'
                          : 'border-dashed border-orange-300 bg-orange-50/70 text-orange-300'
                      }`}
                    >
                      {filled ? filled.char : '?'}
                    </div>
                    {idx < currentWord.letters.length - 1 && (
                      <span className="font-display text-2xl sm:text-3xl font-bold text-orange-500">
                        +
                      </span>
                    )}
                  </div>
                );
              })}

              <span className="font-display text-2xl sm:text-3xl font-bold text-purple-600">
                =
              </span>

              <div
                className={`flex min-h-[4rem] sm:min-h-[5rem] min-w-[5.5rem] items-center justify-center rounded-2xl border-3 px-4 font-display text-2xl sm:text-3xl font-bold transition-all ${
                  solved
                    ? 'border-pink-400 bg-gradient-to-b from-pink-100 to-amber-100 text-pink-700 shadow-[0_6px_0_0_#f472b6] scale-110'
                    : 'border-purple-200 bg-purple-50 text-purple-300'
                }`}
              >
                {solved ? currentWord.word : '___'}
              </div>
            </div>

            {/* Celebration Banner */}
            {solved && (
              <div className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-emerald-100 px-5 py-2.5 font-display text-lg font-bold text-emerald-800 shadow-sm">
                <Sparkles className="h-5 w-5 text-amber-500" aria-hidden="true" />
                <span>
                  {isHi
                    ? `शाबाश! ${currentWord.letters.join(' + ')} = ${currentWord.word}`
                    : `Awesome! ${currentWord.letters.join(' + ')} = ${currentWord.word}`}
                </span>
              </div>
            )}

            {/* Shuffled 3D Letter Tiles */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              {tiles.map((tile) => {
                const isHinted = hintChar === tile.char && !tile.used;
                return (
                  <button
                    key={tile.uid}
                    type="button"
                    disabled={tile.used || solved}
                    onClick={() => handleTileTap(tile)}
                    className={`flex h-16 w-16 sm:h-18 sm:w-18 items-center justify-center rounded-2xl font-display text-3xl sm:text-4xl font-bold transition-all ${
                      tile.used
                        ? 'border-2 border-gray-200 bg-gray-100 text-gray-300 scale-95 cursor-default'
                        : isHinted
                          ? 'bg-gradient-to-b from-amber-300 to-orange-400 text-[#2b2140] shadow-[0_6px_0_0_#ea580c] scale-110 ring-4 ring-amber-200 cursor-pointer'
                          : 'bg-gradient-to-b from-white to-orange-50 text-[#2b2140] border-2 border-orange-200 shadow-[0_6px_0_0_#fdba74] hover:-translate-y-1 active:translate-y-1 cursor-pointer'
                    }`}
                  >
                    {tile.char}
                  </button>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleHint}
                disabled={solved}
                className="btn-3d btn-amber px-4 py-2 text-sm disabled:opacity-50"
              >
                <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'संकेत' : 'Hint'}</span>
              </button>
              <button
                type="button"
                onClick={handleClear}
                disabled={solved}
                className="btn-3d btn-white px-4 py-2 text-sm disabled:opacity-50"
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'दोबारा' : 'Reset'}</span>
              </button>
              <button
                type="button"
                onClick={() => loadWord((wordIdx + 1) % WORD_BUILD_LIST.length)}
                className="btn-3d btn-violet px-4 py-2 text-sm"
              >
                <SkipForward className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'अगला शब्द' : 'Next Word'}</span>
              </button>
            </div>
          </div>

          {/* Quick Live Word Strip so kids can jump to any word */}
          <div className="flex flex-wrap justify-center gap-2">
            {WORD_BUILD_LIST.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => loadWord(idx)}
                className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  idx === wordIdx
                    ? 'bg-orange-500 text-white shadow-[0_3px_0_0_#c2410c]'
                    : 'bg-white text-[#534668] border border-orange-200 hover:bg-orange-50'
                }`}
              >
                <span aria-hidden="true">{item.icon}</span>
                <span>{item.word}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {tab === 'barahkhadi' && (
        <div className="space-y-6">
          <div className="panel-3d p-4">
            <div className="mb-2.5 text-xs font-semibold text-[#675b7c]">
              {isHi ? 'व्यंजन चुनें (क से ज्ञ)' : 'Choose Consonant'}
            </div>
            <div className="flex flex-wrap gap-2">
              {BARAHKHADI_BASE.map((v) => (
                <button
                  key={v.char}
                  type="button"
                  onClick={() => setSelectedBase(v.char)}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl font-display text-xl font-bold transition-all cursor-pointer ${
                    v.char === selectedBase
                      ? 'bg-gradient-to-b from-orange-400 to-orange-500 text-white shadow-[0_3px_0_0_#c2410c]'
                      : 'bg-amber-50 text-[#2b2140] hover:bg-amber-100 border border-amber-200'
                  }`}
                >
                  {v.char}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {barahkhadiRows.map((row) => {
              const id = `bk-${selectedBase}-${row.syllable}`;
              const speaking = activeId === id;
              return (
                <button
                  key={id}
                  type="button"
                  data-ap-id={id}
                  onClick={() => onSpeakOne(id, row.syllable, 'hi')}
                  style={{ ['--card-lip' as string]: '#e3c8f2' }}
                  className={`card-3d card-3d-hover flex flex-col items-center p-4 text-center cursor-pointer ${
                    speaking ? 'is-speaking-active' : ''
                  }`}
                >
                  <span className="text-xs font-semibold text-[#8c7da3]">{row.matraLabel}</span>
                  <span className="mt-1 font-display text-4xl font-bold text-purple-700">
                    {row.syllable}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
