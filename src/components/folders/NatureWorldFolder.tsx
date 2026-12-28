import type { Lang } from '../../types';
import { BIRDS, FLOWERS, PLANTS_TREES, VEGETABLES, type NatureItem } from '../../data/natureData';
import { SafeImage } from '../SafeImage';

export type NatureTab = 'trees' | 'flowers' | 'vegetables' | 'birds';

interface NatureWorldFolderProps {
  lang: Lang;
  tab: NatureTab;
  onTabChange: (tab: NatureTab) => void;
  activeId: string | null;
  onSpeakOne: (id: string, text: string, itemLang?: Lang) => void;
}

export function NatureWorldFolder({
  lang,
  tab,
  onTabChange,
  activeId,
  onSpeakOne,
}: NatureWorldFolderProps) {
  const isHi = lang === 'hi';
  const list: NatureItem[] =
    tab === 'trees' ? PLANTS_TREES : tab === 'flowers' ? FLOWERS : tab === 'vegetables' ? VEGETABLES : BIRDS;

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border-4 border-white bg-[#ecfdf5] shadow-[0_10px_28px_-12px_rgba(5,150,105,0.28)]">
        <SafeImage
          src="/src/assets/images/nature_world_3d_banner_1798487451161.jpg"
          alt={isHi ? 'पौधे, फूल, सब्ज़ियाँ और पक्षी' : 'Plants, trees, flowers, vegetables and birds'}
          className="aspect-[16/9] w-full object-cover"
          aspectClass="aspect-[16/9]"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'trees'} onClick={() => onTabChange('trees')} className={`btn-3d shrink-0 px-5 py-2.5 text-sm ${tab === 'trees' ? 'btn-green' : 'btn-white'}`}>
          {isHi ? 'पौधे व पेड़' : 'Plants & Trees'}
        </button>
        <button type="button" role="tab" aria-selected={tab === 'flowers'} onClick={() => onTabChange('flowers')} className={`btn-3d shrink-0 px-5 py-2.5 text-sm ${tab === 'flowers' ? 'btn-pink' : 'btn-white'}`}>
          {isHi ? 'सभी फूल' : 'All Flowers'}
        </button>
        <button type="button" role="tab" aria-selected={tab === 'vegetables'} onClick={() => onTabChange('vegetables')} className={`btn-3d shrink-0 px-5 py-2.5 text-sm ${tab === 'vegetables' ? 'btn-orange' : 'btn-white'}`}>
          {isHi ? 'सब्ज़ियाँ' : 'Vegetables'}
        </button>
        <button type="button" role="tab" aria-selected={tab === 'birds'} onClick={() => onTabChange('birds')} className={`btn-3d shrink-0 px-5 py-2.5 text-sm ${tab === 'birds' ? 'btn-violet' : 'btn-white'}`}>
          {isHi ? 'सभी पक्षी' : 'All Birds'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((item) => {
          const speaking = activeId === item.id;
          const txt = isHi ? `${item.name.hi}। अंग्रेज़ी में ${item.name.en}। ${item.fact.hi}` : `${item.name.en}. In Hindi ${item.name.hi}. ${item.fact.en}`;
          return (
            <button key={item.id} type="button" data-ap-id={item.id} onClick={() => onSpeakOne(item.id, txt)} style={{ backgroundColor: item.bg, ['--card-lip' as string]: '#d7e6dc' }} className={`card-3d card-3d-hover flex flex-col gap-3 overflow-hidden p-4 text-left cursor-pointer ${speaking ? 'is-speaking-active' : ''}`}>
              {item.image && (
                <div className="overflow-hidden rounded-2xl border-2 border-white bg-white">
                  <SafeImage src={item.image} alt={isHi ? item.name.hi : item.name.en} className="aspect-[16/10] w-full object-cover" aspectClass="aspect-[16/10]" />
                </div>
              )}
              <div className="flex items-start gap-3.5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-white text-4xl shadow-sm" aria-hidden="true">{item.icon}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h3 className="font-display text-lg font-bold text-[#2b2140]">{isHi ? item.name.hi : item.name.en}</h3>
                    <span className="text-xs font-bold text-emerald-700">{isHi ? item.name.en : item.name.hi}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#4b3e60] sm:text-sm">{isHi ? item.fact.hi : item.fact.en}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
