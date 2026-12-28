import type { BilingualText } from '../types';

export interface WorldFlagItem {
  id: string;
  flag: string;
  country: BilingualText;
  capital: BilingualText;
  continent: BilingualText;
  fact: BilingualText;
  bg: string;
}

export interface ContinentItem {
  id: string;
  rank: number;
  icon: string;
  name: BilingualText;
  nickname: BilingualText;
  fact: BilingualText;
  countriesCount: string;
  bg: string;
  lip: string;
}

export interface OceanItem {
  id: string;
  rank: number;
  icon: string;
  name: BilingualText;
  sizeNote: BilingualText;
  fact: BilingualText;
  bg: string;
  lip: string;
}

export const WORLD_FLAGS: WorldFlagItem[] = [
  { id: 'flag-india', flag: '🇮🇳', country: { en: 'India', hi: 'भारत' }, capital: { en: 'New Delhi', hi: 'नई दिल्ली' }, continent: { en: 'Asia', hi: 'एशिया' }, fact: { en: 'Our beloved country! Saffron for courage, white for peace, green for growth, and blue Ashoka Chakra.', hi: 'हमारा प्यारा देश! केसरिया साहस, सफेद शांति, हरा समृद्धि और नीला अशोक चक्र।' }, bg: '#fff7ed' },
  { id: 'flag-nepal', flag: '🇳🇵', country: { en: 'Nepal', hi: 'नेपाल' }, capital: { en: 'Kathmandu', hi: 'काठमांडू' }, continent: { en: 'Asia', hi: 'एशिया' }, fact: { en: 'The only country in the world with a double-triangle shaped flag and home to Mount Everest.', hi: 'दुनिया का एकमात्र देश जिसका झंडा तिकोना है और जहाँ माउंट एवरेस्ट है।' }, bg: '#fff1f2' },
  { id: 'flag-usa', flag: '🇺🇸', country: { en: 'United States (USA)', hi: 'अमेरिका' }, capital: { en: 'Washington, D.C.', hi: 'वाशिंगटन डी.सी.' }, continent: { en: 'North America', hi: 'उत्तरी अमेरिका' }, fact: { en: 'Has 50 stars for 50 states and 13 red and white stripes.', hi: 'इसमें 50 राज्यों के लिए 50 तारे और 13 लाल-सफेद धारियाँ हैं।' }, bg: '#eff6ff' },
  { id: 'flag-uk', flag: '🇬🇧', country: { en: 'United Kingdom (UK)', hi: 'यूनाइटेड किंगडम (ब्रिटेन)' }, capital: { en: 'London', hi: 'लंदन' }, continent: { en: 'Europe', hi: 'यूरोप' }, fact: { en: 'Its flag is called the Union Jack with red, white, and blue crosses.', hi: 'इसके झंडे को यूनियन जैक कहते हैं जो लाल, सफेद और नीली रेखाओं से बना है।' }, bg: '#eef2ff' },
  { id: 'flag-japan', flag: '🇯🇵', country: { en: 'Japan', hi: 'जापान' }, capital: { en: 'Tokyo', hi: 'टोक्यो' }, continent: { en: 'Asia', hi: 'एशिया' }, fact: { en: 'Called the Land of the Rising Sun. The red circle shows the bright morning sun.', hi: 'इसे उगते सूरज का देश कहते हैं। लाल गोला सुबह के सूरज को दिखाता है।' }, bg: '#fef2f2' },
  { id: 'flag-france', flag: '🇫🇷', country: { en: 'France', hi: 'फ़्रांस' }, capital: { en: 'Paris', hi: 'पेरिस' }, continent: { en: 'Europe', hi: 'यूरोप' }, fact: { en: 'Three vertical stripes: blue, white, and red. Home to the famous Eiffel Tower.', hi: 'नीली, सफेद और लाल खड़ी धारियाँ। यहाँ प्रसिद्ध एफिल टॉवर है।' }, bg: '#f0f9ff' },
  { id: 'flag-germany', flag: '🇩🇪', country: { en: 'Germany', hi: 'जर्मनी' }, capital: { en: 'Berlin', hi: 'बर्लिन' }, continent: { en: 'Europe', hi: 'यूरोप' }, fact: { en: 'Has three horizontal stripes of black, red, and golden yellow.', hi: 'इसमें काली, लाल और सुनहरी पीली तीन आड़ी धारियाँ हैं।' }, bg: '#fefce8' },
  { id: 'flag-canada', flag: '🇨🇦', country: { en: 'Canada', hi: 'कनाडा' }, capital: { en: 'Ottawa', hi: 'ओटावा' }, continent: { en: 'North America', hi: 'उत्तरी अमेरिका' }, fact: { en: 'Shows a bright red maple leaf in the center, a symbol of its vast forests.', hi: 'बीच में लाल मेपल का पत्ता है जो इसके हरे-भरे जंगलों की पहचान है।' }, bg: '#fff1f2' },
  { id: 'flag-australia', flag: '🇦🇺', country: { en: 'Australia', hi: 'ऑस्ट्रेलिया' }, capital: { en: 'Canberra', hi: 'कैनबरा' }, continent: { en: 'Australia', hi: 'ऑस्ट्रेलिया' }, fact: { en: 'Both a country and a continent! Famous for cute kangaroos and koalas.', hi: 'यह एक देश और महाद्वीप दोनों है! कंगारू और कोआला के लिए प्रसिद्ध है।' }, bg: '#eef2ff' },
  { id: 'flag-brazil', flag: '🇧🇷', country: { en: 'Brazil', hi: 'ब्राज़ील' }, capital: { en: 'Brasília', hi: 'ब्रासीलिया' }, continent: { en: 'South America', hi: 'दक्षिण अमेरिका' }, fact: { en: 'Green for the Amazon rainforest, yellow for gold, and a starry blue globe.', hi: 'हरा अमेज़न जंगल, पीला सोना और नीला गोला तारों भरे आकाश का प्रतीक है।' }, bg: '#ecfdf5' },
  { id: 'flag-russia', flag: '🇷🇺', country: { en: 'Russia', hi: 'रूस' }, capital: { en: 'Moscow', hi: 'मॉस्को' }, continent: { en: 'Europe / Asia', hi: 'यूरोप / एशिया' }, fact: { en: 'The biggest country in the world by land area, with white, blue, and red stripes.', hi: 'क्षेत्रफल के हिसाब से दुनिया का सबसे बड़ा देश। सफेद, नीली और लाल धारियाँ।' }, bg: '#f0f9ff' },
  { id: 'flag-china', flag: '🇨🇳', country: { en: 'China', hi: 'चीन' }, capital: { en: 'Beijing', hi: 'बीजिंग' }, continent: { en: 'Asia', hi: 'एशिया' }, fact: { en: 'Red flag with five golden stars. Home to the Great Wall and giant pandas.', hi: 'लाल झंडे पर पाँच सुनहरे तारे। यहाँ चीन की दीवार और प्यारे पांडा हैं।' }, bg: '#fef2f2' },
  { id: 'flag-srilanka', flag: '🇱🇰', country: { en: 'Sri Lanka', hi: 'श्रीलंका' }, capital: { en: 'Sri Jayawardenepura Kotte', hi: 'श्री जयवर्धनेपुरा कोट्टे' }, continent: { en: 'Asia', hi: 'एशिया' }, fact: { en: 'India’s southern island neighbour with a golden lion on its flag.', hi: 'भारत का दक्षिणी पड़ोसी द्वीप देश जिसके झंडे पर सुनहरा शेर है।' }, bg: '#fffbeb' },
  { id: 'flag-bangladesh', flag: '🇧🇩', country: { en: 'Bangladesh', hi: 'बांग्लादेश' }, capital: { en: 'Dhaka', hi: 'ढाका' }, continent: { en: 'Asia', hi: 'एशिया' }, fact: { en: 'Deep green field representing greenery with a bright red circle for the rising sun.', hi: 'हरा रंग हरियाली और लाल गोला उगते सूरज को दर्शाता है।' }, bg: '#ecfdf5' },
  { id: 'flag-uae', flag: '🇦🇪', country: { en: 'United Arab Emirates (UAE)', hi: 'संयुक्त अरब अमीरात (UAE)' }, capital: { en: 'Abu Dhabi', hi: 'अबू धाबी' }, continent: { en: 'Asia', hi: 'एशिया' }, fact: { en: 'Famous for Dubai and the world’s tallest building, Burj Khalifa.', hi: 'दुबई और दुनिया की सबसे ऊँची इमारत बुर्ज ख़लीफ़ा के लिए प्रसिद्ध।' }, bg: '#f0fdf4' },
  { id: 'flag-sa', flag: '🇿🇦', country: { en: 'South Africa', hi: 'दक्षिण अफ़्रीका' }, capital: { en: 'Pretoria', hi: 'प्रिटोरिया' }, continent: { en: 'Africa', hi: 'अफ़्रीका' }, fact: { en: 'Has six bright colours in its flag showing unity and diversity.', hi: 'इसके झंडे में छह चमकदार रंग हैं जो एकता और विविधता दिखाते हैं।' }, bg: '#f5f3ff' },
];

