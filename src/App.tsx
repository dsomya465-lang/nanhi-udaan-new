import { useCallback, useEffect, useState } from 'react';
import { SkipForward, Square, Volume2 } from 'lucide-react';
import type { AutoPlayItem, FolderId, FolderMeta, Lang } from './types';
import { Header } from './components/Header';
import { SafeImage } from './components/SafeImage';
import { playChime, useAutoPlay } from './utils/speech';
import { stopBhajanMusic } from './utils/bhajanMusic';
import { KidsWorldFolder, type KwTab } from './components/folders/KidsWorldFolder';
import { HindiBasicsFolder, type HindiTab } from './components/folders/HindiBasicsFolder';
import { EnglishAzFolder } from './components/folders/EnglishAzFolder';
import { NumbersTablesFolder, type NumTab } from './components/folders/NumbersTablesFolder';
import { MathsGameFolder } from './components/folders/MathsGameFolder';
import { IndiaSymbolsFolder, type IndiaTab } from './components/folders/IndiaSymbolsFolder';
import { BodySafetyFolder, type BodyTab } from './components/folders/BodySafetyFolder';
import { HelpersFolder } from './components/folders/HelpersFolder';
import { WritingPadFolder } from './components/folders/WritingPadFolder';
import { WorldFlagsFolder, type WorldTab } from './components/folders/WorldFlagsFolder';
import { NatureWorldFolder, type NatureTab } from './components/folders/NatureWorldFolder';
import { AnimalsHomesFolder } from './components/folders/AnimalsHomesFolder';
import { ScienceWeatherFolder, type ScienceTab } from './components/folders/ScienceWeatherFolder';
import { SafetyTransportFolder, type SafetyTransportTab } from './components/folders/SafetyTransportFolder';
import { ScannerFolder } from './components/folders/ScannerFolder';
import { ParentZoneFolder } from './components/folders/ParentZoneFolder';
import { CopyCatFolder } from './components/folders/CopyCatFolder';
import {
  DASHAVATAR,
  MANTRAS,
  PLANETS,
  RHYMES,
  SEA_ANIMALS,
  STORIES,
  WONDERS,
} from './data/kidsWorldData';
import {
  buildBarahkhadi,
  ENGLISH_ALPHABETS,
  SWAR,
  VYANJAN,
  WORD_BUILD_LIST,
} from './data/basicsData';
import { getEnglishNumberWord, getTableSpeakText, HI_NUMBERS } from './data/mathsData';
import { INDIA_STATES, NATIONAL_SYMBOLS } from './data/indiaData';
import {
  BODY_PARTS,
  BODY_RULES_EXTRA,
  SAFETY_STEPS,
  SECRETS_VS_SURPRISES,
  TOUCH_EXAMPLES,
  TOUCH_LESSONS,
  TRUSTED_CIRCLE,
} from './data/bodySafetyData';
import { HELPERS_LIST } from './data/helpersData';
import { CONTINENTS, OCEANS, WORLD_FLAGS } from './data/worldData';
import { BIRDS, FLOWERS, PLANTS_TREES, VEGETABLES } from './data/natureData';
import { ANIMALS_HOMES } from './data/animalsHomesData';
import {
  DAY_NIGHT,
  DAYS_MONTHS_DIRECTIONS,
  ELEMENTS_FIVE,
  SEASONS,
  TASTES_SIX,
} from './data/scienceWeatherData';
import {
  HYGIENE_RULES,
  SAFETY_RULES,
  TRAFFIC_RULES,
  TRANSPORT_LIST,
} from './data/safetyTransportData';
import { PARENT_TIPS, type ParentCategoryId } from './data/parentData';

const LANG_KEY = 'nanhi_udaan_lang_v2';
const EYE_PROTECT_KEY = 'nanhi_udaan_eye_protect_v1';

