import type { BilingualText } from '../types';

export interface SimpleFactCard {
  id: string;
  icon: string;
  title: BilingualText;
  subtitle?: BilingualText;
  desc: BilingualText;
  bg: string;
  lip: string;
}

export const DAY_NIGHT: SimpleFactCard[] = [
  { id: 'dn-morning', icon: '🌅', title: { en: 'Morning', hi: 'सुबह (प्रातः)' }, subtitle: { en: 'Sunrise in the East', hi: 'सूरज पूर्व से उगता है' }, desc: { en: 'Birds sing, flowers bloom, we wake up, brush teeth, and greet elders.', hi: 'चिड़िया गाती हैं, फूल खिलते हैं। हम उठते हैं, ब्रश करते हैं और नमस्ते कहते हैं।' }, bg: '#fff7ed', lip: '#fed7aa' },
  { id: 'dn-noon', icon: '☀️', title: { en: 'Noon / Midday', hi: 'दोपहर (मध्याह्न)' }, subtitle: { en: 'Sun is high above', hi: 'सूरज सिर के ठीक ऊपर' }, desc: { en: 'Brightest and warmest time of the day. We eat healthy lunch and drink water.', hi: 'दिन का सबसे रोशन और गर्म समय। हम दोपहर का भोजन खाते और पानी पीते हैं।' }, bg: '#fefce8', lip: '#fde047' },
  { id: 'dn-afternoon', icon: '🌤️', title: { en: 'Afternoon', hi: 'तीसरा पहर (अपराह्न)' }, subtitle: { en: 'Warm gentle sunshine', hi: 'हल्की मीठी धूप' }, desc: { en: 'Good time for study, drawing, and relaxing indoors.', hi: 'पढ़ाई करने, चित्र बनाने और आराम करने का अच्छा समय।' }, bg: '#f0f9ff', lip: '#bae6fd' },
  { id: 'dn-evening', icon: '🌇', title: { en: 'Evening', hi: 'शाम (संध्या)' }, subtitle: { en: 'Sunset in the West', hi: 'सूरज पश्चिम में डूबता है' }, desc: { en: 'The sky turns orange and pink. Kids play outside and birds return to nests.', hi: 'आसमान नारंगी-गुलाबी होता है। बच्चे खेलते हैं और पक्षी घोंसले में लौटते हैं।' }, bg: '#fff1f2', lip: '#fecdd3' },
  { id: 'dn-night', icon: '🌙', title: { en: 'Night', hi: 'रात (रात्रि)' }, subtitle: { en: 'Moon & Twinkling Stars', hi: 'चाँद और चमकते तारे' }, desc: { en: 'Earth turns away from the sun. We eat dinner, listen to a story, and sleep peacefully.', hi: 'धरती का यह भाग सूरज से दूर होता है। हम कहानी सुनकर चैन से सोते हैं।' }, bg: '#eef2ff', lip: '#c7d2fe' },
  { id: 'dn-cycle', icon: '🌍', title: { en: 'How Day & Night Happen', hi: 'दिन और रात कैसे होते हैं?' }, subtitle: { en: 'Earth spins in 24 hours', hi: 'धरती 24 घंटे में एक चक्कर लगाती है' }, desc: { en: 'The side facing the Sun has Day. The side away from the Sun has Night.', hi: 'धरती का जो भाग सूरज के सामने होता है वहाँ दिन और दूसरी तरफ़ रात होती है।' }, bg: '#ecfdf5', lip: '#a7f3d0' },
];

