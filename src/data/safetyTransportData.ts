import type { BilingualText } from '../types';

export interface RuleCard {
  id: string;
  icon: string;
  title: BilingualText;
  desc: BilingualText;
  badge?: BilingualText;
  bg: string;
  lip: string;
}

export interface TransportItem {
  id: string;
  mode: 'sea' | 'land' | 'air';
  icon: string;
  name: BilingualText;
  desc: BilingualText;
  bg: string;
  lip: string;
}

export const HYGIENE_RULES: RuleCard[] = [
  { id: 'hyg-brush', icon: '🪥', title: { en: 'Brush Twice a Day', hi: 'दिन में दो बार ब्रश' }, desc: { en: 'Brush every morning and before bed to keep teeth sparkly and strong.', hi: 'सुबह और रात को सोने से पहले ब्रश करें ताकि दाँत साफ और मजबूत रहें।' }, bg: '#ecfeff', lip: '#a5f3fc' },
  { id: 'hyg-bath', icon: '🚿', title: { en: 'Take a Daily Bath', hi: 'रोज़ नहाएँ' }, desc: { en: 'Bathing washes away sweat and germs so you feel fresh and happy.', hi: 'रोज़ नहाने से पसीना और कीटाणु दूर होते हैं और ताज़गी आती है।' }, bg: '#f0f9ff', lip: '#bae6fd' },
  { id: 'hyg-hands', icon: '🧼', title: { en: 'Wash Hands with Soap', hi: 'साबुन से हाथ धोएँ' }, desc: { en: 'Wash hands for 20 seconds before meals, after playing, and after toilet.', hi: 'खाने से पहले, खेलने के बाद और शौच के बाद साबुन से 20 सेकंड हाथ धोएँ।' }, bg: '#ecfdf5', lip: '#a7f3d0' },
  { id: 'hyg-nails', icon: '✂️', title: { en: 'Trim Clean Nails', hi: 'नाखून साफ व छोटे रखें' }, desc: { en: 'Ask parents to trim nails every week so dirt never hides inside.', hi: 'हर हफ्ते मम्मी-पापा से नाखून कटवाएँ ताकि गंदगी अंदर न छिपे।' }, bg: '#fdf2f8', lip: '#fbcfe8' },
  { id: 'hyg-clothes', icon: '👕', title: { en: 'Wear Clean Clothes', hi: 'साफ कपड़े पहनें' }, desc: { en: 'Always wear fresh neat clothes and tidy shoes.', hi: 'हमेशा धुले हुए साफ कपड़े और साफ जूते पहनें।' }, bg: '#eef2ff', lip: '#c7d2fe' },
  { id: 'hyg-sneeze', icon: '🤧', title: { en: 'Cover Cough & Sneeze', hi: 'खाँसते-छींकते समय ढकें' }, desc: { en: 'Use a handkerchief or your elbow to stop germs from spreading.', hi: 'रूमाल या कोहनी से मुँह ढकें ताकि कीटाणु दूसरों तक न फैलें।' }, bg: '#fff7ed', lip: '#fed7aa' },
  { id: 'hyg-hair', icon: '🪮', title: { en: 'Comb Your Hair', hi: 'बालों में कंघी करें' }, desc: { en: 'Keep hair neat, clean, and oil it gently once a week.', hi: 'बालों को साफ व सँवारे रखें और हफ्ते में एक बार तेल लगाएँ।' }, bg: '#faf5ff', lip: '#e9d5ff' },
  { id: 'hyg-dustbin', icon: '🗑️', title: { en: 'Use the Dustbin', hi: 'कूड़ादान का उपयोग करें' }, desc: { en: 'Throw wrappers and peels only in the dustbin to keep home and Earth clean.', hi: 'छिलके और कागज़ हमेशा कूड़ेदान में ही डालें।' }, bg: '#f0fdf4', lip: '#bbf7d0' },
];

