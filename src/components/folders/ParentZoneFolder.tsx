import { useMemo, useState } from 'react';
import type { Lang } from '../../types';
import {
  PARENT_CATEGORIES,
  PARENT_TIPS,
  type ParentCategoryId,
} from '../../data/parentData';

interface ParentZoneFolderProps {
  lang: Lang;
  category?: ParentCategoryId;
  onCategoryChange?: (cat: ParentCategoryId) => void;
  activeId: string | null;
  onSpeakOne: (id: string, text: string, itemLang?: Lang) => void;
}

export function ParentZoneFolder({
  lang,
  category: controlledCat,
  onCategoryChange,
  activeId,
  onSpeakOne,
}: ParentZoneFolderProps) {
  const [localCat, setLocalCat] = useState<ParentCategoryId>('all');
  const category = controlledCat ?? localCat;
  const setCategory = onCategoryChange ?? setLocalCat;
  const isHi = lang === 'hi';

  const visibleTips = useMemo(
    () => (category === 'all' ? PARENT_TIPS : PARENT_TIPS.filter((t) => t.cat === category)),
    [category]
  );

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist">
        {PARENT_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={category === cat.id}
            onClick={() => setCategory(cat.id)}
            className={`btn-3d px-4 py-2.5 text-sm ${category === cat.id ? 'btn-amber' : 'btn-white'}`}
          >
            {isHi ? cat.label.hi : cat.label.en}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleTips.map((tip) => {
          const speaking = activeId === tip.id;
          const catMeta = PARENT_CATEGORIES.find((c) => c.id === tip.cat);
          const tipIcons: Record<string, { icon: string; bg: string }> = {
            'p-1': { icon: '🙏', bg: '#fef3c7' },
            'p-2': { icon: '🪥', bg: '#e0f2fe' },
            'p-3': { icon: '🧸', bg: '#fce7f3' },
            'p-4': { icon: '🥣', bg: '#dcfce7' },
            'p-5': { icon: '📖', bg: '#ede9fe' },
            'p-6': { icon: '🌿', bg: '#d1fae5' },
            'p-7': { icon: '🤝', bg: '#ffedd5' },
            'p-8': { icon: '🌙', bg: '#f3e8ff' },
            'p-9': { icon: '👶', bg: '#ffe4e6' },
            'p-10': { icon: '🎨', bg: '#fef9c3' },
            'p-11': { icon: '🚀', bg: '#dbeafe' },
            'p-12': { icon: '🌐', bg: '#cffafe' },
            'p-13': { icon: '📸', bg: '#fae8ff' },
          };
          const badge = tipIcons[tip.id] ?? { icon: '💡', bg: '#fef3c7' };
          const speakStr = isHi
            ? `${tip.title.hi}। ${tip.body.hi}। सुझाव: ${tip.action.hi}`
            : `${tip.title.en}. ${tip.body.en} Try this: ${tip.action.en}`;

          return (
            <button
              key={tip.id}
              type="button"
              data-ap-id={tip.id}
              onClick={() => onSpeakOne(tip.id, speakStr)}
              style={{ ['--card-lip' as string]: '#ecd8e6' }}
              className={`card-3d card-3d-hover flex flex-col justify-between p-5 text-left cursor-pointer ${
                speaking ? 'is-speaking-active' : ''
              }`}
            >
              <div>
                <div className="flex items-start gap-3">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-white text-2xl shadow-sm"
                    style={{ backgroundColor: badge.bg }}
                    aria-hidden="true"
                  >
                    {badge.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-amber-700">
                      {catMeta ? (isHi ? catMeta.label.hi : catMeta.label.en) : ''}
                    </div>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-[#2b2140] leading-snug">
                      {isHi ? tip.title.hi : tip.title.en}
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#5c4f73]">
                  {isHi ? tip.body.hi : tip.body.en}
                </p>
              </div>
              <p className="mt-4 border-t border-pink-100 pt-3 text-xs font-semibold text-emerald-700">
                {isHi ? tip.action.hi : tip.action.en}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
