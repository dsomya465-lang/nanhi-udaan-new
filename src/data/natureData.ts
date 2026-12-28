import type { BilingualText } from '../types';

export interface NatureItem {
  id: string;
  icon: string;
  name: BilingualText;
  fact: BilingualText;
  bg: string;
  image?: string;
}

export const PLANTS_TREES: NatureItem[] = [
  { id: 'tree-banyan', icon: '🌳', name: { en: 'Banyan Tree', hi: 'बरगद का पेड़' }, fact: { en: 'National tree of India! Its hanging roots give cool shade to everyone.', hi: 'भारत का राष्ट्रीय वृक्ष! इसकी लटकती जड़ें सबको ठंडी छाया देती हैं।' }, bg: '#ecfdf5', image: '/src/assets/images/symbol_banyan_3d_1798483121864.jpg' },
  { id: 'tree-mango', icon: '🥭', name: { en: 'Mango Tree', hi: 'आम का पेड़' }, fact: { en: 'Gives us sweet mangoes in summer, the King of Fruits.', hi: 'गर्मियों में मीठे आम देता है, जिसे फलों का राजा कहते हैं।' }, bg: '#fffbeb' },
  { id: 'tree-neem', icon: '🌿', name: { en: 'Neem Tree', hi: 'नीम का पेड़' }, fact: { en: 'A magic medicinal tree that cleans the air and keeps germs away.', hi: 'औषधीय पेड़ जो हवा को शुद्ध करता है और कीटाणु दूर भगाता है।' }, bg: '#f0fdf4' },
  { id: 'tree-peepal', icon: '🍃', name: { en: 'Peepal Tree', hi: 'पीपल का पेड़' }, fact: { en: 'Has heart-shaped leaves and gives lots of fresh oxygen.', hi: 'इसके पत्ते दिल के आकार के होते हैं और यह खूब ऑक्सीजन देता है।' }, bg: '#ecfdf5' },
  { id: 'tree-coconut', icon: '🥥', name: { en: 'Coconut Tree', hi: 'नारियल का पेड़' }, fact: { en: 'Grows tall near beaches and gives sweet refreshing coconut water.', hi: 'समुद्र किनारे ऊँचा उगता है और मीठा ताज़ा नारियल पानी देता है।' }, bg: '#f0fdfa' },
  { id: 'tree-banana', icon: '🍌', name: { en: 'Banana Plant', hi: 'केले का पौधा' }, fact: { en: 'Actually a giant green herb with big leaves and tasty yellow bananas.', hi: 'इसके बड़े-बड़े पत्ते होते हैं और यह स्वादिष्ट पीले केले देता है।' }, bg: '#fefce8' },
  { id: 'tree-tulsi', icon: '🪴', name: { en: 'Tulsi Plant', hi: 'तुलसी का पौधा' }, fact: { en: 'Sacred home herb that helps cure cough and cold.', hi: 'पवित्र घरेलू पौधा जो सर्दी-खांसी में आराम देता है।' }, bg: '#f0fdf4' },
  { id: 'tree-bamboo', icon: '🎋', name: { en: 'Bamboo', hi: 'बाँस' }, fact: { en: 'Fastest growing tall grass in the world and favourite food of pandas.', hi: 'दुनिया की सबसे तेज़ बढ़ने वाली घास और पांडा का पसंदीदा खाना।' }, bg: '#ecfdf5' },
  { id: 'tree-pine', icon: '🌲', name: { en: 'Pine Tree', hi: 'चीड़ का पेड़' }, fact: { en: 'Grows in snowy mountains with cone shape so snow slides right off.', hi: 'बर्फीले पहाड़ों पर उगता है ताकि बर्फ आसानी से नीचे फिसल जाए।' }, bg: '#f0f9ff' },
  { id: 'tree-cactus', icon: '🌵', name: { en: 'Cactus', hi: 'कैक्टस (नागफनी)' }, fact: { en: 'Lives in hot deserts and stores water inside its thick green stem.', hi: 'गर्म रेगिस्तान में उगता है और अपने तने में पानी बचाकर रखता है।' }, bg: '#f7fee7' },
  { id: 'tree-ashoka', icon: '🌿', name: { en: 'Ashoka Tree', hi: 'अशोक का पेड़' }, fact: { en: 'Tall green tree with soft drooping leaves often planted in gardens.', hi: 'सीधा और हरा-भरा पेड़ जिसे बगीचों और घरों के पास लगाया जाता है।' }, bg: '#ecfdf5' },
  { id: 'tree-apple', icon: '🍎', name: { en: 'Apple Tree', hi: 'सेब का पेड़' }, fact: { en: 'Grows in cool hills like Kashmir and Himachal and gives crunchy apples.', hi: 'कश्मीर और हिमाचल जैसी ठंडी पहाड़ियों में उगता है और मीठे सेब देता है।' }, bg: '#fff1f2' },
];