export const SEASONS: SimpleFactCard[] = [
  { id: 'sea-spring', icon: '🌸', title: { en: 'Spring', hi: 'वसंत ऋतु' }, subtitle: { en: 'Queen of Seasons', hi: 'ऋतुओं की रानी' }, desc: { en: 'Colourful flowers bloom, butterflies dance, and weather feels pleasant.', hi: 'रंग-बिरंगे फूल खिलते हैं, तितलियाँ उड़ती हैं और मौसम सुहावना रहता है।' }, bg: '#fdf2f8', lip: '#fbcfe8' },
  { id: 'sea-summer', icon: '☀️', title: { en: 'Summer', hi: 'ग्रीष्म ऋतु (गर्मी)' }, subtitle: { en: 'Bright & Hot', hi: 'तेज़ धूप और गर्मी' }, desc: { en: 'We wear light cotton clothes, drink water, and enjoy sweet mangoes.', hi: 'हम सूती हल्के कपड़े पहनते हैं, खूब पानी पीते हैं और मीठे आम खाते हैं।' }, bg: '#fffbeb', lip: '#fde68a' },
  { id: 'sea-monsoon', icon: '🌧️', title: { en: 'Rainy / Monsoon', hi: 'वर्षा ऋतु (बारिश)' }, subtitle: { en: 'Raindrops & Rainbows', hi: 'बारिश और इंद्रधनुष' }, desc: { en: 'Peacocks dance, trees turn green, and we carry umbrellas and raincoats.', hi: 'मोर नाचते हैं, पेड़ हरे होते हैं और हम छाता व रेनकोट पहनते हैं।' }, bg: '#ecfeff', lip: '#a5f3fc' },
  { id: 'sea-autumn', icon: '🍂', title: { en: 'Autumn', hi: 'शरद ऋतु (पतझड़)' }, subtitle: { en: 'Golden Falling Leaves', hi: 'सुनहरे झड़ते पत्ते' }, desc: { en: 'Cool breeze blows, golden leaves fall, and festive skies shine clear.', hi: 'ठंडी हवा चलती है, सूखे पत्ते झड़ते हैं और आसमान साफ-सुंदर दिखता है।' }, bg: '#fff7ed', lip: '#fed7aa' },
  { id: 'sea-winter', icon: '❄️', title: { en: 'Winter', hi: 'शिशिर / हेमंत ऋतु (सर्दी)' }, subtitle: { en: 'Chilly & Cozy', hi: 'ठंड और गरम कपड़े' }, desc: { en: 'We wear woollen sweaters, caps, and socks and sip warm milk and soup.', hi: 'हम ऊनी स्वेटर, टोपी व मोजे पहनते हैं और गरम दूध व सूप पीते हैं।' }, bg: '#eff6ff', lip: '#bfdbfe' },
];

export const ELEMENTS_FIVE: SimpleFactCard[] = [
  { id: 'el-fire', icon: '🔥', title: { en: 'Fire (Agni)', hi: 'आग (अग्नि)' }, subtitle: { en: 'Gives warmth & light', hi: 'गर्मी और रोशनी देती है' }, desc: { en: 'Helps cook food and warms us, but kids should always stay safe away from fire.', hi: 'भोजन पकाने और उजाले के काम आती है। बच्चे हमेशा आग से सुरक्षित दूरी रखें।' }, bg: '#fff1f2', lip: '#fecdd3' },
  { id: 'el-water', icon: '💧', title: { en: 'Water (Jal)', hi: 'पानी (जल)' }, subtitle: { en: 'Water is Life!', hi: 'जल ही जीवन है!' }, desc: { en: 'We drink, bathe, and water plants with it. Always close the tap to save water.', hi: 'पीने, नहाने और पौधों के लिए ज़रूरी। हमेशा नल बंद करके पानी बचाएँ।' }, bg: '#ecfeff', lip: '#a5f3fc' },
  { id: 'el-air', icon: '💨', title: { en: 'Air (Vayu)', hi: 'हवा (वायु)' }, subtitle: { en: 'All around us', hi: 'हमारे चारों ओर है' }, desc: { en: 'We cannot see air, but we feel it when wind blows. Every living thing breathes air.', hi: 'हवा दिखती नहीं पर महसूस होती है। हर जीवित प्राणी हवा में साँस लेता है।' }, bg: '#f0f9ff', lip: '#bae6fd' },
  { id: 'el-earth', icon: '🌍', title: { en: 'Earth (Prithvi)', hi: 'धरती (पृथ्वी)' }, subtitle: { en: 'Our Green Home', hi: 'हमारा हरा-भरा घर' }, desc: { en: 'Soil grows our fruits, grains, and trees. Keep Earth clean—never throw litter.', hi: 'मिट्टी हमें फल, अनाज और पेड़ देती है। धरती को साफ रखें, कचरा न फैलाएँ।' }, bg: '#ecfdf5', lip: '#a7f3d0' },
  { id: 'el-sky', icon: '🌌', title: { en: 'Sky (Aakash)', hi: 'आकाश (गगन)' }, subtitle: { en: 'Sun, Clouds & Stars', hi: 'सूरज, बादल और तारे' }, desc: { en: 'The vast blue dome above us holding clouds, rainbows, sun, moon, and stars.', hi: 'हमारे ऊपर फैला विशाल नीला आकाश जिसमें बादल, सूरज, चाँद और तारे होते हैं।' }, bg: '#eef2ff', lip: '#c7d2fe' },
];