export const CONTINENTS: ContinentItem[] = [
  { id: 'cont-asia', rank: 1, icon: '🌏', name: { en: 'Asia', hi: 'एशिया महाद्वीप' }, nickname: { en: 'Largest Continent', hi: 'सबसे बड़ा महाद्वीप' }, fact: { en: 'India lives in Asia! It has the highest mountain Mount Everest and the most people.', hi: 'हमारा भारत एशिया में है! यहाँ सबसे ऊँचा पर्वत माउंट एवरेस्ट है।' }, countriesCount: '48', bg: '#fff7ed', lip: '#fed7aa' },
  { id: 'cont-africa', rank: 2, icon: '🌍', name: { en: 'Africa', hi: 'अफ़्रीका महाद्वीप' }, nickname: { en: 'Second Largest', hi: 'दूसरा सबसे बड़ा' }, fact: { en: 'Home to lions, giraffes, zebras, the Sahara desert, and the long Nile river.', hi: 'यहाँ शेर, जिराफ़, ज़ेब्रा, सहारा मरुस्थल और लंबी नील नदी है।' }, countriesCount: '54', bg: '#fefce8', lip: '#fde68a' },
  { id: 'cont-na', rank: 3, icon: '🌎', name: { en: 'North America', hi: 'उत्तरी अमेरिका' }, nickname: { en: 'Third Largest', hi: 'तीसरा सबसे बड़ा' }, fact: { en: 'Includes USA, Canada, and Mexico. Famous for Niagara Falls and tall skyscrapers.', hi: 'इसमें अमेरिका, कनाडा और मेक्सिको आते हैं। नियाग्रा फ़ॉल बहुत प्रसिद्ध है।' }, countriesCount: '23', bg: '#eff6ff', lip: '#bfdbfe' },
  { id: 'cont-sa', rank: 4, icon: '🦜', name: { en: 'South America', hi: 'दक्षिण अमेरिका' }, nickname: { en: 'Fourth Largest', hi: 'चौथा सबसे बड़ा' }, fact: { en: 'Home to the huge Amazon rainforest, Andes mountains, and colourful toucans.', hi: 'यहाँ घना अमेज़न जंगल, एंडीज़ पर्वत और रंगीन पक्षी मिलते हैं।' }, countriesCount: '12', bg: '#ecfdf5', lip: '#a7f3d0' },
  { id: 'cont-antarctica', rank: 5, icon: '🐧', name: { en: 'Antarctica', hi: 'अंटार्कटिका' }, nickname: { en: 'Icy Frozen Continent', hi: 'बर्फ़ से ढका महाद्वीप' }, fact: { en: 'The coldest place on Earth! Penguins live here and scientists visit for research.', hi: 'धरती की सबसे ठंडी जगह! यहाँ प्यारे पेंगुइन रहते हैं और वैज्ञानिक शोध करते हैं।' }, countriesCount: '0', bg: '#f0f9ff', lip: '#bae6fd' },
  { id: 'cont-europe', rank: 6, icon: '🏰', name: { en: 'Europe', hi: 'यूरोप महाद्वीप' }, nickname: { en: 'Sixth Largest', hi: 'छठा सबसे बड़ा' }, fact: { en: 'Famous for fairy-tale castles, Eiffel Tower, Colosseum, and fast trains.', hi: 'यहाँ खूबसूरत किले, एफिल टॉवर, कोलोसियम और तेज़ ट्रेनें हैं।' }, countriesCount: '44', bg: '#f5f3ff', lip: '#ddd6fe' },
  { id: 'cont-australia', rank: 7, icon: '🦘', name: { en: 'Australia (Oceania)', hi: 'ऑस्ट्रेलिया महाद्वीप' }, nickname: { en: 'Smallest Continent', hi: 'सबसे छोटा महाद्वीप' }, fact: { en: 'Known as the Island Continent! Home to kangaroos, koalas, and the Great Barrier Reef.', hi: 'इसे द्वीप महाद्वीप भी कहते हैं! यहाँ कंगारू, कोआला और कोरल रीफ़ मिलते हैं।' }, countriesCount: '14', bg: '#fdf2f8', lip: '#fbcfe8' },
];