export const TRAFFIC_RULES: RuleCard[] = [
  { id: 'trf-red', icon: '🔴', title: { en: 'Red Light Means STOP', hi: 'लाल बत्ती — रुकें' }, desc: { en: 'Every vehicle stops behind the white line when the light turns red.', hi: 'लाल बत्ती जलते ही सभी गाड़ियाँ सफेद लाइन के पीछे रुक जाती हैं।' }, badge: { en: 'STOP', hi: 'रुकें' }, bg: '#fef2f2', lip: '#fecaca' },
  { id: 'trf-yellow', icon: '🟡', title: { en: 'Yellow Light Means WAIT', hi: 'पीली बत्ती — तैयार रहें / रुकें' }, desc: { en: 'Slow down carefully and get ready to stop safely.', hi: 'गाड़ी धीमी करें और सुरक्षित रूप से रुकने के लिए तैयार रहें।' }, badge: { en: 'WAIT', hi: 'धीमे चलें' }, bg: '#fefce8', lip: '#fde047' },
  { id: 'trf-green', icon: '🟢', title: { en: 'Green Light Means GO', hi: 'हरी बत्ती — चलें' }, desc: { en: 'Vehicles may move forward carefully when the road ahead is clear.', hi: 'रास्ता साफ होने पर गाड़ियाँ आगे बढ़ सकती हैं।' }, badge: { en: 'GO', hi: 'चलें' }, bg: '#ecfdf5', lip: '#a7f3d0' },
  { id: 'trf-zebra', icon: '🦓', title: { en: 'Use Zebra Crossing', hi: 'ज़ेबरा क्रॉसिंग से सड़क पार करें' }, desc: { en: 'Hold an adult’s hand, look Right–Left–Right, then cross on the white stripes.', hi: 'बड़ों का हाथ पकड़कर, दाएँ-बाएँ-दाएँ देखकर सफेद पट्टियों पर ही पार करें।' }, bg: '#f8fafc', lip: '#cbd5e1' },
  { id: 'trf-helmet', icon: '⛑️', title: { en: 'Wear a Helmet', hi: 'हेलमेट ज़रूर पहनें' }, desc: { en: 'Always wear a snug helmet while riding a scooter, bike, or bicycle.', hi: 'साइकिल, स्कूटर या बाइक चलाते समय सिर बचाने के लिए हेलमेट पहनें।' }, bg: '#fff7ed', lip: '#fed7aa' },
  { id: 'trf-seatbelt', icon: '🚗', title: { en: 'Fasten Seatbelt', hi: 'सीटबेल्ट लगाएँ' }, desc: { en: 'Always buckle your seatbelt in a car and sit safely on the back seat.', hi: 'कार में हमेशा सीटबेल्ट लगाएँ और पिछली सीट पर सुरक्षित बैठें।' }, bg: '#eff6ff', lip: '#bfdbfe' },
  { id: 'trf-footpath', icon: '🚶', title: { en: 'Walk on the Footpath', hi: 'फ़ुटपाथ पर चलें' }, desc: { en: 'Never run or play on the busy road. Always walk safely on the footpath.', hi: 'व्यस्त सड़क पर कभी न दौड़ें या खेलें। हमेशा फ़ुटपाथ पर चलें।' }, bg: '#f5f3ff', lip: '#ddd6fe' },
  { id: 'trf-head-in', icon: '🚌', title: { en: 'Keep Hands Inside Bus', hi: 'बस से हाथ-सिर बाहर न निकालें' }, desc: { en: 'Wait in a line for the school bus and stay seated until it stops fully.', hi: 'स्कूल बस के लिए लाइन में रुकें और खिड़की से हाथ-सिर बाहर न निकालें।' }, bg: '#fffbeb', lip: '#fde68a' },
];