export const TASTES_SIX: SimpleFactCard[] = [
  { id: 'taste-sweet', icon: '🍯', title: { en: 'Sweet', hi: 'मीठा (मधुर)' }, subtitle: { en: 'Honey, Mango, Laddoo', hi: 'शहद, आम, लड्डू' }, desc: { en: 'Tastes yummy and sweet like ripe mangoes, milk, jaggery, and kheer.', hi: 'पके आम, दूध, गुड़, शहद और खीर जैसा प्यारा मीठा स्वाद।' }, bg: '#fffbeb', lip: '#fde68a' },
  { id: 'taste-sour', icon: '🍋', title: { en: 'Sour', hi: 'खट्टा (अम्ल)' }, subtitle: { en: 'Lemon, Tamarind, Curd', hi: 'नींबू, इमली, दही' }, desc: { en: 'Tangy zippy taste that makes your cheeks scrunch like lemon and raw mango.', hi: 'नींबू, इमली और कच्चे आम जैसा चटपटा खट्टा स्वाद।' }, bg: '#fefce8', lip: '#fde047' },
  { id: 'taste-salty', icon: '🧂', title: { en: 'Salty', hi: 'नमकीन (लवण)' }, subtitle: { en: 'Salt, Soup, Roasted Corn', hi: 'नमक, सूप, भुट्टा' }, desc: { en: 'Gives balanced yummy flavour to vegetables, dal, and warm soup.', hi: 'दाल, सब्ज़ी और सूप को स्वादिष्ट बनाने वाला नमकीन स्वाद।' }, bg: '#f0f9ff', lip: '#bae6fd' },
  { id: 'taste-bitter', icon: '🥒', title: { en: 'Bitter', hi: 'कड़वा (तिक्त)' }, subtitle: { en: 'Bitter Gourd, Neem', hi: 'करेला, नीम' }, desc: { en: 'Strong taste like karela and neem leaves, super helpful for staying healthy.', hi: 'करेले और नीम जैसा कड़वा स्वाद, पर यह सेहत के लिए बहुत फायदेमंद है।' }, bg: '#ecfdf5', lip: '#a7f3d0' },
  { id: 'taste-spicy', icon: '🌶️', title: { en: 'Spicy / Pungent', hi: 'तीखा (कटु)' }, subtitle: { en: 'Chilli, Ginger, Pepper', hi: 'मिर्च, अदरक, काली मिर्च' }, desc: { en: 'Warm tingly taste found in ginger, black pepper, and red chilli.', hi: 'अदरक, काली मिर्च और मिर्च जैसा गर्म तीखा स्वाद।' }, bg: '#fff1f2', lip: '#fecdd3' },
  { id: 'taste-astringent', icon: '🫐', title: { en: 'Astringent', hi: 'कसैला (कषाय)' }, subtitle: { en: 'Amla, Jamun, Unripe Banana', hi: 'आँवला, जामुन, कच्चा केला' }, desc: { en: 'Slightly dry puckering taste like healthy Indian gooseberry (amla) and jamun.', hi: 'आँवला और जामुन जैसा हल्का सूखा-सा कसैला स्वाद।' }, bg: '#f5f3ff', lip: '#ddd6fe' },
];

