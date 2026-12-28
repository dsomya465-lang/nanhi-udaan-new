import type { Lang } from '../../types';
import {
  HYGIENE_RULES,
  SAFETY_RULES,
  TRAFFIC_RULES,
  TRANSPORT_LIST,
  type RuleCard,
} from '../../data/safetyTransportData';
import { SafeImage } from '../SafeImage';

export type SafetyTransportTab = 'hygiene' | 'traffic' | 'safety' | 'transport';

interface SafetyTransportFolderProps {
  lang: Lang;
  tab: SafetyTransportTab;
  onTabChange: (tab: SafetyTransportTab) => void;
  activeId: string | null;
  onSpeakOne: (id: string, text: string, itemLang?: Lang) => void;
}

export function SafetyTransportFolder({
  lang,
  tab,
  onTabChange,
  activeId,
  onSpeakOne,
}: SafetyTransportFolderProps) {
  const isHi = lang === 'hi';

  const renderRules = (rules: RuleCard[]) => (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {rules.map((r) => {
        const speaking = activeId === r.id;
        const txt = isHi ? `${r.title.hi}। ${r.desc.hi}` : `${r.title.en}. ${r.desc.en}`;
        return (
          <button key={r.id} type="button" data-ap-id={r.id} onClick={() => onSpeakOne(r.id, txt)} style={{ backgroundColor: r.bg, ['--card-lip' as string]: r.lip }} className={`card-3d card-3d-hover flex items-start gap-4 p-4 text-left cursor-pointer ${speaking ? 'is-speaking-active' : ''}`}>
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-white text-4xl shadow-sm" aria-hidden="true">{r.icon}</span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg font-bold text-[#2b2140]">{isHi ? r.title.hi : r.title.en}</h3>
                {r.badge && <span className="rounded-lg bg-white/95 px-2 py-0.5 font-display text-xs font-bold text-rose-700 shadow-sm">{isHi ? r.badge.hi : r.badge.en}</span>}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#4b3e60] sm:text-sm">{isHi ? r.desc.hi : r.desc.en}</p>
            </div>
          </button>
        );
      })}
    </div>
  );

  const renderTransportGroup = (title: string, accent: string, items: typeof TRANSPORT_LIST) => (
    <div className="space-y-3">
      <h3 className="px-1 font-display text-xl font-bold" style={{ color: accent }}>{title}</h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((v) => {
          const speaking = activeId === v.id;
          const txt = isHi ? `${v.name.hi}। अंग्रेज़ी में ${v.name.en}। ${v.desc.hi}` : `${v.name.en}. In Hindi ${v.name.hi}. ${v.desc.en}`;
          return (
            <button key={v.id} type="button" data-ap-id={v.id} onClick={() => onSpeakOne(v.id, txt)} style={{ backgroundColor: v.bg, ['--card-lip' as string]: v.lip }} className={`card-3d card-3d-hover flex items-start gap-4 p-4 text-left cursor-pointer ${speaking ? 'is-speaking-active' : ''}`}>
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-white text-4xl shadow-sm" aria-hidden="true">{v.icon}</span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h4 className="font-display text-lg font-bold text-[#2b2140]">{isHi ? v.name.hi : v.name.en}</h4>
                  <span className="text-xs font-bold text-sky-700">{isHi ? v.name.en : v.name.hi}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#4b3e60] sm:text-sm">{isHi ? v.desc.hi : v.desc.en}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border-4 border-white bg-[#ecfeff] shadow-[0_10px_28px_-12px_rgba(13,148,136,0.28)]">
        <SafeImage
          src={
            tab === 'transport'
              ? '/src/assets/images/sea_transport_3d_banner_1798487452522.jpg'
              : '/src/assets/images/safety_traffic_3d_banner_1798487452611.jpg'
          }
          alt={tab === 'transport' ? (isHi ? 'समुद्री और हवाई यातायात' : 'Sea, land and air transport') : isHi ? 'ट्रैफ़िक और सुरक्षा नियम' : 'Traffic and safety rules'}
          className="aspect-[16/9] w-full object-cover"
          aspectClass="aspect-[16/9]"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'hygiene'} onClick={() => onTabChange('hygiene')} className={`btn-3d shrink-0 px-5 py-2.5 text-sm ${tab === 'hygiene' ? 'btn-green' : 'btn-white'}`}>{isHi ? 'स्वच्छता (Hygiene)' : 'Hygiene'}</button>
        <button type="button" role="tab" aria-selected={tab === 'traffic'} onClick={() => onTabChange('traffic')} className={`btn-3d shrink-0 px-5 py-2.5 text-sm ${tab === 'traffic' ? 'btn-orange' : 'btn-white'}`}>{isHi ? 'ट्रैफ़िक नियम' : 'Traffic Rules'}</button>
        <button type="button" role="tab" aria-selected={tab === 'safety'} onClick={() => onTabChange('safety')} className={`btn-3d shrink-0 px-5 py-2.5 text-sm ${tab === 'safety' ? 'btn-rose' : 'btn-white'}`}>{isHi ? 'सुरक्षा नियम' : 'Safety Rules'}</button>
        <button type="button" role="tab" aria-selected={tab === 'transport'} onClick={() => onTabChange('transport')} className={`btn-3d shrink-0 px-5 py-2.5 text-sm ${tab === 'transport' ? 'btn-violet' : 'btn-white'}`}>{isHi ? 'समुद्री व सभी यातायात' : 'Sea, Land & Air Transport'}</button>
      </div>

      {tab === 'hygiene' && renderRules(HYGIENE_RULES)}
      {tab === 'traffic' && renderRules(TRAFFIC_RULES)}
      {tab === 'safety' && renderRules(SAFETY_RULES)}
      {tab === 'transport' && (
        <div className="space-y-8">
          {renderTransportGroup(isHi ? 'समुद्री यातायात (पानी में चलने वाले)' : 'Sea Transport (Water Vehicles)', '#0284c7', TRANSPORT_LIST.filter((v) => v.mode === 'sea'))}
          {renderTransportGroup(isHi ? 'स्थल यातायात (ज़मीन व पटरी पर चलने वाले)' : 'Land Transport (Road & Rail)', '#ea580c', TRANSPORT_LIST.filter((v) => v.mode === 'land'))}
          {renderTransportGroup(isHi ? 'वायु यातायात (आसमान में उड़ने वाले)' : 'Air Transport (Sky Vehicles)', '#7c3aed', TRANSPORT_LIST.filter((v) => v.mode === 'air'))}
        </div>
      )}
    </div>
  );
}
