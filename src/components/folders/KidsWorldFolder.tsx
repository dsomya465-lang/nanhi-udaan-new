import { useEffect, useRef, useState } from 'react';
import { Music2, Play, Square, VolumeX } from 'lucide-react';
import type { AutoPlayItem, Lang } from '../../types';
import {
  DASHAVATAR,
  MANTRAS,
  PLANETS,
  RHYMES,
  SEA_ANIMALS,
  STORIES,
  WONDERS,
} from '../../data/kidsWorldData';
import { SafeImage } from '../SafeImage';
import { startBhajanMusic, stopBhajanMusic } from '../../utils/bhajanMusic';
import { speakText, stopSpeaking } from '../../utils/speech';

export type KwTab = 'dashavatar' | 'solar' | 'sea' | 'rhymes' | 'stories' | 'mantras' | 'wonders';

interface KidsWorldFolderProps {
  lang: Lang;
  tab: KwTab;
  onTabChange: (tab: KwTab) => void;
  activeId: string | null;
  onSpeakOne: (id: string, text: string, itemLang?: Lang) => void;
  onStartSequence?: (items: AutoPlayItem[], onDone?: () => void) => void;
  onStopAll?: () => void;
}

const TABS: Array<{ id: KwTab; en: string; hi: string }> = [
  { id: 'dashavatar', en: 'Dashavatar', hi: 'दशावतार' },
  { id: 'solar', en: 'Solar System', hi: 'सौर मंडल' },
  { id: 'sea', en: 'Sea World', hi: 'समुद्री दुनिया' },
  { id: 'rhymes', en: 'Rhymes', hi: 'कविताएँ' },
  { id: 'stories', en: 'Stories', hi: 'कहानियाँ' },
  { id: 'mantras', en: 'Mantras & Chalisa', hi: 'मंत्र व चालीसा' },
  { id: 'wonders', en: '7 Wonders', hi: '7 अजूबे' },
];

