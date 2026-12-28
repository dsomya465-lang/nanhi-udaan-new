import { ShieldAlert, ShieldCheck } from 'lucide-react';
import type { Lang } from '../../types';
import { BODY_PARTS, SAFETY_STEPS, TOUCH_LESSONS } from '../../data/bodySafetyData';
import { SafeImage } from '../SafeImage';

export type BodyTab = 'parts' | 'touch';

interface BodySafetyFolderProps {
  lang: Lang;
  tab: BodyTab;
  onTabChange: (tab: BodyTab) => void;
  activeId: string | null;
  onSpeakOne: (id: string, text: string, itemLang?: Lang) => void;
}

export function BodySafetyFolder({
  lang,
  tab,
  onTabChange,
  activeId,
  onSpeakOne,
}: BodySafetyFolderProps) {
  const isHi = lang === 'hi';

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'parts'}
          onClick={() => onTabChange('parts')}
          className={`btn-3d shrink-0 px-5 py-2.5 text-sm ${
            tab === 'parts' ? 'btn-pink' : 'btn-white'
          }`}
        >
          {isHi ? 'शरीर के अंग और काम' : 'Body Parts & Work'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'touch'}
          onClick={() => onTabChange('touch')}
          className={`btn-3d shrink-0 px-5 py-2.5 text-sm ${
            tab === 'touch' ? 'btn-green' : 'btn-white'
          }`}
        >
          {isHi ? 'गुड टच व बैड टच' : 'Good Touch & Bad Touch'}
        </button>
      </div>

      {/* TAB 1: ALL BODY PARTS WITH HINDI MEANING & WORK */}
      {tab === 'parts' && (
        <div className="space-y-6">
          <div className="mx-auto max-w-xl overflow-hidden rounded-3xl border-4 border-white bg-[#fff9f0] shadow-[0_10px_28px_-12px_rgba(219,39,119,0.28)]">
            <SafeImage
              src="/src/assets/images/body_parts_3d_kid_1798483064379.jpg"
              alt={isHi ? 'शरीर के अंग' : 'Smiling child showing body parts'}
              className="aspect-[4/3] w-full object-cover"
              aspectClass="aspect-[4/3]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BODY_PARTS.map((bp) => {
              const speaking = activeId === bp.id;
              const txt = isHi
                ? `${bp.name.hi}। अंग्रेज़ी में ${bp.name.en}। काम: ${bp.work.hi}`
                : `${bp.name.en}. In Hindi: ${bp.name.hi}. Work: ${bp.work.en}`;
              return (
                <button
                  key={bp.id}
                  type="button"
                  data-ap-id={bp.id}
                  onClick={() => onSpeakOne(bp.id, txt)}
                  style={{ backgroundColor: bp.bg, ['--card-lip' as string]: '#e5d2e3' }}
                  className={`card-3d card-3d-hover flex items-start gap-4 p-4 text-left cursor-pointer ${
                    speaking ? 'is-speaking-active' : ''
                  }`}
                >
                  <span
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-white/90 text-4xl shadow-sm"
                    aria-hidden="true"
                  >
                    {bp.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="font-display text-lg font-bold text-[#2b2140]">
                        {isHi ? bp.name.hi : bp.name.en}
                      </h3>
                      <span className="text-xs font-bold text-pink-700">
                        {isHi ? bp.name.en : bp.name.hi}
                      </span>
                    </div>
                    <p className="mt-1 text-xs sm:text-sm font-medium leading-relaxed text-[#4b3e60]">
                      <strong className="text-purple-700">
                        {isHi ? 'काम: ' : 'Work: '}
                      </strong>
                      {isHi ? bp.work.hi : bp.work.en}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: GOOD TOUCH & BAD TOUCH WITH 3D CARTOON IMAGES */}
      {tab === 'touch' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TOUCH_LESSONS.map((tc) => {
              const speaking = activeId === tc.id;
              const txt = isHi
                ? `${tc.title.hi}। ${tc.meaning.hi}। उदाहरण: ${tc.examples.hi}`
                : `${tc.title.en}. ${tc.meaning.en} Examples: ${tc.examples.en}`;
              return (
                <button
                  key={tc.id}
                  type="button"
                  data-ap-id={tc.id}
                  onClick={() => onSpeakOne(tc.id, txt)}
                  style={{
                    backgroundColor: tc.bg,
                    ['--card-lip' as string]: tc.safe ? '#86efac' : '#fca5a5',
                  }}
                  className={`card-3d card-3d-hover flex flex-col overflow-hidden p-5 text-left cursor-pointer ${
                    speaking ? 'is-speaking-active' : ''
                  }`}
                >
                  {tc.image && (
                    <div className="overflow-hidden rounded-2xl border-2 border-white bg-white">
                      <SafeImage
                        src={tc.image}
                        alt={isHi ? tc.title.hi : tc.title.en}
                        className="aspect-[4/3] w-full object-cover"
                        aspectClass="aspect-[4/3]"
                      />
                    </div>
                  )}

                  <div className="mt-4 flex items-center gap-2">
                    {tc.safe ? (
                      <ShieldCheck className="h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <ShieldAlert className="h-6 w-6 shrink-0 text-rose-700" aria-hidden="true" />
                    )}
                    <h3
                      className={`font-display text-2xl font-bold ${
                        tc.safe ? 'text-emerald-800' : 'text-rose-800'
                      }`}
                    >
                      {isHi ? tc.title.hi : tc.title.en}
                    </h3>
                  </div>

                  <p className="mt-2 text-sm sm:text-base font-bold leading-relaxed text-[#2b2140]">
                    {isHi ? tc.meaning.hi : tc.meaning.en}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#463a5c]">
                    {isHi ? tc.examples.hi : tc.examples.en}
                  </p>
                </button>
              );
            })}
          </div>

          {/* NO - GO - TELL Safety Golden Rule */}
          <div className="panel-3d p-5 sm:p-6">
            <h3 className="text-center font-display text-2xl font-bold text-[#2b2140]">
              {isHi
                ? 'सुरक्षा के 3 सुनहरे नियम (ना • दूर जाओ • बताओ)'
                : '3 Golden Safety Rules (NO • GO • TELL)'}
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {SAFETY_STEPS.map((st) => {
                const speaking = activeId === st.id;
                const txt = isHi ? `${st.title.hi}। ${st.desc.hi}` : `${st.title.en}. ${st.desc.en}`;
                return (
                  <button
                    key={st.id}
                    type="button"
                    data-ap-id={st.id}
                    onClick={() => onSpeakOne(st.id, txt)}
                    style={{ backgroundColor: st.color }}
                    className={`card-3d card-3d-hover flex flex-col items-center p-5 text-center cursor-pointer ${
                      speaking ? 'is-speaking-active' : ''
                    }`}
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-white bg-white text-4xl shadow-sm">
                      {st.icon}
                    </span>
                    <div className="mt-3 font-display text-lg font-bold text-[#2b2140]">
                      {st.step}. {isHi ? st.title.hi : st.title.en}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#463a5c]">
                      {isHi ? st.desc.hi : st.desc.en}
                    </p>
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
