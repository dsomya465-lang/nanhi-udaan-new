import type { Lang } from '../../types';
import {
  DAY_NIGHT,
  DAYS_MONTHS_DIRECTIONS,
  ELEMENTS_FIVE,
  SEASONS,
  TASTES_SIX,
  type SimpleFactCard,
} from '../../data/scienceWeatherData';
import { SafeImage } from '../SafeImage';

export type ScienceTab = 'day-night' | 'seasons' | 'elements' | 'tastes' | 'calendar';

interface ScienceWeatherFolderProps {
  lang: Lang;
  tab: ScienceTab;
  onTabChange: (tab: ScienceTab) => void;
  activeId: string | null;
  onSpeakOne: (id: string, text: string, itemLang?: Lang) => void;
}

export function ScienceWeatherFolder({
  lang,
  tab,
  onTabChange,
  activeId,
  onSpeakOne,
}: ScienceWeatherFolderProps) {
  const isHi = lang === 'hi';

  const renderCardGrid = (items: SimpleFactCard[]) => (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const speaking = activeId === item.id;
        const txt = isHi
          ? `${item.title.hi}। ${item.subtitle ? item.subtitle.hi + '। ' : ''}${item.desc.hi}`
          : `${item.title.en}. ${item.subtitle ? item.subtitle.en + '. ' : ''}${item.desc.en}`;
        return (
          <button key={item.id} type="button" data-ap-id={item.id} onClick={() => onSpeakOne(item.id, txt)} style={{ backgroundColor: item.bg, ['--card-lip' as string]: item.lip }} className={`card-3d card-3d-hover flex items-start gap-4 p-4 text-left cursor-pointer ${speaking ? 'is-speaking-active' : ''}`}>
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-white text-4xl shadow-sm" aria-hidden="true">{item.icon}</span>
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-lg font-bold text-[#2b2140]">{isHi ? item.title.hi : item.title.en}</h3>
              {item.subtitle && <p className="text-xs font-bold text-purple-700">{isHi ? item.subtitle.hi : item.subtitle.en}</p>}
              <p className="mt-1 text-xs leading-relaxed text-[#4b3e60] sm:text-sm">{isHi ? item.desc.hi : item.desc.en}</p>
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border-4 border-white bg-[#fff7ed] shadow-[0_10px_28px_-12px_rgba(234,88,12,0.28)]">
        <SafeImage
          src="/src/assets/images/seasons_weather_3d_banner_1798487450597.jpg"
          alt={isHi ? 'दिन, रात, मौसम और ऋतुएँ' : 'Day, night, seasons and weather'}
          className="aspect-[16/9] w-full object-cover"
          aspectClass="aspect-[16/9]"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'day-night'} onClick={() => onTabChange('day-night')} className={`btn-3d shrink-0 px-4 py-2.5 text-sm ${tab === 'day-night' ? 'btn-amber' : 'btn-white'}`}>{isHi ? 'दिन व रात' : 'Day & Night'}</button>
        <button type="button" role="tab" aria-selected={tab === 'seasons'} onClick={() => onTabChange('seasons')} className={`btn-3d shrink-0 px-4 py-2.5 text-sm ${tab === 'seasons' ? 'btn-pink' : 'btn-white'}`}>{isHi ? 'मौसम व ऋतुएँ' : 'Seasons'}</button>
        <button type="button" role="tab" aria-selected={tab === 'elements'} onClick={() => onTabChange('elements')} className={`btn-3d shrink-0 px-4 py-2.5 text-sm ${tab === 'elements' ? 'btn-orange' : 'btn-white'}`}>{isHi ? 'आग, पानी व 5 तत्व' : 'Fire, Water & 5 Elements'}</button>
        <button type="button" role="tab" aria-selected={tab === 'tastes'} onClick={() => onTabChange('tastes')} className={`btn-3d shrink-0 px-4 py-2.5 text-sm ${tab === 'tastes' ? 'btn-green' : 'btn-white'}`}>{isHi ? '6 स्वाद (मीठा-खट्टा)' : '6 Tastes'}</button>
        <button type="button" role="tab" aria-selected={tab === 'calendar'} onClick={() => onTabChange('calendar')} className={`btn-3d shrink-0 px-4 py-2.5 text-sm ${tab === 'calendar' ? 'btn-violet' : 'btn-white'}`}>{isHi ? 'दिन, महीने, रंग व दिशा' : 'Days, Months & Colours'}</button>
      </div>

      {tab === 'day-night' && renderCardGrid(DAY_NIGHT)}
      {tab === 'seasons' && renderCardGrid(SEASONS)}
      {tab === 'elements' && renderCardGrid(ELEMENTS_FIVE)}
      {tab === 'tastes' && renderCardGrid(TASTES_SIX)}

      {tab === 'calendar' && (
        <div className="space-y-6">
          <div className="panel-3d p-5">
            <h3 className="font-display text-xl font-bold text-[#2b2140]">{isHi ? 'सप्ताह के 7 दिन' : '7 Days of the Week'}</h3>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {DAYS_MONTHS_DIRECTIONS.days.map((d, idx) => {
                const id = `day-${idx}`;
                const txt = isHi ? `${d.hi}। अंग्रेज़ी में ${d.en}` : `${d.en}. In Hindi ${d.hi}`;
                return (
                  <button key={id} type="button" data-ap-id={id} onClick={() => onSpeakOne(id, txt)} className={`card-3d card-3d-hover flex flex-col items-center p-3 text-center cursor-pointer ${activeId === id ? 'is-speaking-active' : ''}`}>
                    <span className="text-3xl">{d.icon}</span>
                    <span className="mt-1.5 font-display text-sm font-bold text-[#2b2140]">{isHi ? d.hi : d.en}</span>
                    <span className="text-xs font-medium text-purple-700">{isHi ? d.en : d.hi}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="panel-3d p-5">
            <h3 className="font-display text-xl font-bold text-[#2b2140]">{isHi ? 'साल के 12 महीने' : '12 Months of the Year'}</h3>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {DAYS_MONTHS_DIRECTIONS.months.map((m) => {
                const id = `mon-${m.num}`;
                const txt = isHi ? `${m.num}. ${m.hi}। ${m.season.hi}` : `${m.num}. ${m.en}. ${m.season.en}`;
                return (
                  <button key={id} type="button" data-ap-id={id} onClick={() => onSpeakOne(id, txt)} className={`card-3d card-3d-hover flex flex-col items-center bg-[#f5f3ff] p-3 text-center cursor-pointer ${activeId === id ? 'is-speaking-active' : ''}`}>
                    <span className="font-display text-xs font-bold text-purple-700 tabular-nums">#{m.num}</span>
                    <span className="font-display text-base font-bold text-[#2b2140]">{isHi ? m.hi : m.en}</span>
                    <span className="text-xs text-[#5c4f73]">{isHi ? m.season.hi : m.season.en}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="mb-3 px-1 font-display text-xl font-bold text-[#2b2140]">{isHi ? '4 दिशाएँ' : '4 Directions'}</h3>
            {renderCardGrid(DAYS_MONTHS_DIRECTIONS.directions)}
          </div>

          <div className="panel-3d p-5">
            <h3 className="font-display text-xl font-bold text-[#2b2140]">{isHi ? 'रंगों की पहचान' : 'Colours'}</h3>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {DAYS_MONTHS_DIRECTIONS.colors.map((col) => {
                const txt = isHi ? `${col.name.hi}, जैसे ${col.example.hi}` : `${col.name.en}, like ${col.example.en}`;
                return (
                  <button key={col.id} type="button" data-ap-id={col.id} onClick={() => onSpeakOne(col.id, txt)} className={`card-3d card-3d-hover flex items-center gap-3 p-3 text-left cursor-pointer ${activeId === col.id ? 'is-speaking-active' : ''}`}>
                    <span className="h-12 w-12 shrink-0 rounded-2xl border-2 border-slate-200 shadow-inner" style={{ backgroundColor: col.hex }} aria-hidden="true" />
                    <div>
                      <div className="font-display text-base font-bold text-[#2b2140]">{isHi ? col.name.hi : col.name.en}</div>
                      <div className="text-xs font-medium text-[#5c4f73]">{isHi ? `जैसे: ${col.example.hi}` : `Like: ${col.example.en}`}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