const FOLDERS: FolderMeta[] = [
  {
    id: 'kids-world',
    title: { en: 'Kids World', hi: 'कहानियों की दुनिया' },
    subtitle: {
      en: 'Dashavatar, Solar, Sea, Rhymes, Stories, Mantras & Chalisa',
      hi: 'दशावतार, सौर मंडल, समुद्र, कविता, कहानी, मंत्र व चालीसा',
    },
    cover: '/src/assets/images/dashavatar_banner_1798284953108.jpg',
    accent: '#7c3aed',
    tintBg: '#f5f0ff',
    lipColor: '#d9c8f5',
  },
  {
    id: 'hindi-basics',
    title: { en: 'Hindi Varnamala', hi: 'वर्णमाला व बारहखड़ी' },
    subtitle: {
      en: 'Swar, Vyanjan, Word Builder & Barahkhadi',
      hi: 'स्वर, व्यंजन, शब्द बनाओ और बारहखड़ी',
    },
    cover: '/src/assets/images/folder_basics_abc_1798478210896.jpg',
    accent: '#ea580c',
    tintBg: '#fff4eb',
    lipColor: '#f5cfa5',
  },
  {
    id: 'english-az',
    title: { en: 'English A–Z', hi: 'English A–Z फ़ोनिक्स' },
    subtitle: {
      en: '3 Spellings, Meanings & Pictures each',
      hi: 'हर अक्षर की 3 स्पेलिंग, अर्थ व चित्र',
    },
    cover: '/src/assets/images/story_magic_forest_1798093798991.jpg',
    accent: '#db2777',
    tintBg: '#fff0f7',
    lipColor: '#f4c5dd',
  },
  {
    id: 'numbers-tables',
    title: { en: 'Numbers & Tables', hi: 'गिनती और पहाड़े' },
    subtitle: {
      en: 'Counting 1–100 & Tables 2–20',
      hi: '1–100 गिनती और 2–20 पहाड़े',
    },
    cover: '/src/assets/images/folder_maths_magic_1798478211624.jpg',
    accent: '#059669',
    tintBg: '#ecfdf5',
    lipColor: '#b7e7d2',
  },
  {
    id: 'maths-game',
    title: { en: 'Maths Game', hi: 'गणित खेल' },
    subtitle: {
      en: 'Plus, Minus, Multiply & Divide',
      hi: 'जोड़, घटाव, गुणा और भाग',
    },
    cover: '/src/assets/images/story_space_cloud_1798093800614.jpg',
    accent: '#4f46e5',
    tintBg: '#eef2ff',
    lipColor: '#c7ccf8',
  },
  {
    id: 'india-symbols',
    title: { en: 'India & Symbols', hi: 'भारत व राष्ट्रीय प्रतीक' },
    subtitle: {
      en: 'Map, 28 States, 8 UTs, Districts & Symbols',
      hi: 'नक्शा, 28 राज्य, 8 UT, जिले व प्रतीक',
    },
    cover: '/src/assets/images/india_map_3d_banner_1798483061108.jpg',
    accent: '#d97706',
    tintBg: '#fffbeb',
    lipColor: '#f3d8a8',
  },
  {
    id: 'body-safety',
    title: { en: 'Body & Good Touch', hi: 'शरीर व गुड टच' },
    subtitle: {
      en: 'Body Parts, Work & Good/Bad Touch Safety',
      hi: 'शरीर के अंग, काम व गुड/बैड टच',
    },
    cover: '/src/assets/images/body_parts_3d_kid_1798483064379.jpg',
    accent: '#e11d48',
    tintBg: '#fff1f2',
    lipColor: '#fecdd3',
  },
  {
    id: 'helpers',
    title: { en: 'Helpers & Jobs', hi: 'हमारे सहायक' },
    subtitle: {
      en: 'Driver, Jockey, Barber, Doctor & 32 Jobs',
      hi: 'ड्राइवर, घुड़सवार, नाई, डॉक्टर व 32 काम',
    },
    cover: '/src/assets/images/helpers_banner_3d_1798483065786.jpg',
    accent: '#4338ca',
    tintBg: '#eef2ff',
    lipColor: '#c7d2fe',
  },
  {
    id: 'writing-pad',
    title: { en: 'Magic Writing Pad', hi: 'जादुई राइटिंग पैड' },
    subtitle: {
      en: 'Draw, Paint & Trace ABC / कखग / 123',
      hi: 'लिखें, चित्र बनाएँ और ट्रेस करें',
    },
    cover: '/src/assets/images/writing_pad_3d_banner_1798487449171.jpg',
    accent: '#9333ea',
    tintBg: '#faf5ff',
    lipColor: '#e9d5ff',
  },
  {
    id: 'world-flags',
    title: { en: 'Flags, Continents & Oceans', hi: 'झंडे, महाद्वीप व महासागर' },
    subtitle: {
      en: 'World Flags, 7 Continents & 5 Oceans',
      hi: 'देशों के झंडे, 7 महाद्वीप और 5 महासागर',
    },
    cover: '/src/assets/images/world_continents_3d_banner_1798487451838.jpg',
    accent: '#2563eb',
    tintBg: '#eff6ff',
    lipColor: '#bfdbfe',
  },
  {
    id: 'nature-world',
    title: { en: 'Nature World', hi: 'प्रकृति की दुनिया' },
    subtitle: {
      en: 'Plants & Trees, Flowers, Vegetables & Birds',
      hi: 'पौधे व पेड़, फूल, सब्ज़ियाँ और पक्षी',
    },
    cover: '/src/assets/images/nature_world_3d_banner_1798487451161.jpg',
    accent: '#059669',
    tintBg: '#ecfdf5',
    lipColor: '#a7f3d0',
  },
  {
    id: 'animals-homes',
    title: { en: 'Animals, Babies & Homes', hi: 'जानवर, बच्चे व घर' },
    subtitle: {
      en: 'Animals, Their Young Ones, Homes & Sounds',
      hi: 'जानवर, उनके बच्चे, रहने की जगह और आवाज़',
    },
    cover: '/src/assets/images/animals_babies_3d_banner_1798487450486.jpg',
    accent: '#d97706',
    tintBg: '#fffbeb',
    lipColor: '#fde68a',
  },
  {
    id: 'science-weather',
    title: { en: 'Day, Seasons & Tastes', hi: 'दिन, ऋतुएँ, तत्व व स्वाद' },
    subtitle: {
      en: 'Day/Night, Seasons, 5 Elements, 6 Tastes & Days',
      hi: 'दिन-रात, मौसम, आग-पानी, 6 स्वाद, दिन-महीने',
    },
    cover: '/src/assets/images/seasons_weather_3d_banner_1798487450597.jpg',
    accent: '#0284c7',
    tintBg: '#f0f9ff',
    lipColor: '#bae6fd',
  },
  {
    id: 'safety-transport',
    title: { en: 'Hygiene, Safety & Transport', hi: 'स्वच्छता, सुरक्षा व यातायात' },
    subtitle: {
      en: 'Hygiene, Traffic, Safety & Sea/Land/Air Rides',
      hi: 'सफ़ाई, ट्रैफ़िक, सुरक्षा व समुद्री यातायात',
    },
    cover: '/src/assets/images/sea_transport_3d_banner_1798487452522.jpg',
    accent: '#0f766e',
    tintBg: '#f0fdfa',
    lipColor: '#99f6e4',
  },
  {
    id: 'scanner',
    title: { en: 'AI Question Scanner', hi: 'सवाल स्कैन करें' },
    subtitle: {
      en: 'Photo, Gallery or Type Question',
      hi: 'फ़ोटो लें, अपलोड करें या लिखें',
    },
    cover: '/src/assets/images/folder_ai_scanner_1798478210749.jpg',
    accent: '#0d9488',
    tintBg: '#f0fdfa',
    lipColor: '#b4e4df',
  },
  {
    id: 'parent',
    title: { en: 'Parent Zone', hi: 'पैरेंट ज़ोन' },
    subtitle: {
      en: 'Tips, Habits & App Guide',
      hi: 'अच्छी आदतें, सुझाव और गाइड',
    },
    cover: '/src/assets/images/sanskar_ceremony_1798284953253.jpg',
    accent: '#d97706',
    tintBg: '#fffbeb',
    lipColor: '#f3d8a8',
  },
  {
    id: 'copy-cat',
    title: { en: 'Fun & Game', hi: 'फन एंड गेम' },
    subtitle: {
      en: 'Live Copy Cat, Balloon Pop & Car Game',
      hi: 'लाइव कॉपी कैट, गुब्बारे और कार गेम',
    },
    cover: '/src/assets/images/copy_cat_mascot_1798479747028.jpg',
    accent: '#db2777',
    tintBg: '#fdf2f8',
    lipColor: '#f5c2dc',
  },
];