export function KidsWorldFolder({
  lang,
  tab,
  onTabChange,
  activeId,
  onSpeakOne,
  onStopAll,
}: KidsWorldFolderProps) {
  const isHi = lang === 'hi';
  const [musicEnabled, setMusicEnabled] = useState<boolean>(true);
  const [singingId, setSingingId] = useState<string | null>(null);
  const [singingLine, setSingingLine] = useState<string>('');
  const chantRunRef = useRef<number>(0);
  const singingRef = useRef<boolean>(false);

  const stopChant = () => {
    chantRunRef.current += 1;
    if (singingRef.current) {
      singingRef.current = false;
      stopSpeaking();
      stopBhajanMusic();
    }
    setSingingId(null);
    setSingingLine('');
  };

  useEffect(() => {
    if (tab !== 'mantras' && singingRef.current) {
      stopChant();
    }
    return () => {
      if (singingRef.current) stopChant();
    };
  }, [tab]);

  const singMantraWithMusic = (mantraId: string, title: string, chant: string) => {
    onStopAll?.();
    stopChant();
    const myRun = ++chantRunRef.current;
    singingRef.current = true;
    setSingingId(mantraId);

    if (musicEnabled) {
      startBhajanMusic(0.32);
    }

    const lines = chant
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 0 && l !== 'दोहा:' && l !== 'चौपाई:');

    const fullLines = [`${title}`, ...lines];

    const speakNext = (idx: number) => {
      if (chantRunRef.current !== myRun) return;
      if (idx >= fullLines.length) {
        stopChant();
        return;
      }
      const line = fullLines[idx];
      setSingingLine(line);
      speakText(line, 'hi', {
        rate: 0.78, // slower, lyrical devotional pacing
        pitch: 1.06,
        onEnd: () => {
          if (chantRunRef.current !== myRun) return;
          window.setTimeout(() => speakNext(idx + 1), 360);
        },
      });
    };

    speakNext(0);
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
            className={`btn-3d px-4 py-2.5 text-sm ${tab === t.id ? 'btn-violet' : 'btn-white'}`}
          >
            {isHi ? t.hi : t.en}
          </button>
        ))}
      </div>

      {/* DASHAVATAR */}
      {tab === 'dashavatar' && (
        <div className="space-y-5">
          <div className="overflow-hidden rounded-3xl border-2 border-white shadow-[0_8px_24px_-10px_rgba(91,33,182,0.22)]">
            <SafeImage
              src="/src/assets/images/dashavatar_banner_1798284953108.jpg"
              alt={isHi ? 'दशावतार' : 'Dashavatar'}
              className="aspect-[21/9] w-full object-cover"
              aspectClass="aspect-[21/9]"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DASHAVATAR.map((item) => {
              const speaking = activeId === item.id;
              const text = isHi
                ? `${item.num}. ${item.title.hi}। क्यों लिया: ${item.why.hi}। कहानी: ${item.story.hi}। सीख: ${item.moral.hi}`
                : `${item.num}. ${item.title.en}. Why taken: ${item.why.en} Story: ${item.story.en} Moral: ${item.moral.en}`;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-ap-id={item.id}
                  onClick={() => onSpeakOne(item.id, text)}
                  style={{ ['--card-lip' as string]: '#f1d3b5' }}
                  className={`card-3d card-3d-hover flex flex-col overflow-hidden p-4 text-left cursor-pointer ${
                    speaking ? 'is-speaking-active' : ''
                  }`}
                >
                  <div className="overflow-hidden rounded-2xl bg-amber-50">
                    <SafeImage
                      src={item.image}
                      alt={isHi ? item.title.hi : item.title.en}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <div className="mt-3 text-xs font-semibold text-amber-700">
                    {isHi ? `अवतार ${item.num}` : `Avatar ${item.num}`}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#2b2140]">
                    {isHi ? item.title.hi : item.title.en}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5c4f73]">
                    {isHi ? item.why.hi : item.why.en}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-emerald-700">
                    {isHi ? `सीख: ${item.moral.hi}` : `Moral: ${item.moral.en}`}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* SOLAR SYSTEM (with User's Original Uploaded Poster) */}
      {tab === 'solar' && (
        <div className="space-y-6">
          <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border-4 border-white bg-[#0f172a] shadow-[0_10px_30px_-10px_rgba(76,29,149,0.28)]">
            <SafeImage
              src="/assets/aistudio/image_e0dd395_d8e94cc0.jpg"
              alt={isHi ? 'हमारे सौर मंडल के 8 ग्रह' : 'Our Solar System 8 Planets'}
              className="w-full object-contain"
              aspectClass="aspect-[3/4]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PLANETS.map((planet) => {
              const speaking = activeId === planet.id;
              const txt = isHi ? `${planet.name.hi}। ${planet.fact.hi}` : `${planet.name.en}. ${planet.fact.en}`;
              return (
                <button
                  key={planet.id}
                  type="button"
                  data-ap-id={planet.id}
                  onClick={() => onSpeakOne(planet.id, txt)}
                  className={`card-3d card-3d-hover flex items-center gap-4 p-4 text-left cursor-pointer ${
                    speaking ? 'is-speaking-active' : ''
                  }`}
                >
                  <div
                    className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#1e1b4b]"
                    aria-hidden="true"
                  >
                    {planet.ring && (
                      <span
                        className="absolute h-3 w-14 rounded-full border-2 border-amber-200/90"
                        style={{ transform: 'rotate(-18deg)' }}
                      />
                    )}
                    <span
                      className="h-9 w-9 rounded-full"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, #fff8, ${planet.color} 60%, #0f172a 120%)`,
                      }}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-lg font-bold text-[#2b2140]">
                      {isHi ? planet.name.hi : planet.name.en}
                    </h3>
                    <p className="mt-0.5 text-sm leading-snug text-[#5c4f73]">
                      {isHi ? planet.fact.hi : planet.fact.en}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* SEA WORLD */}
      {tab === 'sea' && (
        <div className="space-y-5">
          <div className="overflow-hidden rounded-3xl border-2 border-white shadow-[0_8px_24px_-10px_rgba(14,165,233,0.28)]">
            <SafeImage
              src="/src/assets/images/ocean_world_scene_1798284953517.jpg"
              alt={isHi ? 'समुद्री दुनिया' : 'Sea World'}
              className="aspect-[21/9] w-full object-cover"
              aspectClass="aspect-[21/9]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {SEA_ANIMALS.map((sea) => {
              const speaking = activeId === sea.id;
              const txt = isHi ? `${sea.name.hi}। ${sea.fact.hi}` : `${sea.name.en}. ${sea.fact.en}`;
              return (
                <button
                  key={sea.id}
                  type="button"
                  data-ap-id={sea.id}
                  onClick={() => onSpeakOne(sea.id, txt)}
                  style={{ ['--card-lip' as string]: '#b8dcf5' }}
                  className={`card-3d card-3d-hover flex flex-col overflow-hidden p-3 text-left cursor-pointer ${
                    speaking ? 'is-speaking-active' : ''
                  }`}
                >
                  <div className="overflow-hidden rounded-2xl bg-sky-100">
                    <SafeImage
                      src={sea.image}
                      alt={isHi ? sea.name.hi : sea.name.en}
                      className="aspect-square w-full object-cover"
                      aspectClass="aspect-square"
                    />
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-bold text-[#2b2140]">
                    {isHi ? sea.name.hi : sea.name.en}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5c4f73]">
                    {isHi ? sea.fact.hi : sea.fact.en}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* RHYMES */}
      {tab === 'rhymes' && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RHYMES.map((r) => {
            const speaking = activeId === r.id;
            const rhymeIcons: Record<string, string> = {
              'rhyme-sun': '☀️',
              'rhyme-rain': '🌧️',
              'rhyme-star': '🌟',
              'rhyme-train': '🚂',
              'rhyme-mango': '🥭',
              'rhyme-hands': '🧼',
            };
            const txt = isHi
              ? `${r.title.hi}। ${r.lines.map((l) => l.hi).join(' ')}`
              : `${r.title.en}. ${r.lines.map((l) => l.en).join(' ')}`;
            return (
              <button
                key={r.id}
                type="button"
                data-ap-id={r.id}
                onClick={() => onSpeakOne(r.id, txt)}
                style={{ backgroundColor: r.color, ['--card-lip' as string]: '#e5d4ea' }}
                className={`card-3d card-3d-hover flex flex-col p-5 text-left cursor-pointer ${
                  speaking ? 'is-speaking-active' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-white/85 text-3xl shadow-sm"
                    aria-hidden="true"
                  >
                    {rhymeIcons[r.id] ?? '🎵'}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#2b2140]">
                    {isHi ? r.title.hi : r.title.en}
                  </h3>
                </div>
                <div className="mt-3 space-y-1.5 text-sm font-medium leading-relaxed text-[#463a5c]">
                  {r.lines.map((line, i) => (
                    <p key={i}>{isHi ? line.hi : line.en}</p>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* STORIES */}
      {tab === 'stories' && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {STORIES.map((st) => {
            const speaking = activeId === st.id;
            const txt = isHi
              ? `${st.title.hi}। ${st.pages.map((p) => p.hi).join(' ')} सीख: ${st.moral.hi}`
              : `${st.title.en}. ${st.pages.map((p) => p.en).join(' ')} Moral: ${st.moral.en}`;
            return (
              <button
                key={st.id}
                type="button"
                data-ap-id={st.id}
                onClick={() => onSpeakOne(st.id, txt)}
                className={`card-3d card-3d-hover flex flex-col overflow-hidden p-4 text-left cursor-pointer ${
                  speaking ? 'is-speaking-active' : ''
                }`}
              >
                <div className="overflow-hidden rounded-2xl bg-pink-50">
                  <SafeImage
                    src={st.image}
                    alt={isHi ? st.title.hi : st.title.en}
                    className="aspect-[16/10] w-full object-cover"
                    aspectClass="aspect-[16/10]"
                  />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#2b2140]">
                  {isHi ? st.title.hi : st.title.en}
                </h3>
                <div className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#534668]">
                  {st.pages.map((page, i) => (
                    <p key={i}>{isHi ? page.hi : page.en}</p>
                  ))}
                </div>
                <p className="mt-3 text-sm font-semibold text-emerald-700">
                  {isHi ? `सीख: ${st.moral.hi}` : `Moral: ${st.moral.en}`}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* MANTRAS & COMPLETE HANUMAN CHALISA WITH DEVOTIONAL MUSIC */}
      {tab === 'mantras' && (
        <div className="space-y-5">
          {/* Music Toggle + Live Singing Bar */}
          <div className="panel-3d flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <Music2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <div className="font-display text-sm sm:text-base font-bold text-[#2b2140]">
                  {isHi ? 'भक्ति संगीत (तानपूरा • बांसुरी • घंटी)' : 'Devotional Music (Tanpura • Flute • Bell)'}
                </div>
                <div className="text-xs text-[#675b7c]">
                  {singingId
                    ? isHi
                      ? 'संगीत के साथ पाठ चल रहा है...'
                      : 'Singing with gentle music...'
                    : isHi
                      ? 'किसी भी मंत्र या चालीसा पर "संगीत के साथ गाएँ" दबाएँ'
                      : 'Tap "Sing with Music" on any mantra or chalisa'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMusicEnabled((prev) => {
                    const next = !prev;
                    if (!next) stopBhajanMusic();
                    else if (singingId) startBhajanMusic(0.32);
                    return next;
                  });
                }}
                className={`btn-3d px-4 py-2 text-xs sm:text-sm ${
                  musicEnabled ? 'btn-amber' : 'btn-white'
                }`}
              >
                {musicEnabled ? (
                  <Music2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {musicEnabled
                    ? isHi ? 'संगीत चालू' : 'Music ON'
                    : isHi ? 'संगीत बंद' : 'Music OFF'}
                </span>
              </button>

              {singingId && (
                <button
                  type="button"
                  onClick={stopChant}
                  className="btn-3d btn-rose px-4 py-2 text-xs sm:text-sm"
                >
                  <Square className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
                  <span>{isHi ? 'रोकें' : 'Stop'}</span>
                </button>
              )}
            </div>
          </div>

          {singingId && singingLine && (
            <div className="rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-amber-50 via-orange-50 to-pink-50 px-5 py-3 text-center font-display text-lg font-bold text-amber-900 shadow-sm">
              {singingLine}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6">
            {MANTRAS.map((m) => {
              const speaking = activeId === m.id || singingId === m.id;
              const isLong = m.chant.length > 350;
              return (
                <div
                  key={m.id}
                  data-ap-id={m.id}
                  style={{ ['--card-lip' as string]: '#efd4b0' }}
                  className={`card-3d flex flex-col gap-4 overflow-hidden p-5 ${
                    speaking ? 'is-speaking-active' : ''
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="overflow-hidden rounded-2xl border-2 border-white bg-amber-50 sm:w-36 sm:shrink-0">
                      <SafeImage
                        src={m.image}
                        alt={isHi ? m.title.hi : m.title.en}
                        className="aspect-square w-full object-cover"
                        aspectClass="aspect-square"
                      />
                    </div>

                    <div className="flex-1 space-y-2">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#2b2140]">
                        {isHi ? m.title.hi : m.title.en}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#5c4f73]">
                        {isHi ? m.meaning.hi : m.meaning.en}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {singingId === m.id ? (
                          <button
                            type="button"
                            onClick={stopChant}
                            className="btn-3d btn-rose px-5 py-2.5 text-sm"
                          >
                            <Square className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
                            <span>{isHi ? 'पाठ रोकें' : 'Stop Singing'}</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => singMantraWithMusic(m.id, m.title.hi, m.chant)}
                            className="btn-3d btn-orange px-5 py-2.5 text-sm"
                          >
                            <Play className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
                            <span>
                              {isHi ? 'संगीत के साथ गाएँ' : 'Sing with Music'}
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`rounded-2xl border border-amber-200 bg-amber-50/70 p-4 font-display text-base sm:text-lg font-semibold leading-loose text-amber-950 whitespace-pre-line ${
                      isLong ? 'max-h-96 overflow-y-auto' : ''
                    }`}
                  >
                    {m.chant}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 7 WONDERS */}
      {tab === 'wonders' && (
        <div className="space-y-5">
          <div className="overflow-hidden rounded-3xl border-2 border-white shadow-[0_8px_24px_-10px_rgba(91,33,182,0.18)]">
            <SafeImage
              src="/src/assets/images/wonders_world_collage_1798284953348.jpg"
              alt={isHi ? 'दुनिया के 7 अजूबे' : '7 Wonders of the World'}
              className="aspect-[21/9] w-full object-cover"
              aspectClass="aspect-[21/9]"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WONDERS.map((w) => {
              const speaking = activeId === w.id;
              const txt = isHi
                ? `${w.title.hi}, ${w.country.hi}। ${w.fact.hi}`
                : `${w.title.en}, ${w.country.en}. ${w.fact.en}`;
              return (
                <button
                  key={w.id}
                  type="button"
                  data-ap-id={w.id}
                  onClick={() => onSpeakOne(w.id, txt)}
                  className={`card-3d card-3d-hover flex flex-col overflow-hidden p-4 text-left cursor-pointer ${
                    speaking ? 'is-speaking-active' : ''
                  }`}
                >
                  <div className="overflow-hidden rounded-2xl bg-pink-50">
                    <SafeImage
                      src={w.image}
                      alt={isHi ? w.title.hi : w.title.en}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <div className="mt-3 text-xs font-semibold text-purple-700">
                    {isHi ? w.country.hi : w.country.en}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#2b2140]">
                    {isHi ? w.title.hi : w.title.en}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5c4f73]">
                    {isHi ? w.fact.hi : w.fact.en}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