export const FLOWERS: NatureItem[] = [
  { id: 'flw-lotus', icon: '🪷', name: { en: 'Lotus', hi: 'कमल' }, fact: { en: 'National flower of India! Blooms cleanly on calm pond water.', hi: 'भारत का राष्ट्रीय फूल! यह शांत तालाब के पानी पर खिलता है।' }, bg: '#fdf2f8', image: '/src/assets/images/symbol_lotus_3d_1798483122062.jpg' },
  { id: 'flw-rose', icon: '🌹', name: { en: 'Rose', hi: 'गुलाब' }, fact: { en: 'Called the King of Flowers with soft petals and sweet smell.', hi: 'फूलों का राजा कहलाता है। इसकी पंखुड़ियाँ कोमल और खुशबूदार होती हैं।' }, bg: '#fff1f2' },
  { id: 'flw-sunflower', icon: '🌻', name: { en: 'Sunflower', hi: 'सूरजमुखी' }, fact: { en: 'Bright yellow flower that turns its face toward the morning sun.', hi: 'पीला चमकदार फूल जो अपना मुँह सूरज की दिशा में घुमाता है।' }, bg: '#fefce8' },
  { id: 'flw-marigold', icon: '🌼', name: { en: 'Marigold', hi: 'गेंदा' }, fact: { en: 'Orange and yellow flower used to make festive garlands.', hi: 'नारंगी-पीला फूल जिससे त्योहारों पर माला और तोरण बनाते हैं।' }, bg: '#fff7ed' },
  { id: 'flw-jasmine', icon: '🤍', name: { en: 'Jasmine', hi: 'चमेली (मोगरा)' }, fact: { en: 'Tiny white flower with a super sweet fragrance, especially at night.', hi: 'छोटा सफेद फूल जो रात में बहुत मीठी खुशबू फैलाता है।' }, bg: '#f8fafc' },
  { id: 'flw-hibiscus', icon: '🌺', name: { en: 'Hibiscus', hi: 'गुड़हल' }, fact: { en: 'Bright red five-petal flower loved by hummingbirds and butterflies.', hi: 'लाल रंग का सुंदर फूल जिस पर तितलियाँ और मधुमक्खियाँ आती हैं।' }, bg: '#fef2f2' },
  { id: 'flw-tulip', icon: '🌷', name: { en: 'Tulip', hi: 'ट्यूलिप' }, fact: { en: 'Cup-shaped spring flower that blooms in rainbow colours.', hi: 'कप के आकार का फूल जो कई सुंदर रंगों में बसंत में खिलता है।' }, bg: '#fdf2f8' },
  { id: 'flw-lavender', icon: '💜', name: { en: 'Lavender', hi: 'लैवेंडर' }, fact: { en: 'Soft purple flower whose gentle smell helps people relax.', hi: 'बैंगनी रंग का फूल जिसकी खुशबू मन को शांत और खुश रखती है।' }, bg: '#f5f3ff' },
  { id: 'flw-daisy', icon: '🌼', name: { en: 'Daisy', hi: 'डेज़ी (गुलबहार)' }, fact: { en: 'Cheerful white petals around a bright sunny yellow center.', hi: 'सफेद पंखुड़ियों और बीच में पीले गोले वाला प्यारा फूल।' }, bg: '#fefce8' },
  { id: 'flw-lily', icon: '🌸', name: { en: 'Lily', hi: 'लिली (कुमुदिनी)' }, fact: { en: 'Graceful trumpet-shaped flower symbolising peace and purity.', hi: 'शांति और सुंदरता का प्रतीक, मुलायम पंखुड़ियों वाला फूल।' }, bg: '#fff0f7' },
  { id: 'flw-cherry', icon: '🌸', name: { en: 'Cherry Blossom', hi: 'चेरी ब्लॉसम' }, fact: { en: 'Soft pink spring blossoms that make trees look like cotton clouds.', hi: 'गुलाबी फूलों से लदे पेड़ जो रुई के बादलों जैसे दिखते हैं।' }, bg: '#fdf2f8' },
  { id: 'flw-bougainvillea', icon: '🌺', name: { en: 'Bougainvillea', hi: 'बोगनवेलिया' }, fact: { en: 'Bright pink and purple climbing garden flower that loves sunshine.', hi: 'तेज़ धूप में खिलने वाली रंग-बिरंगी सुंदर बेल।' }, bg: '#faf5ff' },
];