export const DAYS_MONTHS_DIRECTIONS = {
  days: [
    { en: 'Monday', hi: 'सोमवार', icon: '🌙' },
    { en: 'Tuesday', hi: 'मंगलवार', icon: '🌺' },
    { en: 'Wednesday', hi: 'बुधवार', icon: '🌿' },
    { en: 'Thursday', hi: 'गुरुवार', icon: '🌟' },
    { en: 'Friday', hi: 'शुक्रवार', icon: '🌸' },
    { en: 'Saturday', hi: 'शनिवार', icon: '🪐' },
    { en: 'Sunday', hi: 'रविवार', icon: '☀️' },
  ],
  months: [
    { num: 1, en: 'January', hi: 'जनवरी', season: { en: 'Winter', hi: 'सर्दी' } },
    { num: 2, en: 'February', hi: 'फ़रवरी', season: { en: 'Spring starts', hi: 'वसंत शुरुआत' } },
    { num: 3, en: 'March', hi: 'मार्च', season: { en: 'Spring', hi: 'वसंत' } },
    { num: 4, en: 'April', hi: 'अप्रैल', season: { en: 'Warm Spring', hi: 'हल्की गर्मी' } },
    { num: 5, en: 'May', hi: 'मई', season: { en: 'Summer', hi: 'गर्मी' } },
    { num: 6, en: 'June', hi: 'जून', season: { en: 'Summer / Rains', hi: 'गर्मी / बारिश' } },
    { num: 7, en: 'July', hi: 'जुलाई', season: { en: 'Monsoon', hi: 'वर्षा' } },
    { num: 8, en: 'August', hi: 'अगस्त', season: { en: 'Monsoon', hi: 'वर्षा' } },
    { num: 9, en: 'September', hi: 'सितंबर', season: { en: 'Autumn starts', hi: 'शरद शुरुआत' } },
    { num: 10, en: 'October', hi: 'अक्टूबर', season: { en: 'Autumn', hi: 'शरद' } },
    { num: 11, en: 'November', hi: 'नवंबर', season: { en: 'Cool', hi: 'सुहावनी ठंड' } },
    { num: 12, en: 'December', hi: 'दिसंबर', season: { en: 'Winter', hi: 'सर्दी' } },
  ],
  directions: [
    { id: 'dir-east', icon: '🌅', title: { en: 'East (Purva)', hi: 'पूर्व दिशा' }, desc: { en: 'The sun rises in the East.', hi: 'सूरज पूर्व दिशा से उगता है।' }, bg: '#fff7ed', lip: '#fed7aa' },
    { id: 'dir-west', icon: '🌇', title: { en: 'West (Pashchim)', hi: 'पश्चिम दिशा' }, desc: { en: 'The sun sets in the West.', hi: 'सूरज पश्चिम दिशा में डूबता है।' }, bg: '#fff1f2', lip: '#fecdd3' },
    { id: 'dir-north', icon: '🧭', title: { en: 'North (Uttar)', hi: 'उत्तर दिशा' }, desc: { en: 'Himalayas stand tall in the North of India.', hi: 'भारत के उत्तर में ऊँचे हिमालय पर्वत हैं।' }, bg: '#eff6ff', lip: '#bfdbfe' },
    { id: 'dir-south', icon: '🌊', title: { en: 'South (Dakshin)', hi: 'दक्षिण दिशा' }, desc: { en: 'The Indian Ocean shines in the South of India.', hi: 'भारत के दक्षिण में हिंद महासागर है।' }, bg: '#ecfeff', lip: '#a5f3fc' },
  ],
  colors: [
    { id: 'col-red', name: { en: 'Red', hi: 'लाल' }, hex: '#ef4444', example: { en: 'Apple', hi: 'सेब' } },
    { id: 'col-blue', name: { en: 'Blue', hi: 'नीला' }, hex: '#3b82f6', example: { en: 'Sky', hi: 'आकाश' } },
    { id: 'col-yellow', name: { en: 'Yellow', hi: 'पीला' }, hex: '#eab308', example: { en: 'Sun', hi: 'सूरज' } },
    { id: 'col-green', name: { en: 'Green', hi: 'हरा' }, hex: '#22c55e', example: { en: 'Leaf', hi: 'पत्ता' } },
    { id: 'col-orange', name: { en: 'Orange', hi: 'नारंगी' }, hex: '#f97316', example: { en: 'Orange', hi: 'संतरा' } },
    { id: 'col-pink', name: { en: 'Pink', hi: 'गुलाबी' }, hex: '#ec4899', example: { en: 'Lotus', hi: 'कमल' } },
    { id: 'col-purple', name: { en: 'Purple', hi: 'बैंगनी' }, hex: '#8b5cf6', example: { en: 'Grapes', hi: 'अंगूर' } },
    { id: 'col-white', name: { en: 'White', hi: 'सफेद' }, hex: '#f8fafc', example: { en: 'Milk', hi: 'दूध' } },
  ],
};