export const OCEANS: OceanItem[] = [
  { id: 'ocean-pacific', rank: 1, icon: '🌊', name: { en: 'Pacific Ocean', hi: 'प्रशांत महासागर' }, sizeNote: { en: 'Largest & Deepest Ocean', hi: 'सबसे बड़ा और गहरा महासागर' }, fact: { en: 'Covers one-third of Earth! Mariana Trench, the deepest point on Earth, is here.', hi: 'यह धरती का लगभग एक-तिहाई हिस्सा ढकता है। सबसे गहरा स्थान मारियाना ट्रेंच यहीं है।' }, bg: '#eff6ff', lip: '#bfdbfe' },
  { id: 'ocean-atlantic', rank: 2, icon: '🚢', name: { en: 'Atlantic Ocean', hi: 'अटलांटिक महासागर' }, sizeNote: { en: 'Second Largest Ocean', hi: 'दूसरा सबसे बड़ा महासागर' }, fact: { en: 'Shaped like the letter S between the Americas, Europe, and Africa.', hi: 'यह अमेरिका, यूरोप और अफ़्रीका के बीच अंग्रेज़ी के S अक्षर जैसा फैला है।' }, bg: '#eef2ff', lip: '#c7d2fe' },
  { id: 'ocean-indian', rank: 3, icon: '🐬', name: { en: 'Indian Ocean', hi: 'हिंद महासागर' }, sizeNote: { en: 'Named After India!', hi: 'भारत के नाम पर रखा गया!' }, fact: { en: 'The only ocean named after a country—our India! Warm water with rich sea life.', hi: 'दुनिया का एकमात्र महासागर जिसका नाम हमारे देश भारत (हिंद) के नाम पर है।' }, bg: '#fff7ed', lip: '#fed7aa' },
  { id: 'ocean-southern', rank: 4, icon: '🧊', name: { en: 'Southern Ocean', hi: 'दक्षिणी महासागर' }, sizeNote: { en: 'Surrounds Antarctica', hi: 'अंटार्कटिका के चारों ओर' }, fact: { en: 'Very cold ocean filled with floating icebergs, whales, and playful penguins.', hi: 'अंटार्कटिका को घेरने वाला बहुत ठंडा महासागर जहाँ व्हेल और पेंगुइन रहते हैं।' }, bg: '#ecfeff', lip: '#a5f3fc' },
  { id: 'ocean-arctic', rank: 5, icon: '🐻‍❄️', name: { en: 'Arctic Ocean', hi: 'आर्कटिक महासागर' }, sizeNote: { en: 'Smallest & Coldest Ocean', hi: 'सबसे छोटा और बर्फीला' }, fact: { en: 'At the North Pole! Covered in sea ice where fluffy polar bears walk.', hi: 'उत्तरी ध्रुव पर स्थित सबसे छोटा महासागर जहाँ सफेद ध्रुवीय भालू रहते हैं।' }, bg: '#f0f9ff', lip: '#bae6fd' },
];