export const VEGETABLES: NatureItem[] = [
  { id: 'veg-potato', icon: '🥔', name: { en: 'Potato', hi: 'आलू' }, fact: { en: 'Grows under the soil and gives us energy to run and play.', hi: 'ज़मीन के नीचे उगता है और खेलने-कूदने की ताकत देता है।' }, bg: '#fffbeb' },
  { id: 'veg-tomato', icon: '🍅', name: { en: 'Tomato', hi: 'टमाटर' }, fact: { en: 'Red, juicy, and full of Vitamin C for glowing cheeks.', hi: 'लाल और रसीला टमाटर सेहत और आँखों के लिए बहुत अच्छा है।' }, bg: '#fef2f2' },
  { id: 'veg-carrot', icon: '🥕', name: { en: 'Carrot', hi: 'गाजर' }, fact: { en: 'Crunchy orange root vegetable that keeps our eyes sharp.', hi: 'कुरकुरी नारंगी सब्ज़ी जो हमारी आँखों की रोशनी तेज़ करती है।' }, bg: '#fff7ed' },
  { id: 'veg-brinjal', icon: '🍆', name: { en: 'Brinjal (Eggplant)', hi: 'बैंगन' }, fact: { en: 'Purple vegetable wearing a little green crown on top.', hi: 'बैंगनी रंग की सब्ज़ी जिसके सिर पर हरा ताज होता है।' }, bg: '#f5f3ff' },
  { id: 'veg-peas', icon: '🫛', name: { en: 'Green Peas', hi: 'हरी मटर' }, fact: { en: 'Sweet little green balls tucked safely inside a pod.', hi: 'फली के अंदर सजे हुए मीठे हरे छोटे-छोटे दाने।' }, bg: '#ecfdf5' },
  { id: 'veg-cauliflower', icon: '🥦', name: { en: 'Cauliflower / Broccoli', hi: 'फूलगोभी व ब्रोकली' }, fact: { en: 'Look like cute tiny white and green trees full of vitamins.', hi: 'छोटे सफेद और हरे पेड़ों जैसी दिखने वाली पौष्टिक सब्ज़ी।' }, bg: '#f0fdf4' },
  { id: 'veg-spinach', icon: '🥬', name: { en: 'Spinach', hi: 'पालक' }, fact: { en: 'Leafy green superpower rich in iron to make muscles strong.', hi: 'हरी पत्तेदार सब्ज़ी जो शरीर में आयरन और ताकत बढ़ाती है।' }, bg: '#ecfdf5' },
  { id: 'veg-onion', icon: '🧅', name: { en: 'Onion', hi: 'प्याज' }, fact: { en: 'Has many thin layers and adds tasty flavour to Indian curries.', hi: 'इसमें कई परतें होती हैं और यह सब्ज़ी का स्वाद बढ़ाती है।' }, bg: '#fdf2f8' },
  { id: 'veg-cucumber', icon: '🥒', name: { en: 'Cucumber', hi: 'खीरा' }, fact: { en: 'Mostly water! Keeps our tummy cool in hot summer.', hi: 'इसमें खूब पानी होता है जो गर्मियों में शरीर को ठंडा रखता है।' }, bg: '#f0fdf4' },
  { id: 'veg-pumpkin', icon: '🎃', name: { en: 'Pumpkin', hi: 'कद्दू' }, fact: { en: 'Big round orange vegetable that grows on a vine along the ground.', hi: 'ज़मीन पर बेल में उगने वाली बड़ी गोल नारंगी सब्ज़ी।' }, bg: '#fff7ed' },
  { id: 'veg-corn', icon: '🌽', name: { en: 'Corn', hi: 'मक्का (भुट्टा)' }, fact: { en: 'Rows of golden yellow kernels that pop into yummy popcorn.', hi: 'पीले सुनहरे दानों वाला भुट्टा जिससे स्वादिष्ट पॉपकॉर्न बनता है।' }, bg: '#fefce8' },
  { id: 'veg-capsicum', icon: '🫑', name: { en: 'Capsicum (Bell Pepper)', hi: 'शिमला मिर्च' }, fact: { en: 'Sweet crunchy pepper in green, yellow, and red colours.', hi: 'हरी, पीली और लाल रंग की मीठी व कुरकुरी शिमला मिर्च।' }, bg: '#ecfdf5' },
  { id: 'veg-radish', icon: '🫜', name: { en: 'Radish', hi: 'मूली' }, fact: { en: 'White crunchy root vegetable loved in fresh winter salads.', hi: 'सफेद कुरकुरी सब्ज़ी जो सर्दियों के सलाद में बहुत अच्छी लगती है।' }, bg: '#f8fafc' },
  { id: 'veg-ladyfinger', icon: '🥒', name: { en: 'Ladyfinger (Okra)', hi: 'भिंडी' }, fact: { en: 'Soft green finger-shaped vegetable that kids love as crispy fry.', hi: 'हरी पतली सब्ज़ी जो बच्चों को कुरकुरी बनाकर बहुत पसंद आती है।' }, bg: '#f0fdf4' },
];