export const SAFETY_RULES: RuleCard[] = [
  { id: 'saf-fire', icon: '🔥', title: { en: 'Stay Away from Fire', hi: 'आग और गैस से दूर रहें' }, desc: { en: 'Never play with matchsticks, candles, gas stoves, or hot irons.', hi: 'माचिस, मोमबत्ती, गैस स्टोव या गर्म प्रेस को कभी न छुएँ।' }, bg: '#fff1f2', lip: '#fecdd3' },
  { id: 'saf-electric', icon: '⚡', title: { en: 'Don’t Touch Plug Sockets', hi: 'बिजली के स्विच-सॉकेट न छुएँ' }, desc: { en: 'Never touch electric wires or switches, especially with wet hands.', hi: 'गीले हाथों से बिजली के बटन या तार को कभी भी न छुएँ।' }, bg: '#fefce8', lip: '#fde047' },
  { id: 'saf-sharp', icon: '🔪', title: { en: 'No Sharp Objects', hi: 'नुकीली चीज़ों से न खेलें' }, desc: { en: 'Knives, blades, and sharp scissors are only for grown-ups.', hi: 'चाकू, ब्लेड और तेज़ कैंची केवल बड़ों के लिए होती हैं।' }, bg: '#fff7ed', lip: '#fed7aa' },
  { id: 'saf-stranger', icon: '🚫', title: { en: 'Stranger Safety', hi: 'अजनबियों से सावधान रहें' }, desc: { en: 'Do not take sweets or go anywhere with strangers without parents.', hi: 'मम्मी-पापा की अनुमति के बिना अजनबी से चीज़ न लें और साथ न जाएँ।' }, bg: '#fdf2f8', lip: '#fbcfe8' },
  { id: 'saf-medicine', icon: '💊', title: { en: 'Medicines Only from Elders', hi: 'दवाई केवल बड़ों से लें' }, desc: { en: 'Never taste colourful pills or bottles on your own—they are not candy.', hi: 'कोई भी दवाई या बोतल खुद कभी न चखें, वे टॉफ़ी नहीं होतीं।' }, bg: '#f5f3ff', lip: '#ddd6fe' },
  { id: 'saf-water', icon: '🏊', title: { en: 'Safe Near Water', hi: 'पानी के पास सावधानी' }, desc: { en: 'Never go near deep ponds, wells, or swimming pools alone.', hi: 'अकेले कभी तालाब, कुएँ या स्विमिंग पूल के पास न जाएँ।' }, bg: '#ecfeff', lip: '#a5f3fc' },
  { id: 'saf-address', icon: '🏠', title: { en: 'Remember Home Details', hi: 'घर का पता व नंबर याद रखें' }, desc: { en: 'Learn your full name, parents’ names, phone number, and city.', hi: 'अपना नाम, मम्मी-पापा का नाम, फ़ोन नंबर और शहर याद रखें।' }, bg: '#ecfdf5', lip: '#a7f3d0' },
  { id: 'saf-emergency', icon: '📞', title: { en: 'Emergency Numbers (India)', hi: 'आपातकालीन नंबर (भारत)' }, desc: { en: '100 Police • 108 Ambulance • 101 Fire • 1098 Child Helpline • 112 All Help.', hi: '100 पुलिस • 108 एम्बुलेंस • 101 दमकल • 1098 चाइल्ड हेल्पलाइन • 112 सभी मदद।' }, badge: { en: '112 / 1098', hi: '112 / 1098' }, bg: '#eff6ff', lip: '#bfdbfe' },
];

