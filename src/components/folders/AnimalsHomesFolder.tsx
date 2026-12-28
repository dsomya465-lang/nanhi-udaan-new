import type { Lang } from '../../types';
import { ANIMALS_HOMES } from '../../data/animalsHomesData';
import { SafeImage } from '../SafeImage';

interface AnimalsHomesFolderProps {
  lang: Lang;
  activeId: string | null;
  onSpeakOne: (id: string, text: string, itemLang?: Lang) => void;
}

export function AnimalsHomesFolder({ lang, activeId, onSpeakOne }: AnimalsHomesFolderProps) {
  const isHi = lang === 'hi';

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border-4 border-white bg-[#fffbeb] shadow-[0_10px_28px_-12px_rgba(217,119,6,0.28)]">
        <SafeImage
          src="/src/assets/images/animals_babies_3d_banner_1798487450486.jpg"
          alt={isHi ? 'जानवर, उनके बच्चे और घर' : 'Animals, their babies and homes'}
          className="aspect-[16/9] w-full object-cover"
          aspectClass="aspect-[16/9]"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ANIMALS_HOMES.map((item) => {
          const speaking = activeId === item.id;
          const txt = isHi
            ? `${item.animal.hi}। बच्चा: ${item.baby.hi}। घर: ${item.home.hi}। आवाज़: ${item.sound.hi}`
            : `${item.animal.en}. Baby: ${item.baby.en}. Home: ${item.home.en}. Sound: ${item.sound.en}.`;
          return (
            <button key={item.id} type="button" data-ap-id={item.id} onClick={() => onSpeakOne(item.id, txt)} style={{ backgroundColor: item.bg, ['--card-lip' as string]: item.lip }} className={`card-3d card-3d-hover flex flex-col gap-3 p-4 text-left cursor-pointer ${speaking ? 'is-speaking-active' : ''}`}>
              <div className="grid grid-cols-3 gap-2 rounded-2xl border-2 border-white bg-white/85 p-2.5 text-center shadow-sm">
                <div>
                  <span className="text-3xl" aria-hidden="true">{item.icon}</span>
                  <div className="mt-1 text-[11px] font-bold text-[#675b7c]">{isHi ? 'जानवर' : 'Animal'}</div>
                  <div className="font-display text-xs font-bold text-[#2b2140] sm:text-sm">{isHi ? item.animal.hi : item.animal.en}</div>
                </div>
                <div className="border-x border-purple-100 px-1">
                  <span className="text-3xl" aria-hidden="true">{item.babyIcon}</span>
                  <div className="mt-1 text-[11px] font-bold text-pink-700">{isHi ? 'बच्चा' : 'Baby'}</div>
                  <div className="font-display text-xs font-bold text-[#2b2140] sm:text-sm">{isHi ? item.baby.hi : item.baby.en}</div>
                </div>
                <div>
                  <span className="text-3xl" aria-hidden="true">{item.homeIcon}</span>
                  <div className="mt-1 text-[11px] font-bold text-emerald-700">{isHi ? 'घर' : 'Home'}</div>
                  <div className="font-display text-xs font-bold text-[#2b2140] sm:text-sm">{isHi ? item.home.hi : item.home.en}</div>
                </div>
              </div>

              <div className="flex items-center justify-between px-1 text-xs font-bold text-[#5c4f73] sm:text-sm">
                <span>{isHi ? `अंग्रेज़ी: ${item.animal.en}` : `Hindi: ${item.animal.hi}`}</span>
                <span className="rounded-lg bg-white/90 px-2.5 py-0.5 text-amber-800 shadow-sm">{isHi ? `आवाज़: ${item.sound.hi}` : `Sound: ${item.sound.en}`}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
