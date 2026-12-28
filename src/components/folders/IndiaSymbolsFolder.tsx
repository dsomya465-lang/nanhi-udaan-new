import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, MapPin, Search } from 'lucide-react';
import type { Lang } from '../../types';
import {
  INDIA_STATES,
  NATIONAL_SYMBOLS,
  type IndiaStateInfo,
} from '../../data/indiaData';
import { SafeImage } from '../SafeImage';

export type IndiaTab = 'map' | 'states' | 'symbols';

interface IndiaSymbolsFolderProps {
  lang: Lang;
  tab: IndiaTab;
  onTabChange: (tab: IndiaTab) => void;
  activeId: string | null;
  onSpeakOne: (id: string, text: string, itemLang?: Lang) => void;
}

const TABS: Array<{ id: IndiaTab; en: string; hi: string }> = [
  { id: 'map', en: 'India Map', hi: 'भारत का नक्शा' },
  { id: 'states', en: 'States & Districts (28+8)', hi: '28 राज्य, 8 UT व जिले' },
  { id: 'symbols', en: 'National Symbols', hi: 'राष्ट्रीय प्रतीक' },
];

export function IndiaSymbolsFolder({
  lang,
  tab,
  onTabChange,
  activeId,
  onSpeakOne,
}: IndiaSymbolsFolderProps) {
  const isHi = lang === 'hi';
  const [selectedState, setSelectedState] = useState<IndiaStateInfo>(
    INDIA_STATES.find((s) => s.code === 'UP') || INDIA_STATES[0]
  );
  const [filterKind, setFilterKind] = useState<'all' | 'state' | 'ut'>('all');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('up');

  const totalDistricts = useMemo(
    () => INDIA_STATES.reduce((acc, s) => acc + s.districts.length, 0),
    []
  );

  const filteredStates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INDIA_STATES.filter((st) => {
      if (filterKind !== 'all' && st.kind !== filterKind) return false;
      if (!q) return true;
      return (
        st.name.en.toLowerCase().includes(q) ||
        st.name.hi.includes(q) ||
        st.capital.en.toLowerCase().includes(q) ||
        st.capital.hi.includes(q) ||
        st.districts.some((d) => d.toLowerCase().includes(q))
      );
    });
  }, [filterKind, query]);

  const handleSelectPin = (st: IndiaStateInfo) => {
    setSelectedState(st);
    const speakStr = isHi
      ? `${st.name.hi}। राजधानी: ${st.capital.hi}। कुल ${st.districts.length} जिले। ${st.specialty.hi}`
      : `${st.name.en}. Capital: ${st.capital.en}. ${st.districts.length} districts. ${st.specialty.en}`;
    onSpeakOne(`st-${st.id}`, speakStr);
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
              tab === t.id ? 'btn-amber' : 'btn-white'
            }`}
          >
            {isHi ? t.hi : t.en}
          </button>
        ))}
      </div>

      {/* TAB 1: INTERACTIVE 3D INDIA MAP */}
      {tab === 'map' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <div className="panel-3d p-4 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#675b7c]">
              <span>
                {isHi
                  ? 'किसी भी राज्य के पिन पर टैप करें और सुनें'
                  : 'Tap any state pin to hear its capital & districts'}
              </span>
              <span className="rounded-xl bg-amber-100 px-3 py-1 text-amber-800">
                {isHi ? `28 राज्य • 8 UT • ${totalDistricts}+ जिले` : `28 States • 8 UTs • ${totalDistricts}+ Districts`}
              </span>
            </div>

            <div className="relative mx-auto aspect-square w-full max-w-lg overflow-hidden rounded-3xl border-4 border-white bg-[#fff9f0] shadow-[0_10px_28px_-12px_rgba(217,119,6,0.35)]">
              <SafeImage
                src="/src/assets/images/india_map_3d_banner_1798483061108.jpg"
                alt={isHi ? 'भारत का 3D रंगीन नक्शा' : 'Colorful 3D illustrated map of India'}
                className="h-full w-full object-cover"
                aspectClass="aspect-square"
              />
              {/* Interactive clickable pins overlaid neatly */}
              {INDIA_STATES.map((st) => {
                const isSelected = selectedState.id === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => handleSelectPin(st)}
                    style={{ left: `${st.pinX}%`, top: `${st.pinY}%` }}
                    title={`${isHi ? st.name.hi : st.name.en} — ${isHi ? st.capital.hi : st.capital.en}`}
                    aria-label={isHi ? st.name.hi : st.name.en}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border-2 font-display text-[9px] sm:text-[10px] font-bold shadow-md transition-all cursor-pointer ${
                      isSelected
                        ? 'z-20 scale-125 border-white bg-gradient-to-b from-orange-500 to-rose-500 text-white ring-4 ring-orange-300'
                        : st.kind === 'ut'
                          ? 'z-10 border-white bg-purple-600/90 text-white hover:scale-115'
                          : 'z-10 border-white bg-emerald-600/90 text-white hover:scale-115'
                    }`}
                  >
                    {st.code}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap justify-center gap-4 text-xs font-bold text-[#5c4f73]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-emerald-600" /> {isHi ? 'राज्य (28)' : 'States (28)'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-purple-600" /> {isHi ? 'केंद्र शासित प्रदेश (8)' : 'Union Territories (8)'}
              </span>
            </div>
          </div>

          {/* Selected State Details Card */}
          <div className="space-y-4 lg:col-span-5">
            <div
              data-ap-id={`st-${selectedState.id}`}
              className={`panel-3d p-5 sm:p-6 ${
                activeId === `st-${selectedState.id}` ? 'is-speaking-active' : ''
              }`}
              style={{ backgroundColor: selectedState.color }}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block rounded-lg bg-white/80 px-2.5 py-0.5 text-xs font-bold text-purple-700">
                    {selectedState.kind === 'state'
                      ? isHi ? 'राज्य' : 'State'
                      : isHi ? 'केंद्र शासित प्रदेश' : 'Union Territory'}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#2b2140]">
                    {isHi ? selectedState.name.hi : selectedState.name.en}
                  </h3>
                  <p className="text-sm font-semibold text-[#463a5c]">
                    {isHi ? selectedState.name.en : selectedState.name.hi}
                  </p>
                </div>
                <MapPin className="h-7 w-7 shrink-0 text-rose-600" aria-hidden="true" />
              </div>

              <div className="mt-4 space-y-2 rounded-2xl bg-white/85 p-3.5 text-sm">
                <div>
                  <span className="font-bold text-purple-700">
                    {isHi ? 'राजधानी: ' : 'Capital: '}
                  </span>
                  <span className="font-semibold text-[#2b2140]">
                    {isHi ? selectedState.capital.hi : selectedState.capital.en}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-emerald-700">
                    {isHi ? 'खास बात: ' : 'Famous for: '}
                  </span>
                  <span className="text-[#463a5c]">
                    {isHi ? selectedState.specialty.hi : selectedState.specialty.en}
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <div className="mb-2 text-xs font-bold text-[#2b2140]">
                  {isHi
                    ? `सभी जिले (${selectedState.districts.length}):`
                    : `All Districts (${selectedState.districts.length}):`}
                </div>
                <div className="flex max-h-64 flex-wrap gap-1.5 overflow-y-auto pr-1">
                  {selectedState.districts.map((dist) => (
                    <button
                      key={dist}
                      type="button"
                      onClick={() =>
                        onSpeakOne(
                          `dist-${selectedState.id}-${dist}`,
                          isHi
                            ? `${dist}, ${selectedState.name.hi}`
                            : `${dist}, ${selectedState.name.en}`
                        )
                      }
                      className="rounded-xl border border-white bg-white/85 px-2.5 py-1 text-xs font-semibold text-[#2b2140] shadow-sm hover:bg-white cursor-pointer"
                    >
                      {dist}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ALL 28 STATES + 8 UTs & SEARCHABLE DISTRICTS */}
      {tab === 'states' && (
        <div className="space-y-5">
          <div className="panel-3d flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#675b7c]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isHi
                    ? 'कोई भी राज्य, राजधानी या जिला खोजें...'
                    : 'Search any state, capital, or district...'
                }
                className="w-full rounded-2xl border-2 border-amber-200 bg-white py-2.5 pl-10 pr-4 text-sm font-medium text-[#2b2140] outline-none focus:border-amber-400"
              />
            </div>

            <div className="flex gap-2 shrink-0">
              {(
                [
                  { id: 'all', en: 'All (36)', hi: 'सभी (36)' },
                  { id: 'state', en: 'States (28)', hi: 'राज्य (28)' },
                  { id: 'ut', en: 'UTs (8)', hi: 'UT (8)' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilterKind(f.id)}
                  className={`btn-3d px-3 py-2 text-xs ${
                    filterKind === f.id ? 'btn-amber' : 'btn-white'
                  }`}
                >
                  {isHi ? f.hi : f.en}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredStates.map((st) => {
              const id = `st-${st.id}`;
              const isOpen = expandedId === st.id || query.trim().length > 1;
              const speaking = activeId === id;
              return (
                <div
                  key={st.id}
                  data-ap-id={id}
                  style={{ backgroundColor: st.color, ['--card-lip' as string]: '#e5d4c5' }}
                  className={`card-3d p-4 ${speaking ? 'is-speaking-active' : ''}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        onSpeakOne(
                          id,
                          isHi
                            ? `${st.name.hi}। राजधानी ${st.capital.hi}। ${st.districts.length} जिले। ${st.specialty.hi}`
                            : `${st.name.en}. Capital ${st.capital.en}. ${st.districts.length} districts. ${st.specialty.en}`
                        )
                      }
                      className="flex-1 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white font-display text-xs font-bold text-[#2b2140] shadow-sm">
                          {st.code}
                        </span>
                        <h3 className="font-display text-lg font-bold text-[#2b2140]">
                          {isHi ? st.name.hi : st.name.en}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-xs font-bold text-purple-800">
                        {isHi ? `राजधानी: ${st.capital.hi}` : `Capital: ${st.capital.en}`} •{' '}
                        {st.districts.length} {isHi ? 'जिले' : 'Districts'}
                      </p>
                      <p className="mt-1 text-xs text-[#463a5c]">
                        {isHi ? st.specialty.hi : st.specialty.en}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setExpandedId(expandedId === st.id ? null : st.id)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/90 text-[#2b2140] shadow-sm hover:bg-white cursor-pointer"
                      aria-label={isOpen ? 'Hide districts' : 'Show districts'}
                    >
                      {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/60 pt-3">
                      {st.districts.map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() =>
                            onSpeakOne(
                              `sd-${st.id}-${d}`,
                              isHi ? `${d}, ${st.name.hi}` : `${d}, ${st.name.en}`
                            )
                          }
                          className="rounded-lg bg-white/85 px-2 py-1 text-[11px] font-semibold text-[#2b2140] hover:bg-white cursor-pointer"
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: NATIONAL SYMBOLS (with 3D Cartoon Images) */}
      {tab === 'symbols' && (
        <div className="space-y-6">
          <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border-4 border-white bg-[#fff9f0] shadow-[0_10px_28px_-12px_rgba(234,88,12,0.28)]">
            <SafeImage
              src="/src/assets/images/national_symbols_3d_1798483063010.jpg"
              alt={isHi ? 'भारत के राष्ट्रीय प्रतीक' : 'National Symbols of India'}
              className="aspect-[16/10] w-full object-cover"
              aspectClass="aspect-[16/10]"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {NATIONAL_SYMBOLS.map((sym) => {
              const speaking = activeId === sym.id;
              const txt = isHi
                ? `${sym.category.hi}: ${sym.name.hi}। ${sym.fact.hi}`
                : `${sym.category.en}: ${sym.name.en}. ${sym.fact.en}`;
              return (
                <button
                  key={sym.id}
                  type="button"
                  data-ap-id={sym.id}
                  onClick={() => onSpeakOne(sym.id, txt)}
                  style={{ backgroundColor: sym.bg, ['--card-lip' as string]: '#e5d4c5' }}
                  className={`card-3d card-3d-hover flex flex-col overflow-hidden p-4 text-left cursor-pointer ${
                    speaking ? 'is-speaking-active' : ''
                  }`}
                >
                  {sym.image ? (
                    <div className="overflow-hidden rounded-2xl border-2 border-white bg-white">
                      <SafeImage
                        src={sym.image}
                        alt={isHi ? sym.name.hi : sym.name.en}
                        className="aspect-square w-full object-cover"
                        aspectClass="aspect-square"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl border-2 border-white bg-white/80 text-7xl shadow-inner">
                      {sym.icon}
                    </div>
                  )}

                  <div className="mt-3 text-xs font-bold text-orange-700">
                    {isHi ? sym.category.hi : sym.category.en}
                  </div>
                  <h3 className="mt-0.5 font-display text-xl font-bold text-[#2b2140]">
                    {isHi ? sym.name.hi : sym.name.en}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#534668]">
                    {isHi ? sym.fact.hi : sym.fact.en}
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