export const TRANSPORT_LIST: TransportItem[] = [
  { id: 'tr-ship', mode: 'sea', icon: '🚢', name: { en: 'Ship', hi: 'समुद्री जहाज़' }, desc: { en: 'Huge vessel that carries people and cargo across deep oceans.', hi: 'बड़ा जहाज़ जो लोगों और सामान को गहरे समुद्र पार ले जाता है।' }, bg: '#ecfeff', lip: '#a5f3fc' },
  { id: 'tr-boat', mode: 'sea', icon: '🚣', name: { en: 'Row Boat', hi: 'नाव (नौका)' }, desc: { en: 'Small wooden boat moved with oars on calm rivers and lakes.', hi: 'नदी और झील में चप्पू से चलाई जाने वाली छोटी नाव।' }, bg: '#f0f9ff', lip: '#bae6fd' },
  { id: 'tr-submarine', mode: 'sea', icon: '🤿', name: { en: 'Submarine', hi: 'पनडुब्बी' }, desc: { en: 'Special ship that dives and travels deep underwater like a fish.', hi: 'खास जहाज़ जो मछली की तरह पानी के नीचे गहराई में चलता है।' }, bg: '#eef2ff', lip: '#c7d2fe' },
  { id: 'tr-sailboat', mode: 'sea', icon: '⛵', name: { en: 'Sailboat', hi: 'पाल वाली नाव' }, desc: { en: 'Uses big cloth sails pushed forward by blowing sea wind.', hi: 'तेज़ हवा से इसके बड़े सफेद पाल भर जाते हैं और नाव आगे बढ़ती है।' }, bg: '#f0fdfa', lip: '#99f6e4' },
  { id: 'tr-ferry', mode: 'sea', icon: '⛴️', name: { en: 'Ferry', hi: 'फ़ेरी नाव' }, desc: { en: 'Carries passengers and even cars smoothly across short sea routes.', hi: 'यात्रियों और गाड़ियों को समुद्र या नदी के इस पार से उस पार ले जाती है।' }, bg: '#eff6ff', lip: '#bfdbfe' },
  { id: 'tr-cruise', mode: 'sea', icon: '🛳️', name: { en: 'Cruise Liner', hi: 'क्रूज़ जहाज़' }, desc: { en: 'Floating holiday hotel with rooms, pools, and dining on the sea.', hi: 'समुद्र पर तैरता शानदार होटल जिसमें कमरे और झूले होते हैं।' }, bg: '#fdf2f8', lip: '#fbcfe8' },
  { id: 'tr-speedboat', mode: 'sea', icon: '🚤', name: { en: 'Speedboat / Yacht', hi: 'स्पीडबोट / नौका' }, desc: { en: 'Fast motorboat that zooms over waves with white foam trails.', hi: 'तेज़ मोटरबोट जो समुद्र की लहरों पर हवा से बातें करती है।' }, bg: '#ecfeff', lip: '#67e8f9' },
  { id: 'tr-train', mode: 'land', icon: '🚆', name: { en: 'Train', hi: 'रेलगाड़ी' }, desc: { en: 'Long line of coaches running smoothly on iron tracks.', hi: 'लोहे की पटरियों पर छुक-छुक करती लंबी रेलगाड़ी।' }, bg: '#fff7ed', lip: '#fed7aa' },
  { id: 'tr-bus', mode: 'land', icon: '🚌', name: { en: 'School Bus', hi: 'स्कूल बस' }, desc: { en: 'Brings lots of kids together safely to school and back home.', hi: 'सभी बच्चों को सुरक्षित स्कूल लाने और घर पहुँचाने वाली बस।' }, bg: '#fefce8', lip: '#fde047' },
  { id: 'tr-car', mode: 'land', icon: '🚗', name: { en: 'Car', hi: 'कार' }, desc: { en: 'Four-wheel family vehicle comfortable for road trips.', hi: 'परिवार के साथ सफ़र के लिए चार पहियों वाली आरामदायक कार।' }, bg: '#fff1f2', lip: '#fecdd3' },
  { id: 'tr-bicycle', mode: 'land', icon: '🚲', name: { en: 'Bicycle', hi: 'साइकिल' }, desc: { en: 'No smoke, great exercise, and fun two-wheel ride for kids.', hi: 'बिना धुएँ की सवारी जो बच्चों को फिट और खुश रखती है।' }, bg: '#ecfdf5', lip: '#a7f3d0' },
  { id: 'tr-ambulance', mode: 'land', icon: '🚑', name: { en: 'Ambulance', hi: 'एम्बुलेंस (108)' }, desc: { en: 'Helps sick or hurt people reach the hospital quickly.', hi: 'बीमार या घायल लोगों को तुरंत अस्पताल पहुँचाने वाली गाड़ी।' }, bg: '#fef2f2', lip: '#fecaca' },
  { id: 'tr-firetruck', mode: 'land', icon: '🚒', name: { en: 'Fire Engine', hi: 'दमकल (फ़ायर ट्रक)' }, desc: { en: 'Red truck carrying ladders and water hoses to put out fires.', hi: 'लाल ट्रक जिसमें आग बुझाने के लिए सीढ़ी और पानी होता है।' }, bg: '#fff1f2', lip: '#fda4af' },
  { id: 'tr-airplane', mode: 'air', icon: '✈️', name: { en: 'Airplane', hi: 'हवाई जहाज़' }, desc: { en: 'Fastest travel above the clouds linking faraway cities and countries.', hi: 'बादलों के ऊपर उड़कर दूर-दूर के शहरों व देशों को तेज़ी से जोड़ता है।' }, bg: '#eff6ff', lip: '#bfdbfe' },
  { id: 'tr-helicopter', mode: 'air', icon: '🚁', name: { en: 'Helicopter', hi: 'हेलीकॉप्टर' }, desc: { en: 'Takes off straight up with spinning blades and helps rescue in hills.', hi: 'ऊपर घूमते पंखों से सीधा उड़ता है और पहाड़ों में मदद करता है।' }, bg: '#f5f3ff', lip: '#ddd6fe' },
  { id: 'tr-balloon', mode: 'air', icon: '🎈', name: { en: 'Hot Air Balloon', hi: 'गर्म हवा का गुब्बारा' }, desc: { en: 'Colourful giant balloon floating softly in the sky.', hi: 'रंग-बिरंगा बड़ा गुब्बारा जो आसमान में धीरे-धीरे तैरता है।' }, bg: '#fdf2f8', lip: '#fbcfe8' },
  { id: 'tr-rocket', mode: 'air', icon: '🚀', name: { en: 'Space Rocket', hi: 'अंतरिक्ष रॉकेट' }, desc: { en: 'Blasts off far beyond the sky to carry satellites and astronauts.', hi: 'धरती से बाहर अंतरिक्ष में वैज्ञानिकों और उपग्रहों को ले जाता है।' }, bg: '#eef2ff', lip: '#c7d2fe' },
];
