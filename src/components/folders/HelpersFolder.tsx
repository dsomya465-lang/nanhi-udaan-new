import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { Lang } from '../../types';
import { HELPERS_LIST } from '../../data/helpersData';
import { SafeImage } from '../SafeImage';

interface HelpersFolderProps {
  lang: Lang;
  activeId: string | null;
  onSpeakOne: (id: string, text: string, itemLang?: Lang) => void;
}

export function HelpersFolder({ lang, activeId, onSpeakOne }: HelpersFolderProps) {
  const isHi = lang === 'hi';
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HELPERS_LIST;
    return HELPERS_LIST.filter(
      (h) =>
        h.role.en.toLowerCase().includes(q) ||
        h.role.hi.includes(q) ||
        h.sentence.en.toLowerCase().includes(q) ||
        h.sentence.hi.includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-6">
      {/* Group 3D Cartoon Hero */}
      <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border-4 border-white bg-[#fff9f0] shadow-[0_10px_28px_-12px_rgba(79,70,229,0.28)]">
        <SafeImage
          src="/src/assets/images/helpers_banner_3d_1798483065786.jpg"
          alt={isHi ? 'हमारे सहायक' : 'Friendly Community Helpers'}
          className="aspect-[16/9] w-full object-cover"
          aspectClass="aspect-[16/9]"
        />
      </div>

      {/* Search Bar */}
      <div className="panel-3d p-3.5">
        <div className="relative">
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
                ? 'खोजें: कार, घोड़ा, बाल, डॉक्टर, टीचर...'
                : 'Search: car, horse, hair, doctor, teacher...'
            }
            className="w-full rounded-2xl border-2 border-indigo-200 bg-white py-2.5 pl-10 pr-4 text-sm font-medium text-[#2b2140] outline-none focus:border-indigo-400"
          />
        </div>
      </div>

      {/* Helpers Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((h) => {
          const speaking = activeId === h.id;
          const txt = isHi
            ? `${h.sentence.hi}। ${h.work.hi}`
            : `${h.sentence.en} ${h.work.en}`;
          return (
            <button
              key={h.id}
              type="button"
              data-ap-id={h.id}
              onClick={() => onSpeakOne(h.id, txt)}
              style={{ backgroundColor: h.bg, ['--card-lip' as string]: '#dfd3e5' }}
              className={`card-3d card-3d-hover flex flex-col overflow-hidden p-4 text-left cursor-pointer ${
                speaking ? 'is-speaking-active' : ''
              }`}
            >
              {h.image ? (
                <div className="overflow-hidden rounded-2xl border-2 border-white bg-white">
                  <SafeImage
                    src={h.image}
                    alt={isHi ? h.role.hi : h.role.en}
                    className="aspect-square w-full object-cover"
                    aspectClass="aspect-square"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl border-2 border-white bg-white/85 text-7xl shadow-inner">
                  {h.icon}
                </div>
              )}

              <div className="mt-3 flex items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#2b2140]">
                  {isHi ? h.role.hi : h.role.en}
                </h3>
                <span className="shrink-0 text-xs font-bold text-indigo-700">
                  {isHi ? h.role.en : h.role.hi}
                </span>
              </div>

              <p className="mt-1.5 text-sm font-semibold leading-snug text-[#2b2140]">
                {isHi ? h.sentence.hi : h.sentence.en}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5c4f73]">
                {isHi ? h.work.hi : h.work.en}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