export const BIRDS: NatureItem[] = [
  { id: 'bird-peacock', icon: '🦚', name: { en: 'Peacock', hi: 'मोर' }, fact: { en: 'National bird of India! Dances joyfully with colourful feathers when it rains.', hi: 'भारत का राष्ट्रीय पक्षी! बारिश में अपने रंगीन पंख फैलाकर नाचता है।' }, bg: '#ecfdf5', image: '/src/assets/images/symbol_peacock_3d_1798483119704.jpg' },
  { id: 'bird-parrot', icon: '🦜', name: { en: 'Parrot', hi: 'तोता' }, fact: { en: 'Green clever bird with a curved red beak that can copy human words.', hi: 'हरा होशियार पक्षी जो हमारी आवाज़ की नकल भी कर सकता है।' }, bg: '#f0fdf4' },
  { id: 'bird-sparrow', icon: '🐦', name: { en: 'Sparrow', hi: 'गौरैया (चिड़िया)' }, fact: { en: 'Tiny friendly bird that chirps sweetly outside our windows every morning.', hi: 'छोटी प्यारी चिड़िया जो सुबह खिड़की के बाहर चहचहाती है।' }, bg: '#fffbeb' },
  { id: 'bird-pigeon', icon: '🕊️', name: { en: 'Pigeon / Dove', hi: 'कबूतर / फ़ाख़ता' }, fact: { en: 'Gentle bird that flies fast and is a symbol of peace.', hi: 'शांत पक्षी जो शांति का प्रतीक है और बहुत तेज़ उड़ता है।' }, bg: '#f8fafc' },
  { id: 'bird-owl', icon: '🦉', name: { en: 'Owl', hi: 'उल्लू' }, fact: { en: 'Stays awake at night with big round eyes that see clearly in the dark.', hi: 'रात में जागता है और इसकी बड़ी आँखें अंधेरे में भी साफ देखती हैं।' }, bg: '#fefce8' },
  { id: 'bird-eagle', icon: '🦅', name: { en: 'Eagle', hi: 'बाज़ (गरुड़)' }, fact: { en: 'Soars high in the sky with super strong wings and sharp eyesight.', hi: 'ऊँचे आकाश में उड़ता है और बहुत दूर से सब साफ देख लेता है।' }, bg: '#fff7ed' },
  { id: 'bird-duck', icon: '🦆', name: { en: 'Duck', hi: 'बत्तख' }, fact: { en: 'Says quack-quack and swims smoothly on ponds with webbed feet.', hi: 'क्वैक-क्वैक बोलती है और जालीदार पैरों से पानी में तैरती है।' }, bg: '#ecfeff' },
  { id: 'bird-swan', icon: '🦢', name: { en: 'Swan', hi: 'हंस' }, fact: { en: 'Graceful white water bird with a long curved neck.', hi: 'लंबी सुंदर गर्दन वाला सफेद जलीय पक्षी।' }, bg: '#f0f9ff' },
  { id: 'bird-flamingo', icon: '🦩', name: { en: 'Flamingo', hi: 'फ़्लेमिंगो (राजहंस)' }, fact: { en: 'Bright pink tall bird that loves standing on one leg in shallow water.', hi: 'गुलाबी रंग का लंबा पक्षी जो अक्सर एक पैर पर खड़ा रहता है।' }, bg: '#fdf2f8' },
  { id: 'bird-penguin', icon: '🐧', name: { en: 'Penguin', hi: 'पेंगुइन' }, fact: { en: 'Cannot fly in air, but swims like a fast fish in icy Antarctic water.', hi: 'हवा में उड़ता नहीं, पर बर्फीले पानी में मछली की तरह तेज़ तैरता है।' }, bg: '#f0f9ff' },
  { id: 'bird-crow', icon: '🐦‍⬛', name: { en: 'Crow', hi: 'कौआ' }, fact: { en: 'Smart black bird that solves puzzles and cleans nature around us.', hi: 'बहुत चतुर काला पक्षी जो हमारे आसपास सफाई रखने में मदद करता है।' }, bg: '#f1f5f9' },
  { id: 'bird-kingfisher', icon: '🐦', name: { en: 'Kingfisher', hi: 'किंगफ़िशर (रामचिरैया)' }, fact: { en: 'Bright blue bird that dives like an arrow to catch tiny fish.', hi: 'चमकीला नीला पक्षी जो पानी में गोता लगाकर छोटी मछली पकड़ता है।' }, bg: '#eff6ff' },
  { id: 'bird-ostrich', icon: '🦤', name: { en: 'Ostrich', hi: 'शुतुरमुर्ग' }, fact: { en: 'Largest bird on Earth! Cannot fly, yet runs faster than a bicycle.', hi: 'दुनिया का सबसे बड़ा पक्षी! उड़ता नहीं, पर साइकिल से तेज़ दौड़ता है।' }, bg: '#fffbeb' },
  { id: 'bird-rooster', icon: '🐓', name: { en: 'Rooster / Hen', hi: 'मुर्गा / मुर्गी' }, fact: { en: 'Wakes up the farm at sunrise with a cheerful cock-a-doodle-doo.', hi: 'सुबह सवेरे कुकड़ू-कूँ बोलकर सबको जगाता है।' }, bg: '#fff7ed' },
];
