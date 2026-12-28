import type { Lang } from '../../types';
import { CONTINENTS, OCEANS, WORLD_FLAGS } from '../../data/worldData';
import { SafeImage } from '../SafeImage';

export type WorldTab = 'flags' | 'continents' | 'oceans';

interface WorldFlagsFolderProps {
  lang: Lang;
  tab: WorldTab;
  onTabChange: (tab: WorldTab) => void;
  activeId: string | null;
  onSpeakOne: (id: string, text: string, itemLang?: Lang) => void;
}

export function WorldFlagsFolder({
  lang,
  tab,
  onTabChange,
  activeId,
  onSpeakOne,
}: WorldFlagsFolderProps) {
  const isHi = lang === 'hi';

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border-4 border-white bg-[#eef6ff] shadow-[0_10px_28px_-12px_rgba(37,99,235,0.28)]">
        <SafeImage
          src="/src/assets/images/world_continents_3d_banner_1798487451838.jpg"
          alt={isHi ? 'दुनिया के झंडे, महाद्वीप और महासागर' : 'World flags, continents and oceans'}
          className="aspect-[16/9] w-full object-cover"
          aspectClass="aspect-[16/9]"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'flags'} onClick={() => onTabChange('flags')} className={`btn-3d shrink-0 px-5 py-2.5 text-sm ${tab === 'flags' ? 'btn-orange' : 'btn-white'}`}>
          {isHi ? 'देशों के झंडे (16)' : 'World Flags (16)'}
        </button>
        <button type="button" role="tab" aria-selected={tab === 'continents'} onClick={() => onTabChange('continents')} className={`btn-3d shrink-0 px-5 py-2.5 text-sm ${tab === 'continents' ? 'btn-green' : 'btn-white'}`}>
          {isHi ? '7 महाद्वीप' : '7 Continents'}
        </button>
        <button type="button" role="tab" aria-selected={tab === 'oceans'} onClick={() => onTabChange('oceans')} className={`btn-3d shrink-0 px-5 py-2.5 text-sm ${tab === 'oceans' ? 'btn-violet' : 'btn-white'}`}>
          {isHi ? '5 महासागर' : '5 Oceans'}
        </button>
      </div>

      {tab === 'flags' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WORLD_FLAGS.map((f) => {
            const speaking = activeId === f.id;
            const txt = isHi ? `${f.country.hi}। राजधानी ${f.capital.hi}। ${f.fact.hi}` : `${f.country.en}. Capital: ${f.capital.en}. ${f.fact.en}`;
            return (
              <button key={f.id} type="button" data-ap-id={f.id} onClick={() => onSpeakOne(f.id, txt)} style={{ backgroundColor: f.bg, ['--card-lip' as string]: '#dfd3e6' }} className={`card-3d card-3d-hover flex items-start gap-4 p-4 text-left cursor-pointer ${speaking ? 'is-speaking-active' : ''}`}>
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-white text-5xl shadow-sm" aria-hidden="true">{f.flag}</span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-lg font-bold text-[#2b2140]">{isHi ? f.country.hi : f.country.en}</h3>
                  <p className="text-xs font-bold text-purple-700">{isHi ? `राजधानी: ${f.capital.hi} • ${f.continent.hi}` : `Capital: ${f.capital.en} • ${f.continent.en}`}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4b3e60] sm:text-sm">{isHi ? f.fact.hi : f.fact.en}</p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {tab === 'continents' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CONTINENTS.map((c) => {
            const speaking = activeId === c.id;
            const txt = isHi ? `${c.rank}. ${c.name.hi}। ${c.nickname.hi}। ${c.fact.hi}` : `${c.rank}. ${c.name.en}. ${c.nickname.en}. ${c.fact.en}`;
            return (
              <button key={c.id} type="button" data-ap-id={c.id} onClick={() => onSpeakOne(c.id, txt)} style={{ backgroundColor: c.bg, ['--card-lip' as string]: c.lip }} className={`card-3d card-3d-hover flex flex-col gap-3 p-5 text-left cursor-pointer ${speaking ? 'is-speaking-active' : ''}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-white bg-white text-4xl shadow-sm">{c.icon}</span>
                  <span className="rounded-xl bg-white/90 px-3 py-1 font-display text-xs font-bold text-purple-700 shadow-sm tabular-nums">#{c.rank}</span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#2b2140]">{isHi ? c.name.hi : c.name.en}</h3>
                  <p className="text-xs font-bold text-emerald-700">{isHi ? c.nickname.hi : c.nickname.en}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4b3e60]">{isHi ? c.fact.hi : c.fact.en}</p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {tab === 'oceans' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OCEANS.map((o) => {
            const speaking = activeId === o.id;
            const txt = isHi ? `${o.rank}. ${o.name.hi}। ${o.sizeNote.hi}। ${o.fact.hi}` : `${o.rank}. ${o.name.en}. ${o.sizeNote.en}. ${o.fact.en}`;
            return (
              <button key={o.id} type="button" data-ap-id={o.id} onClick={() => onSpeakOne(o.id, txt)} style={{ backgroundColor: o.bg, ['--card-lip' as string]: o.lip }} className={`card-3d card-3d-hover flex flex-col gap-3 p-5 text-left cursor-pointer ${speaking ? 'is-speaking-active' : ''}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-white bg-white text-4xl shadow-sm">{o.icon}</span>
                  <span className="rounded-xl bg-white/90 px-3 py-1 font-display text-xs font-bold text-sky-700 shadow-sm tabular-nums">#{o.rank}</span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#2b2140]">{isHi ? o.name.hi : o.name.en}</h3>
                  <p className="text-xs font-bold text-sky-700">{isHi ? o.sizeNote.hi : o.sizeNote.en}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4b3e60]">{isHi ? o.fact.hi : o.fact.en}</p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