// Folders that support the dedicated "Play This Folder Only" button
const FOLDER_PLAYABLE = new Set<FolderId>([
  'kids-world',
  'hindi-basics',
  'english-az',
  'numbers-tables',
  'india-symbols',
  'body-safety',
  'helpers',
  'world-flags',
  'nature-world',
  'animals-homes',
  'science-weather',
  'safety-transport',
  'parent',
]);

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });
  const [eyeProtect, setEyeProtect] = useState<boolean>(() => {
    try {
      return localStorage.getItem(EYE_PROTECT_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [openFolder, setOpenFolder] = useState<FolderId | null>(null);
  const [kwTab, setKwTab] = useState<KwTab>('dashavatar');
  const [hindiTab, setHindiTab] = useState<HindiTab>('swar');
  const [numTab, setNumTab] = useState<NumTab>('numbers');
  const [tableNum, setTableNum] = useState<number>(2);
  const [indiaTab, setIndiaTab] = useState<IndiaTab>('map');
  const [bodyTab, setBodyTab] = useState<BodyTab>('parts');
  const [worldTab, setWorldTab] = useState<WorldTab>('flags');
  const [natureTab, setNatureTab] = useState<NatureTab>('trees');
  const [scienceTab, setScienceTab] = useState<ScienceTab>('day-night');
  const [safetyTransportTab, setSafetyTransportTab] = useState<SafetyTransportTab>('hygiene');
  const [parentCat, setParentCat] = useState<ParentCategoryId>('all');
  const [playScope, setPlayScope] = useState<'full' | 'folder' | null>(null);

  const { activeId, isPlaying, start, stop, speakOne } = useAutoPlay(lang);
  const isHi = lang === 'hi';

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('eye-protect', eyeProtect);
    try {
      localStorage.setItem(EYE_PROTECT_KEY, eyeProtect ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
  }, [eyeProtect]);

  useEffect(() => {
    if (!isPlaying) setPlayScope(null);
  }, [isPlaying]);

  const stopAllMedia = useCallback(() => {
    stopBhajanMusic();
    stop();
    setPlayScope(null);
  }, [stop]);

  // Build queue strictly for ONE folder only
  const buildFolderQueue = useCallback(
    (folderId: FolderId): AutoPlayItem[] => {
      const items: AutoPlayItem[] = [];

      if (folderId === 'kids-world') {
        DASHAVATAR.forEach((d) =>
          items.push({
            id: d.id,
            text: isHi
              ? `${d.num}. ${d.title.hi}। ${d.why.hi}। सीख: ${d.moral.hi}`
              : `${d.num}. ${d.title.en}. ${d.why.en} Moral: ${d.moral.en}`,
            onSelect: () => {
              setOpenFolder('kids-world');
              setKwTab('dashavatar');
            },
          })
        );
        PLANETS.forEach((p) =>
          items.push({
            id: p.id,
            text: isHi ? `${p.name.hi}। ${p.fact.hi}` : `${p.name.en}. ${p.fact.en}`,
            onSelect: () => {
              setOpenFolder('kids-world');
              setKwTab('solar');
            },
          })
        );
        SEA_ANIMALS.forEach((s) =>
          items.push({
            id: s.id,
            text: isHi ? `${s.name.hi}। ${s.fact.hi}` : `${s.name.en}. ${s.fact.en}`,
            onSelect: () => {
              setOpenFolder('kids-world');
              setKwTab('sea');
            },
          })
        );
        RHYMES.forEach((r) =>
          items.push({
            id: r.id,
            text: isHi
              ? `${r.title.hi}। ${r.lines.map((l) => l.hi).join(' ')}`
              : `${r.title.en}. ${r.lines.map((l) => l.en).join(' ')}`,
            onSelect: () => {
              setOpenFolder('kids-world');
              setKwTab('rhymes');
            },
          })
        );
        STORIES.forEach((st) =>
          items.push({
            id: st.id,
            text: isHi
              ? `${st.title.hi}। ${st.pages.map((p) => p.hi).join(' ')} सीख: ${st.moral.hi}`
              : `${st.title.en}. ${st.pages.map((p) => p.en).join(' ')} Moral: ${st.moral.en}`,
            onSelect: () => {
              setOpenFolder('kids-world');
              setKwTab('stories');
            },
          })
        );
        MANTRAS.forEach((m) =>
          items.push({
            id: m.id,
            lang: 'hi',
            text: `${m.title.hi}। ${m.chant.split('\n').slice(0, 6).join(' ')}`,
            onSelect: () => {
              setOpenFolder('kids-world');
              setKwTab('mantras');
            },
          })
        );
        WONDERS.forEach((w) =>
          items.push({
            id: w.id,
            text: isHi
              ? `${w.title.hi}, ${w.country.hi}। ${w.fact.hi}`
              : `${w.title.en}, ${w.country.en}. ${w.fact.en}`,
            onSelect: () => {
              setOpenFolder('kids-world');
              setKwTab('wonders');
            },
          })
        );
      } else if (folderId === 'hindi-basics') {
        SWAR.forEach((s) =>
          items.push({
            id: `sw-${s.char}`,
            lang: 'hi',
            text: `${s.char} से ${s.wordHi}`,
            onSelect: () => {
              setOpenFolder('hindi-basics');
              setHindiTab('swar');
            },
          })
        );
        VYANJAN.forEach((v) =>
          items.push({
            id: `vy-${v.char}`,
            lang: 'hi',
            text: `${v.char} से ${v.wordHi}`,
            onSelect: () => {
              setOpenFolder('hindi-basics');
              setHindiTab('vyanjan');
            },
          })
        );
        WORD_BUILD_LIST.forEach((wb) =>
          items.push({
            id: wb.id,
            lang: 'hi',
            text: `${wb.letters.join(', ')}, मिलकर बना ${wb.word}`,
            onSelect: () => {
              setOpenFolder('hindi-basics');
              setHindiTab('words');
            },
          })
        );
        buildBarahkhadi('क').forEach((b) =>
          items.push({
            id: `bk-क-${b.syllable}`,
            lang: 'hi',
            text: b.syllable,
            onSelect: () => {
              setOpenFolder('hindi-basics');
              setHindiTab('barahkhadi');
            },
          })
        );
      } else if (folderId === 'english-az') {
        ENGLISH_ALPHABETS.forEach((a) => {
          const wordsSpeech = a.words
            .map((w) => {
              const spaced = w.word
                .toUpperCase()
                .split('')
                .filter((ch) => /[A-Z]/.test(ch))
                .join(' ');
              return isHi ? `${spaced}, ${w.word} माने ${w.hi}` : `${spaced}, ${w.word}`;
            })
            .join('. ');
          items.push({
            id: `az-${a.letter}`,
            lang: isHi ? 'hi' : 'en',
            text: isHi ? `${a.letter}। ${wordsSpeech}` : `${a.letter}. ${wordsSpeech}`,
            onSelect: () => setOpenFolder('english-az'),
          });
        });
      } else if (folderId === 'numbers-tables') {
        for (let n = 1; n <= 100; n++) {
          const word = isHi ? HI_NUMBERS[n] : getEnglishNumberWord(n);
          items.push({
            id: `num-${n}`,
            text: `${n}, ${word}`,
            onSelect: () => {
              setOpenFolder('numbers-tables');
              setNumTab('numbers');
            },
          });
        }
        for (let t = 2; t <= 20; t++) {
          for (let m = 1; m <= 10; m++) {
            const tbl = t;
            items.push({
              id: `tbl-${tbl}-${m}`,
              text: getTableSpeakText(tbl, m, lang),
              onSelect: () => {
                setOpenFolder('numbers-tables');
                setNumTab('tables');
                setTableNum(tbl);
              },
            });
          }
        }
      } else if (folderId === 'india-symbols') {
        INDIA_STATES.forEach((st) =>
          items.push({
            id: `st-${st.id}`,
            text: isHi
              ? `${st.name.hi}। राजधानी ${st.capital.hi}। कुल ${st.districts.length} जिले। ${st.specialty.hi}`
              : `${st.name.en}. Capital ${st.capital.en}. ${st.districts.length} districts. ${st.specialty.en}`,
            onSelect: () => {
              setOpenFolder('india-symbols');
              setIndiaTab('states');
            },
          })
        );
        NATIONAL_SYMBOLS.forEach((sym) =>
          items.push({
            id: sym.id,
            text: isHi
              ? `${sym.category.hi}: ${sym.name.hi}। ${sym.fact.hi}`
              : `${sym.category.en}: ${sym.name.en}. ${sym.fact.en}`,
            onSelect: () => {
              setOpenFolder('india-symbols');
              setIndiaTab('symbols');
            },
          })
        );
      } else if (folderId === 'body-safety') {
        BODY_PARTS.forEach((bp) =>
          items.push({
            id: bp.id,
            text: isHi
              ? `${bp.name.hi}। अंग्रेज़ी में ${bp.name.en}। काम: ${bp.work.hi}`
              : `${bp.name.en}. In Hindi ${bp.name.hi}. Work: ${bp.work.en}`,
            onSelect: () => {
              setOpenFolder('body-safety');
              setBodyTab('parts');
            },
          })
        );
        TOUCH_LESSONS.forEach((tc) =>
          items.push({
            id: tc.id,
            text: isHi
              ? `${tc.title.hi}। ${tc.meaning.hi}`
              : `${tc.title.en}. ${tc.meaning.en}`,
            onSelect: () => {
              setOpenFolder('body-safety');
              setBodyTab('touch');
            },
          })
        );
        SAFETY_STEPS.forEach((step) =>
          items.push({
            id: step.id,
            text: isHi ? `${step.title.hi}। ${step.desc.hi}` : `${step.title.en}. ${step.desc.en}`,
            onSelect: () => {
              setOpenFolder('body-safety');
              setBodyTab('touch');
            },
          })
        );
        TOUCH_EXAMPLES.forEach((ex) =>
          items.push({
            id: ex.id,
            text: isHi ? `${ex.title.hi}। ${ex.desc.hi}` : `${ex.title.en}. ${ex.desc.en}`,
            onSelect: () => {
              setOpenFolder('body-safety');
              setBodyTab('touch');
            },
          })
        );
        BODY_RULES_EXTRA.forEach((rule) =>
          items.push({
            id: rule.id,
            text: isHi ? `${rule.title.hi}। ${rule.desc.hi}` : `${rule.title.en}. ${rule.desc.en}`,
            onSelect: () => {
              setOpenFolder('body-safety');
              setBodyTab('touch');
            },
          })
        );
        SECRETS_VS_SURPRISES.forEach((sec) =>
          items.push({
            id: sec.id,
            text: isHi
              ? `${sec.title.hi}। ${sec.meaning.hi} ${sec.example.hi}`
              : `${sec.title.en}. ${sec.meaning.en} ${sec.example.en}`,
            onSelect: () => {
              setOpenFolder('body-safety');
              setBodyTab('touch');
            },
          })
        );
        TRUSTED_CIRCLE.forEach((person) =>
          items.push({
            id: person.id,
            text: isHi ? `${person.name.hi}। ${person.role.hi}` : `${person.name.en}. ${person.role.en}`,
            onSelect: () => {
              setOpenFolder('body-safety');
              setBodyTab('touch');
            },
          })
        );
      } else if (folderId === 'helpers') {
        HELPERS_LIST.forEach((h) =>
          items.push({
            id: h.id,
            text: isHi ? `${h.sentence.hi}। ${h.work.hi}` : `${h.sentence.en} ${h.work.en}`,
            onSelect: () => setOpenFolder('helpers'),
          })
        );
      } else if (folderId === 'world-flags') {
        WORLD_FLAGS.forEach((f) =>
          items.push({
            id: f.id,
            text: isHi
              ? `${f.country.hi}। राजधानी ${f.capital.hi}। महाद्वीप ${f.continent.hi}। ${f.fact.hi}`
              : `${f.country.en}. Capital ${f.capital.en}. Continent ${f.continent.en}. ${f.fact.en}`,
            onSelect: () => {
              setOpenFolder('world-flags');
              setWorldTab('flags');
            },
          })
        );
        CONTINENTS.forEach((c) =>
          items.push({
            id: c.id,
            text: isHi
              ? `${c.name.hi}। ${c.nickname.hi}। ${c.fact.hi}`
              : `${c.name.en}. ${c.nickname.en}. ${c.fact.en}`,
            onSelect: () => {
              setOpenFolder('world-flags');
              setWorldTab('continents');
            },
          })
        );
        OCEANS.forEach((o) =>
          items.push({
            id: o.id,
            text: isHi
              ? `${o.name.hi}। ${o.sizeNote.hi}। ${o.fact.hi}`
              : `${o.name.en}. ${o.sizeNote.en}. ${o.fact.en}`,
            onSelect: () => {
              setOpenFolder('world-flags');
              setWorldTab('oceans');
            },
          })
        );
      } else if (folderId === 'nature-world') {
        PLANTS_TREES.forEach((n) =>
          items.push({
            id: n.id,
            text: isHi ? `${n.name.hi}। ${n.fact.hi}` : `${n.name.en}. ${n.fact.en}`,
            onSelect: () => {
              setOpenFolder('nature-world');
              setNatureTab('trees');
            },
          })
        );
        FLOWERS.forEach((n) =>
          items.push({
            id: n.id,
            text: isHi ? `${n.name.hi}। ${n.fact.hi}` : `${n.name.en}. ${n.fact.en}`,
            onSelect: () => {
              setOpenFolder('nature-world');
              setNatureTab('flowers');
            },
          })
        );
        VEGETABLES.forEach((n) =>
          items.push({
            id: n.id,
            text: isHi ? `${n.name.hi}। ${n.fact.hi}` : `${n.name.en}. ${n.fact.en}`,
            onSelect: () => {
              setOpenFolder('nature-world');
              setNatureTab('vegetables');
            },
          })
        );
        BIRDS.forEach((n) =>
          items.push({
            id: n.id,
            text: isHi ? `${n.name.hi}। ${n.fact.hi}` : `${n.name.en}. ${n.fact.en}`,
            onSelect: () => {
              setOpenFolder('nature-world');
              setNatureTab('birds');
            },
          })
        );
      } else if (folderId === 'animals-homes') {
        ANIMALS_HOMES.forEach((item) =>
          items.push({
            id: item.id,
            text: isHi
              ? `${item.animal.hi}। बच्चा: ${item.baby.hi}। घर: ${item.home.hi}। आवाज़: ${item.sound.hi}`
              : `${item.animal.en}. Baby: ${item.baby.en}. Home: ${item.home.en}. Sound: ${item.sound.en}.`,
            onSelect: () => setOpenFolder('animals-homes'),
          })
        );
      } else if (folderId === 'science-weather') {
        DAY_NIGHT.forEach((item) =>
          items.push({
            id: item.id,
            text: isHi
              ? `${item.title.hi}। ${item.subtitle ? item.subtitle.hi + '। ' : ''}${item.desc.hi}`
              : `${item.title.en}. ${item.subtitle ? item.subtitle.en + '. ' : ''}${item.desc.en}`,
            onSelect: () => {
              setOpenFolder('science-weather');
              setScienceTab('day-night');
            },
          })
        );
        SEASONS.forEach((item) =>
          items.push({
            id: item.id,
            text: isHi
              ? `${item.title.hi}। ${item.subtitle ? item.subtitle.hi + '। ' : ''}${item.desc.hi}`
              : `${item.title.en}. ${item.subtitle ? item.subtitle.en + '. ' : ''}${item.desc.en}`,
            onSelect: () => {
              setOpenFolder('science-weather');
              setScienceTab('seasons');
            },
          })
        );
        ELEMENTS_FIVE.forEach((item) =>
          items.push({
            id: item.id,
            text: isHi
              ? `${item.title.hi}। ${item.subtitle ? item.subtitle.hi + '। ' : ''}${item.desc.hi}`
              : `${item.title.en}. ${item.subtitle ? item.subtitle.en + '. ' : ''}${item.desc.en}`,
            onSelect: () => {
              setOpenFolder('science-weather');
              setScienceTab('elements');
            },
          })
        );
        TASTES_SIX.forEach((item) =>
          items.push({
            id: item.id,
            text: isHi
              ? `${item.title.hi}। ${item.subtitle ? item.subtitle.hi + '। ' : ''}${item.desc.hi}`
              : `${item.title.en}. ${item.subtitle ? item.subtitle.en + '. ' : ''}${item.desc.en}`,
            onSelect: () => {
              setOpenFolder('science-weather');
              setScienceTab('tastes');
            },
          })
        );
        DAYS_MONTHS_DIRECTIONS.days.forEach((d) =>
          items.push({
            id: `day-${d.en}`,
            text: isHi ? d.hi : d.en,
            onSelect: () => {
              setOpenFolder('science-weather');
              setScienceTab('calendar');
            },
          })
        );
        DAYS_MONTHS_DIRECTIONS.months.forEach((m) =>
          items.push({
            id: `mon-${m.num}`,
            text: isHi ? `${m.num}. ${m.hi} (${m.season.hi})` : `${m.num}. ${m.en} (${m.season.en})`,
            onSelect: () => {
              setOpenFolder('science-weather');
              setScienceTab('calendar');
            },
          })
        );
        DAYS_MONTHS_DIRECTIONS.directions.forEach((dir) =>
          items.push({
            id: dir.id,
            text: isHi ? `${dir.title.hi}। ${dir.desc.hi}` : `${dir.title.en}. ${dir.desc.en}`,
            onSelect: () => {
              setOpenFolder('science-weather');
              setScienceTab('calendar');
            },
          })
        );
        DAYS_MONTHS_DIRECTIONS.colors.forEach((col) =>
          items.push({
            id: col.id,
            text: isHi
              ? `${col.name.hi}, जैसे ${col.example.hi}`
              : `${col.name.en}, like ${col.example.en}`,
            onSelect: () => {
              setOpenFolder('science-weather');
              setScienceTab('calendar');
            },
          })
        );
      } else if (folderId === 'safety-transport') {
        HYGIENE_RULES.forEach((r) =>
          items.push({
            id: r.id,
            text: isHi ? `${r.title.hi}। ${r.desc.hi}` : `${r.title.en}. ${r.desc.en}`,
            onSelect: () => {
              setOpenFolder('safety-transport');
              setSafetyTransportTab('hygiene');
            },
          })
        );
        TRAFFIC_RULES.forEach((r) =>
          items.push({
            id: r.id,
            text: isHi ? `${r.title.hi}। ${r.desc.hi}` : `${r.title.en}. ${r.desc.en}`,
            onSelect: () => {
              setOpenFolder('safety-transport');
              setSafetyTransportTab('traffic');
            },
          })
        );
        SAFETY_RULES.forEach((r) =>
          items.push({
            id: r.id,
            text: isHi ? `${r.title.hi}। ${r.desc.hi}` : `${r.title.en}. ${r.desc.en}`,
            onSelect: () => {
              setOpenFolder('safety-transport');
              setSafetyTransportTab('safety');
            },
          })
        );
        TRANSPORT_LIST.forEach((t) =>
          items.push({
            id: t.id,
            text: isHi ? `${t.name.hi}। ${t.desc.hi}` : `${t.name.en}. ${t.desc.en}`,
            onSelect: () => {
              setOpenFolder('safety-transport');
              setSafetyTransportTab('transport');
            },
          })
        );
      } else if (folderId === 'parent') {
        PARENT_TIPS.forEach((tip) =>
          items.push({
            id: tip.id,
            text: isHi ? `${tip.title.hi}। ${tip.body.hi}` : `${tip.title.en}. ${tip.body.en}`,
            onSelect: () => {
              setOpenFolder('parent');
              setParentCat('all');
            },
          })
        );
      }

      return items;
    },
    [isHi, lang]
  );

  // Full App continuous queue (Top Header Play button on Home -> Plays Folder 1 all the way through Folder 11!)
  const buildFullAppQueue = useCallback((): AutoPlayItem[] => {
    const items: AutoPlayItem[] = [];
    FOLDERS.forEach((folder, idx) => {
      const folderNumber = idx + 1;
      const folderItems = buildFolderQueue(folder.id);
      if (folderItems.length > 0) {
        items.push({
          id: `intro-${folder.id}`,
          text: isHi
            ? `फ़ोल्डर ${folderNumber}: ${folder.title.hi}।`
            : `Folder ${folderNumber}: ${folder.title.en}.`,
          onSelect: () => {
            setOpenFolder(folder.id);
          },
        });
        items.push(...folderItems);
      } else {
        // Brief spoken intro for interactive game / scanner folders so the chain smoothly reaches Folder 11
        items.push({
          id: `intro-${folder.id}`,
          text: isHi
            ? `फ़ोल्डर ${folderNumber}: ${folder.title.hi}। ${folder.subtitle.hi}।`
            : `Folder ${folderNumber}: ${folder.title.en}. ${folder.subtitle.en}.`,
          onSelect: () => {
            setOpenFolder(folder.id);
          },
        });
      }
    });
    return items;
  }, [buildFolderQueue, isHi]);

  // Smart Auto-Play Button:
  // - On Home screen (!openFolder): plays ENTIRE app start to finish.
  // - Inside ANY folder (openFolder): plays ONLY that open folder (never jumps to another folder!).
  //   If the folder has tabs, starts right at the currently open tab.
  const getFolderStartIndex = useCallback(
    (folderId: FolderId, queue: AutoPlayItem[]): number => {
      let targetPrefix = '';
      if (folderId === 'kids-world') {
        if (kwTab === 'solar') targetPrefix = PLANETS[0]?.id ?? '';
        else if (kwTab === 'sea') targetPrefix = SEA_ANIMALS[0]?.id ?? '';
        else if (kwTab === 'rhymes') targetPrefix = RHYMES[0]?.id ?? '';
        else if (kwTab === 'stories') targetPrefix = STORIES[0]?.id ?? '';
        else if (kwTab === 'mantras') targetPrefix = MANTRAS[0]?.id ?? '';
        else if (kwTab === 'wonders') targetPrefix = WONDERS[0]?.id ?? '';
      } else if (folderId === 'hindi-basics') {
        if (hindiTab === 'vyanjan') targetPrefix = `vy-${VYANJAN[0]?.char ?? ''}`;
        else if (hindiTab === 'words') targetPrefix = WORD_BUILD_LIST[0]?.id ?? '';
        else if (hindiTab === 'barahkhadi') targetPrefix = 'bk-क-क';
      } else if (folderId === 'numbers-tables') {
        if (numTab === 'tables') targetPrefix = `tbl-${tableNum}-1`;
      } else if (folderId === 'india-symbols') {
        if (indiaTab === 'symbols') targetPrefix = NATIONAL_SYMBOLS[0]?.id ?? '';
      } else if (folderId === 'body-safety') {
        if (bodyTab === 'touch') targetPrefix = TOUCH_LESSONS[0]?.id ?? '';
      } else if (folderId === 'world-flags') {
        if (worldTab === 'continents') targetPrefix = CONTINENTS[0]?.id ?? '';
        else if (worldTab === 'oceans') targetPrefix = OCEANS[0]?.id ?? '';
      } else if (folderId === 'nature-world') {
        if (natureTab === 'flowers') targetPrefix = FLOWERS[0]?.id ?? '';
        else if (natureTab === 'vegetables') targetPrefix = VEGETABLES[0]?.id ?? '';
        else if (natureTab === 'birds') targetPrefix = BIRDS[0]?.id ?? '';
      } else if (folderId === 'science-weather') {
        if (scienceTab === 'seasons') targetPrefix = SEASONS[0]?.id ?? '';
        else if (scienceTab === 'elements') targetPrefix = ELEMENTS_FIVE[0]?.id ?? '';
        else if (scienceTab === 'tastes') targetPrefix = TASTES_SIX[0]?.id ?? '';
        else if (scienceTab === 'calendar') targetPrefix = `day-${DAYS_MONTHS_DIRECTIONS.days[0]?.en ?? ''}`;
      } else if (folderId === 'safety-transport') {
        if (safetyTransportTab === 'traffic') targetPrefix = TRAFFIC_RULES[0]?.id ?? '';
        else if (safetyTransportTab === 'safety') targetPrefix = SAFETY_RULES[0]?.id ?? '';
        else if (safetyTransportTab === 'transport') targetPrefix = TRANSPORT_LIST[0]?.id ?? '';
      } else if (folderId === 'parent' && parentCat !== 'all') {
        const firstTip = PARENT_TIPS.find((t) => t.cat === parentCat);
        if (firstTip) targetPrefix = firstTip.id;
      }

      if (!targetPrefix) return 0;
      const idx = queue.findIndex((item) => item.id === targetPrefix);
      return idx >= 0 ? idx : 0;
    },
    [bodyTab, hindiTab, indiaTab, kwTab, natureTab, numTab, parentCat, safetyTransportTab, scienceTab, tableNum, worldTab]
  );

  const handleToggleHeaderPlay = useCallback(() => {
    if (isPlaying) {
      stopAllMedia();
      return;
    }

    stopBhajanMusic();
    if (openFolder && FOLDER_PLAYABLE.has(openFolder)) {
      const folderQueue = buildFolderQueue(openFolder);
      const startAt = getFolderStartIndex(openFolder, folderQueue);
      setPlayScope('folder');
      start(folderQueue, startAt, () => setPlayScope(null), { loop: false });
    } else if (!openFolder) {
      setPlayScope('full');
      start(buildFullAppQueue(), 0, () => setPlayScope(null), { loop: true });
    }
  }, [
    isPlaying,
    openFolder,
    stopAllMedia,
    buildFolderQueue,
    getFolderStartIndex,
    start,
    buildFullAppQueue,
  ]);

  const handleSkipNextFolder = useCallback(() => {
    const queue = buildFullAppQueue();
    const curIdx = openFolder ? FOLDERS.findIndex((f) => f.id === openFolder) : -1;
    const nextFolder = FOLDERS[(curIdx + 1) % FOLDERS.length];
    const startAt = Math.max(
      0,
      queue.findIndex((item) => item.id === `intro-${nextFolder.id}`)
    );
    stopBhajanMusic();
    setPlayScope('full');
    start(queue, startAt, () => setPlayScope(null), { loop: true });
  }, [buildFullAppQueue, openFolder, start]);

  const handleToggleLang = useCallback(
    (next: Lang) => {
      if (next === lang) return;
      stopAllMedia();
      setLang(next);
      playChime('tap');
      try {
        localStorage.setItem(LANG_KEY, next);
      } catch {
        // Ignore storage errors
      }
    },
    [lang, stopAllMedia]
  );

  const handleOpenFolder = useCallback(
    (id: FolderId) => {
      stopAllMedia();
      playChime('tap');
      setOpenFolder(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [stopAllMedia]
  );

  const handleBackHome = useCallback(() => {
    stopAllMedia();
    playChime('tap');
    setOpenFolder(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stopAllMedia]);

  const currentIdx = openFolder ? FOLDERS.findIndex((f) => f.id === openFolder) : -1;
  const currentMeta = currentIdx >= 0 ? FOLDERS[currentIdx] : undefined;
  const currentNumber = currentIdx >= 0 ? currentIdx + 1 : null;
  const showFolderPlay = openFolder ? FOLDER_PLAYABLE.has(openFolder) : false;

  return (
    <div className="nanhi-bg flex min-h-screen flex-col text-[#2b2140]">
      {eyeProtect && <div className="eye-protect-overlay" aria-hidden="true" />}
      <Header
        lang={lang}
        onToggleLang={handleToggleLang}
        eyeProtect={eyeProtect}
        onToggleEyeProtect={() => {
          playChime('tap');
          setEyeProtect((prev) => !prev);
        }}
        activeFolderTitle={
          currentMeta && currentNumber
            ? isHi
              ? `फ़ोल्डर ${currentNumber}: ${currentMeta.title.hi}`
              : `Folder ${currentNumber}: ${currentMeta.title.en}`
            : undefined
        }
        onBack={openFolder ? handleBackHome : undefined}
        isAutoPlaying={isPlaying}
        onToggleFullPlay={handleToggleHeaderPlay}
        hidePlay={!isPlaying && Boolean(openFolder && !showFolderPlay)}
        stopLabel={
          playScope === 'full'
            ? { en: 'Stop All', hi: 'पूरा रोकें' }
            : { en: 'Stop', hi: 'रोकें' }
        }
        playLabel={
          openFolder && currentNumber
            ? {
                en: `Play Folder ${currentNumber}`,
                hi: `फ़ोल्डर ${currentNumber} सुनें`,
                shortEn: `Play ${currentNumber}`,
                shortHi: `सुनें ${currentNumber}`,
              }
            : {
                en: `Play All (1–${FOLDERS.length})`,
                hi: `सब सुनें (1–${FOLDERS.length})`,
                shortEn: `Play 1–${FOLDERS.length}`,
                shortHi: `1–${FOLDERS.length}`,
              }
        }
      />

      {playScope === 'full' && isPlaying && currentMeta && currentNumber && (
        <div className="sticky top-[60px] z-30 border-b border-emerald-200 bg-gradient-to-r from-emerald-50 via-teal-50 to-purple-50 px-3 py-2 shadow-sm sm:px-6">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2 text-xs font-bold text-emerald-900 sm:text-sm">
              <Volume2 className="h-4 w-4 shrink-0 animate-pulse text-emerald-600" aria-hidden="true" />
              <span className="truncate">
                {isHi
                  ? `नॉन-स्टॉप चल रहा है • फ़ोल्डर ${currentNumber}/${FOLDERS.length}: ${currentMeta.title.hi}`
                  : `Nonstop Play • Folder ${currentNumber}/${FOLDERS.length}: ${currentMeta.title.en}`}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={handleSkipNextFolder}
                className="btn-3d btn-white px-2.5 py-1 text-xs sm:px-3"
              >
                <SkipForward className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{isHi ? 'अगला फ़ोल्डर' : 'Next Folder'}</span>
              </button>
              <button
                type="button"
                onClick={stopAllMedia}
                className="btn-3d btn-rose px-2.5 py-1 text-xs sm:px-3"
              >
                <Square className="h-3 w-3 fill-current shrink-0" aria-hidden="true" />
                <span>{isHi ? 'रोकें' : 'Stop'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {!openFolder ? (
          <div className="space-y-7">
            {/* Clean Home Title + Cute Fairy Illustration directly below */}
            <div className="flex flex-col items-center gap-4 text-center">
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#2b2140] sm:text-5xl [text-wrap:balance]">
                {isHi ? 'खेल-खेल में प्यारी सीख' : 'Little Steps, Big Learning'}
              </h1>
              <div className="w-full max-w-md overflow-hidden rounded-[2rem] border-4 border-white bg-[#f3e8ff] shadow-[0_12px_0_0_#e9d5ff,0_22px_36px_-14px_rgba(124,58,237,0.28)] sm:max-w-lg">
                <SafeImage
                  src="/src/assets/images/hero_fairy_cloud_1798093798266.jpg"
                  alt={isHi ? 'प्यारी परी' : 'Smiling fairy reading on a cloud'}
                  className="aspect-[16/10] w-full object-cover"
                  aspectClass="aspect-[16/10]"
                />
              </div>
            </div>

            {/* Total Folders Count Heading */}
            <div className="flex items-center justify-between gap-2 px-1">
              <h2 className="font-display text-lg font-bold text-[#2b2140] sm:text-xl">
                {isHi ? `कुल ${FOLDERS.length} फ़ोल्डर` : `Total ${FOLDERS.length} Folders`}
              </h2>
              <span className="rounded-xl border border-purple-200 bg-white/90 px-3 py-1 font-display text-xs font-bold text-purple-700 shadow-sm sm:text-sm tabular-nums">
                {isHi ? `फ़ोल्डर 1 से ${FOLDERS.length}` : `Folders 1–${FOLDERS.length}`}
              </span>
            </div>

            {/* Clean Side-by-Side Numbered Folders Grid */}
            <section
              aria-label={isHi ? 'मुख्य फ़ोल्डर' : 'App folders'}
              className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4"
            >
              {FOLDERS.map((folder, idx) => (
                <button
                  key={folder.id}
                  type="button"
                  onClick={() => handleOpenFolder(folder.id)}
                  style={{
                    backgroundColor: folder.tintBg,
                    ['--card-lip' as string]: folder.lipColor,
                  }}
                  className="card-3d card-3d-hover group relative flex h-full flex-col overflow-hidden p-3 text-left cursor-pointer sm:p-3.5"
                >
                  {/* Crisp 3D Folder Number Badge */}
                  <span
                    className="absolute left-5 top-5 z-10 flex h-8 w-8 items-center justify-center rounded-xl border-2 border-white font-display text-sm font-bold text-white shadow-md tabular-nums"
                    style={{ backgroundColor: folder.accent }}
                    aria-label={isHi ? `फ़ोल्डर ${idx + 1}` : `Folder ${idx + 1}`}
                  >
                    {idx + 1}
                  </span>

                  <div className="overflow-hidden rounded-2xl bg-white">
                    <SafeImage
                      src={folder.cover}
                      alt={isHi ? folder.title.hi : folder.title.en}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <h2
                    className="mt-3 font-display text-base font-bold sm:text-lg"
                    style={{ color: folder.accent }}
                  >
                    {idx + 1}. {isHi ? folder.title.hi : folder.title.en}
                  </h2>
                  <p className="mt-0.5 text-xs font-medium leading-snug text-[#5c4f73]">
                    {isHi ? folder.subtitle.hi : folder.subtitle.en}
                  </p>
                </button>
              ))}
            </section>
          </div>
        ) : (
          <div className="space-y-5">
            {currentMeta && currentNumber && (
              <h2
                className="font-display text-2xl font-bold md:hidden"
                style={{ color: currentMeta.accent }}
              >
                {isHi
                  ? `फ़ोल्डर ${currentNumber}: ${currentMeta.title.hi}`
                  : `Folder ${currentNumber}: ${currentMeta.title.en}`}
              </h2>
            )}

            {openFolder === 'kids-world' && (
              <KidsWorldFolder
                lang={lang}
                tab={kwTab}
                onTabChange={setKwTab}
                activeId={activeId}
                onSpeakOne={speakOne}
                onStopAll={stopAllMedia}
              />
            )}
            {openFolder === 'hindi-basics' && (
              <HindiBasicsFolder
                lang={lang}
                tab={hindiTab}
                onTabChange={setHindiTab}
                activeId={activeId}
                onSpeakOne={speakOne}
              />
            )}
            {openFolder === 'english-az' && (
              <EnglishAzFolder lang={lang} activeId={activeId} onSpeakOne={speakOne} />
            )}
            {openFolder === 'numbers-tables' && (
              <NumbersTablesFolder
                lang={lang}
                tab={numTab}
                onTabChange={setNumTab}
                tableNum={tableNum}
                onTableNumChange={setTableNum}
                activeId={activeId}
                onSpeakOne={speakOne}
              />
            )}
            {openFolder === 'maths-game' && <MathsGameFolder lang={lang} />}
            {openFolder === 'india-symbols' && (
              <IndiaSymbolsFolder
                lang={lang}
                tab={indiaTab}
                onTabChange={setIndiaTab}
                activeId={activeId}
                onSpeakOne={speakOne}
              />
            )}
            {openFolder === 'body-safety' && (
              <BodySafetyFolder
                lang={lang}
                tab={bodyTab}
                onTabChange={setBodyTab}
                activeId={activeId}
                onSpeakOne={speakOne}
              />
            )}
            {openFolder === 'helpers' && (
              <HelpersFolder lang={lang} activeId={activeId} onSpeakOne={speakOne} />
            )}
            {openFolder === 'writing-pad' && <WritingPadFolder lang={lang} />}
            {openFolder === 'world-flags' && (
              <WorldFlagsFolder
                lang={lang}
                tab={worldTab}
                onTabChange={setWorldTab}
                activeId={activeId}
                onSpeakOne={speakOne}
              />
            )}
            {openFolder === 'nature-world' && (
              <NatureWorldFolder
                lang={lang}
                tab={natureTab}
                onTabChange={setNatureTab}
                activeId={activeId}
                onSpeakOne={speakOne}
              />
            )}
            {openFolder === 'animals-homes' && (
              <AnimalsHomesFolder lang={lang} activeId={activeId} onSpeakOne={speakOne} />
            )}
            {openFolder === 'science-weather' && (
              <ScienceWeatherFolder
                lang={lang}
                tab={scienceTab}
                onTabChange={setScienceTab}
                activeId={activeId}
                onSpeakOne={speakOne}
              />
            )}
            {openFolder === 'safety-transport' && (
              <SafetyTransportFolder
                lang={lang}
                tab={safetyTransportTab}
                onTabChange={setSafetyTransportTab}
                activeId={activeId}
                onSpeakOne={speakOne}
              />
            )}
            {openFolder === 'scanner' && (
              <ScannerFolder
                lang={lang}
                onSpeakOne={speakOne}
                suppressStopOnUnmount={playScope === 'full'}
              />
            )}
            {openFolder === 'parent' && (
              <ParentZoneFolder
                lang={lang}
                category={parentCat}
                onCategoryChange={setParentCat}
                activeId={activeId}
                onSpeakOne={speakOne}
              />
            )}
            {openFolder === 'copy-cat' && (
              <CopyCatFolder lang={lang} suppressAutoStart={playScope === 'full'} />
            )}
          </div>
        )}
      </main>

      <footer className="mt-8 border-t border-pink-200/70 bg-white/60 py-4 text-center text-xs font-medium text-[#675b7c]">
        {isHi ? 'नन्ही उड़ान' : 'Nanhi Udaan'}
      </footer>
    </div>
  );
}
