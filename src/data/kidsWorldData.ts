import type { BilingualText } from '../types';

export interface DashavatarItem {
  id: string;
  num: number;
  title: BilingualText;
  image: string;
  why: BilingualText;
  story: BilingualText;
  moral: BilingualText;
}

export interface PlanetItem {
  id: string;
  name: BilingualText;
  fact: BilingualText;
  color: string;
  ring?: boolean;
  size: number;
}

export interface SeaAnimalItem {
  id: string;
  name: BilingualText;
  image: string;
  fact: BilingualText;
}

export interface RhymeItem {
  id: string;
  title: BilingualText;
  lines: BilingualText[];
  color: string;
}

export interface StoryItem {
  id: string;
  title: BilingualText;
  image: string;
  moral: BilingualText;
  pages: BilingualText[];
}

export interface MantraItem {
  id: string;
  title: BilingualText;
  image: string;
  chant: string;
  meaning: BilingualText;
}

export interface WonderItem {
  id: string;
  title: BilingualText;
  country: BilingualText;
  image: string;
  fact: BilingualText;
}

export const DASHAVATAR: DashavatarItem[] = [
  {
    id: 'dash-1',
    num: 1,
    title: { en: 'Matsya Avatar', hi: 'मत्स्य अवतार' },
    image: '/src/assets/images/dash_01_matsya_1798286411455.jpg',
    why: {
      en: 'To protect the sacred Vedas, sage Manu, and living beings from the great flood.',
      hi: 'महाप्रलय की बड़ी बाढ़ से वेदों, मनु महाराज और जीवों की रक्षा करने के लिए।',
    },
    story: {
      en: 'Taking the form of a glowing golden fish, Lord Vishnu gently guided the boat safely through the giant waves.',
      hi: 'चमकती सुनहरी मछली के रूप में भगवान विष्णु ने नाव को बड़ी लहरों से सुरक्षित पार लगाया।',
    },
    moral: {
      en: 'Always protect truth and knowledge.',
      hi: 'सत्य और ज्ञान की हमेशा रक्षा करें।',
    },
  },
  {
    id: 'dash-2',
    num: 2,
    title: { en: 'Kurma Avatar', hi: 'कूर्म अवतार' },
    image: '/src/assets/images/dash_02_kurma_1798286412469.jpg',
    why: {
      en: 'To hold up the giant Mandara mountain steadily during the churning of the ocean.',
      hi: 'समुद्र मंथन के समय मंदराचल पर्वत को डूबने से बचाकर स्थिर रखने के लिए।',
    },
    story: {
      en: 'As a huge, strong tortoise, Lord Vishnu supported the mountain on his shell so everyone could work together.',
      hi: 'विशाल और मजबूत कछुए के रूप में भगवान ने पर्वत को अपनी पीठ पर संभाला।',
    },
    moral: {
      en: 'Patience and teamwork bring great rewards.',
      hi: 'धैर्य और मिल-जुलकर काम करने से बड़ी सफलता मिलती है।',
    },
  },
  {
    id: 'dash-3',
    num: 3,
    title: { en: 'Varaha Avatar', hi: 'वराह अवतार' },
    image: '/src/assets/images/dash_03_varaha_1798286411166.jpg',
    why: {
      en: 'To rescue Mother Earth from the deep ocean and restore balance.',
      hi: 'धरती माता को गहरे समुद्र से बाहर निकालकर सुरक्षित स्थान पर लाने के लिए।',
    },
    story: {
      en: 'In the mighty boar form, Lord Vishnu gently lifted Earth above the waters on his shining tusks.',
      hi: 'शक्तिशाली वराह रूप में भगवान ने धरती माता को कोमलता से ऊपर उठाया।',
    },
    moral: {
      en: 'Care for and respect our Earth.',
      hi: 'अपनी धरती माता की हमेशा रक्षा और सम्मान करें।',
    },
  },
  {
    id: 'dash-4',
    num: 4,
    title: { en: 'Narasimha Avatar', hi: 'नरसिंह अवतार' },
    image: '/src/assets/images/dash_04_narasimha_1798286411530.jpg',
    why: {
      en: 'To protect kind little devotee Prahlad and stand up for what is right.',
      hi: 'सच्चे और प्यारे भक्त प्रह्लाद की रक्षा और धर्म की जीत के लिए।',
    },
    story: {
      en: 'Appearing with great courage from a pillar, Lord Narasimha protected Prahlad and showed that goodness always shines.',
      hi: 'खंभे से प्रकट होकर भगवान नरसिंह ने प्रह्लाद को बचाया और अच्छाई की जीत दिखाई।',
    },
    moral: {
      en: 'Be brave, kind, and faithful to truth.',
      hi: 'हमेशा बहादुर, दयालु और सच्चे बनें।',
    },
  },
  {
    id: 'dash-5',
    num: 5,
    title: { en: 'Vamana Avatar', hi: 'वामन अवतार' },
    image: '/src/assets/images/dash_05_vamana_1798286414254.jpg',
    why: {
      en: 'To teach humility to King Bali and bring harmony back to the three worlds.',
      hi: 'राजा बलि को विनम्रता सिखाने और तीनों लोकों में संतुलन लाने के लिए।',
    },
    story: {
      en: 'As a sweet young dwarf sage, Vamana asked for just three steps of land and amazed everyone with his giant strides.',
      hi: 'छोटे बटुक के रूप में वामन देव ने केवल तीन पग धरती मांगी और विशाल रूप धारण किया।',
    },
    moral: {
      en: 'Stay humble and keep your promises.',
      hi: 'हमेशा विनम्र रहें और अपना वचन निभाएं।',
    },
  },
  {
    id: 'dash-6',
    num: 6,
    title: { en: 'Parashurama Avatar', hi: 'परशुराम अवतार' },
    image: '/src/assets/images/dash_06_parashurama_1798286411200.jpg',
    why: {
      en: 'To protect gentle people and restore fairness across the land.',
      hi: 'सीधे-सादे लोगों की रक्षा और धरती पर न्याय स्थापित करने के लिए।',
    },
    story: {
      en: 'Known for his deep wisdom and devotion to parents, Sage Parashurama taught courage and discipline.',
      hi: 'माता-पिता की आज्ञा मानने और ज्ञान के लिए प्रसिद्ध परशुराम जी ने साहस और अनुशासन सिखाया।',
    },
    moral: {
      en: 'Stand up for fairness and respect elders.',
      hi: 'न्याय का साथ दें और बड़ों का आदर करें।',
    },
  },
  {
    id: 'dash-7',
    num: 7,
    title: { en: 'Lord Rama', hi: 'श्री राम अवतार' },
    image: '/src/assets/images/dash_07_rama_1798286414550.jpg',
    why: {
      en: 'To show the world an ideal path of love, duty, honesty, and respect.',
      hi: 'दुनिया को आदर्श मर्यादा, सत्य, प्रेम और कर्तव्य का मार्ग दिखाने के लिए।',
    },
    story: {
      en: 'Prince Rama obeyed his parents with a smiling heart, loved his brothers, and protected everyone with kindness.',
      hi: 'श्री राम ने हमेशा माता-पिता की आज्ञा मानी और सभी से प्रेम व न्याय का व्यवहार किया।',
    },
    moral: {
      en: 'Always speak the truth and respect everyone.',
      hi: 'हमेशा सच बोलें और सभी का सम्मान करें।',
    },
  },
  {
    id: 'dash-8',
    num: 8,
    title: { en: 'Lord Krishna', hi: 'श्री कृष्ण अवतार' },
    image: '/src/assets/images/dash_08_krishna_1798286415418.jpg',
    why: {
      en: 'To spread joy, friendship, wisdom, and protect goodness in the world.',
      hi: 'दुनिया में प्रेम, आनंद, सच्ची मित्रता और गीता का ज्ञान फैलाने के लिए।',
    },
    story: {
      en: 'With his sweet flute, cheerful smile, and wise words, Sri Krishna taught us to do our best with a happy heart.',
      hi: 'अपनी मीठी बांसुरी और मुस्कान के साथ श्री कृष्ण ने कर्म और प्रेम का सुंदर पाठ पढ़ाया।',
    },
    moral: {
      en: 'Work sincerely and spread happiness.',
      hi: 'मन लगाकर अच्छे काम करें और खुशियाँ बांटें।',
    },
  },
  {
    id: 'dash-9',
    num: 9,
    title: { en: 'Gautama Buddha', hi: 'भगवान बुद्ध' },
    image: '/src/assets/images/dash_09_buddha_1798286439630.jpg',
    why: {
      en: 'To teach peace, compassion, and kindness toward every living creature.',
      hi: 'सभी जीवों के प्रति शांति, अहिंसा और करुणा का संदेश देने के लिए।',
    },
    story: {
      en: 'Sitting quietly beneath a tree, he discovered that gentle thoughts and caring hearts bring true happiness.',
      hi: 'पेड़ के नीचे ध्यान लगाकर उन्होंने बताया कि दया और शांत मन ही सच्ची खुशी है।',
    },
    moral: {
      en: 'Be kind to every living being.',
      hi: 'हर जीव से प्रेम और दया करें।',
    },
  },
  {
    id: 'dash-10',
    num: 10,
    title: { en: 'Kalki Avatar', hi: 'कल्कि अवतार' },
    image: '/src/assets/images/dash_10_kalki_1798286439337.jpg',
    why: {
      en: 'To bring back a bright new golden age filled with goodness and light.',
      hi: 'भविष्य में फिर से सत्य, प्रकाश और सुनहरे युग की शुरुआत करने के लिए।',
    },
    story: {
      en: 'Riding a shining white horse, Kalki reminds us never to lose hope because light always follows darkness.',
      hi: 'चमकते सफेद घोड़े पर सवार कल्कि अवतार यह आशा देते हैं कि अंधेरे के बाद हमेशा उजाला आता है।',
    },
    moral: {
      en: 'Always stay hopeful and do good deeds.',
      hi: 'हमेशा आशा रखें और अच्छे कार्य करते रहें।',
    },
  },
];

export const PLANETS: PlanetItem[] = [
  {
    id: 'sun',
    name: { en: 'Sun', hi: 'सूर्य' },
    fact: { en: 'The bright star at the center that gives us warm light and energy.', hi: 'सौर मंडल का चमकता तारा जो हमें रोशनी और गर्मी देता है।' },
    color: '#f59e0b',
    size: 56,
  },
  {
    id: 'mercury',
    name: { en: 'Mercury', hi: 'बुध' },
    fact: { en: 'The smallest planet and the closest neighbor to the Sun.', hi: 'सबसे छोटा ग्रह और सूर्य के सबसे पास स्थित है।' },
    color: '#94a3b8',
    size: 24,
  },
  {
    id: 'venus',
    name: { en: 'Venus', hi: 'शुक्र' },
    fact: { en: 'The brightest and hottest planet glowing in our sky.', hi: 'सबसे गर्म और चमकीला दिखने वाला ग्रह।' },
    color: '#eab308',
    size: 32,
  },
  {
    id: 'earth',
    name: { en: 'Earth', hi: 'पृथ्वी' },
    fact: { en: 'Our blue-green home planet filled with water, trees, and life.', hi: 'हमारा प्यारा हरा-नीला घर जहाँ पानी, पेड़ और जीवन है।' },
    color: '#10b981',
    size: 36,
  },
  {
    id: 'mars',
    name: { en: 'Mars', hi: 'मंगल' },
    fact: { en: 'Known as the Red Planet because of its rusty dusty soil.', hi: 'लाल मिट्टी के कारण इसे लाल ग्रह कहा जाता है।' },
    color: '#ef4444',
    size: 28,
  },
  {
    id: 'jupiter',
    name: { en: 'Jupiter', hi: 'बृहस्पति' },
    fact: { en: 'The biggest giant planet in our entire Solar System.', hi: 'हमारे सौर मंडल का सबसे बड़ा विशाल ग्रह।' },
    color: '#f97316',
    size: 48,
  },
  {
    id: 'saturn',
    name: { en: 'Saturn', hi: 'शनि' },
    fact: { en: 'Famous for its wide shiny rings made of ice and rock.', hi: 'बर्फ और धूल के सुंदर चमकीले छल्लों वाला ग्रह।' },
    color: '#d97706',
    ring: true,
    size: 42,
  },
  {
    id: 'uranus',
    name: { en: 'Uranus', hi: 'अरुण' },
    fact: { en: 'A cool sky-blue planet that gently rolls sideways.', hi: 'हल्का नीला-हरा ठंडा ग्रह जो तिरछा होकर घूमता है।' },
    color: '#06b6d4',
    size: 34,
  },
  {
    id: 'neptune',
    name: { en: 'Neptune', hi: 'वरुण' },
    fact: { en: 'The farthest deep-blue icy windy planet from the Sun.', hi: 'सूर्य से सबसे दूर स्थित गहरा नीला और ठंडा ग्रह।' },
    color: '#3b82f6',
    size: 33,
  },
];

export const SEA_ANIMALS: SeaAnimalItem[] = [
  { id: 'sea-whale', name: { en: 'Blue Whale', hi: 'नीली व्हेल' }, image: '/assets/sea/sea_whale.jpg', fact: { en: 'The largest friendly animal on Earth lives in the deep sea.', hi: 'धरती का सबसे बड़ा जीव नीली व्हेल समुद्र में रहता है।' } },
  { id: 'sea-dolphin', name: { en: 'Dolphin', hi: 'डॉल्फिन' }, image: '/assets/sea/sea_dolphin.jpg', fact: { en: 'Dolphins are super smart, playful, and love jumping over waves.', hi: 'डॉल्फिन बहुत समझदार होती है और लहरों पर उछलना पसंद करती है।' } },
  { id: 'sea-shark', name: { en: 'Shark', hi: 'शार्क' }, image: '/assets/sea/sea_shark.jpg', fact: { en: 'Sharks are fast ocean swimmers with strong fins.', hi: 'शार्क अपने मजबूत पंखों से समुद्र में बहुत तेज़ तैरती है।' } },
  { id: 'sea-octopus', name: { en: 'Octopus', hi: 'ऑक्टोपस' }, image: '/assets/sea/sea_octopus.jpg', fact: { en: 'An octopus has eight bendy arms and three tiny hearts!', hi: 'ऑक्टोपस के आठ लचीले हाथ और तीन छोटे दिल होते हैं।' } },
  { id: 'sea-turtle', name: { en: 'Sea Turtle', hi: 'समुद्री कछुआ' }, image: '/assets/sea/sea_turtle.jpg', fact: { en: 'Sea turtles swim gracefully for long distances across oceans.', hi: 'समुद्री कछुआ पानी में बहुत आराम से दूर तक तैरता है।' } },
  { id: 'sea-starfish', name: { en: 'Starfish', hi: 'स्टारफ़िश' }, image: '/assets/sea/sea_starfish.jpg', fact: { en: 'Starfish are shaped like stars and rest gently on sandy reefs.', hi: 'स्टारफ़िश तारे जैसी दिखती है और समुद्र के तल पर रहती है।' } },
  { id: 'sea-seahorse', name: { en: 'Seahorse', hi: 'समुद्री घोड़ा' }, image: '/assets/sea/sea_seahorse.jpg', fact: { en: 'This tiny curly-tailed fish swims standing upright.', hi: 'घुमावदार पूंछ वाली यह प्यारी मछली सीधे खड़े होकर तैरती है।' } },
  { id: 'sea-crab', name: { en: 'Crab', hi: 'केकड़ा' }, image: '/assets/sea/sea_crab.jpg', fact: { en: 'Crabs walk sideways along the beach with two snappy claws.', hi: 'केकड़ा समुद्र के किनारे तिरछा चलता है।' } },
  { id: 'sea-jellyfish', name: { en: 'Jellyfish', hi: 'जेलीफ़िश' }, image: '/assets/sea/sea_jellyfish.jpg', fact: { en: 'Jellyfish float softly like glowing umbrellas underwater.', hi: 'जेलीफ़िश पानी में रंगीन छतरी की तरह तैरती है।' } },
  { id: 'sea-clownfish', name: { en: 'Clownfish', hi: 'क्लाउनफ़िश' }, image: '/assets/sea/sea_clownfish.jpg', fact: { en: 'Bright orange clownfish hide happily among soft sea corals.', hi: 'चमकीली नारंगी क्लाउनफ़िश रंगीन मूंगों के बीच रहती है।' } },
  { id: 'sea-seal', name: { en: 'Seal', hi: 'सील' }, image: '/assets/sea/sea_seal.jpg', fact: { en: 'Seals love clapping their flippers and resting on sunny rocks.', hi: 'सील धूप में आराम करती है और पानी में गोते लगाती है।' } },
  { id: 'sea-sub', name: { en: 'Yellow Submarine', hi: 'पीली पनडुब्बी' }, image: '/assets/sea/sea_submarine.jpg', fact: { en: 'Explorers dive safely inside a submarine to see deep sea life.', hi: 'पनडुब्बी से हम समुद्र के भीतर की सुंदर दुनिया देख सकते हैं।' } },
];

export const RHYMES: RhymeItem[] = [
  {
    id: 'rhyme-sun',
    color: '#fef3c7',
    title: { en: 'Hello Morning Sun', hi: 'सुप्रभात प्यारे सूरज' },
    lines: [
      { en: 'Golden sun wakes up the sky,', hi: 'सुनहरा सूरज जगाए आसमान,' },
      { en: 'Little birds begin to fly.', hi: 'छोटी चिड़ियाँ भरें ऊँची उड़ान।' },
      { en: 'Brush your teeth and give a grin,', hi: 'दांत साफ कर मुस्काओ प्यारे,' },
      { en: 'Happy learning will begin!', hi: 'आज के सुंदर दिन हमारे!' },
    ],
  },
  {
    id: 'rhyme-rain',
    color: '#e0f2fe',
    title: { en: 'Pitter Patter Raindrops', hi: 'टिप-टिप बारिश रानी' },
    lines: [
      { en: 'Pitter patter falls the rain,', hi: 'टिप-टिप बरसे बादल प्यारे,' },
      { en: 'Dancing on my window pane.', hi: 'चमकें पानी के फुहारे।' },
      { en: 'Paper boats go sailing slow,', hi: 'कागज़ की नाव चली है आज,' },
      { en: 'Watch the pretty rainbow glow!', hi: 'इंद्रधनुष ने सजाया ताज!' },
    ],
  },
  {
    id: 'rhyme-star',
    color: '#ede9fe',
    title: { en: 'Sleepy Little Star', hi: 'चमकता छोटा तारा' },
    lines: [
      { en: 'High above the silver moon,', hi: 'चंदा मामा के संग-संग,' },
      { en: 'Stars are singing a sweet tune.', hi: 'तारे झिलमिल करें उमंग।' },
      { en: 'Close your eyes and rest tonight,', hi: 'मीठी नींद में खो जाएं हम,' },
      { en: 'Dreaming of tomorrow bright.', hi: 'सवेरे फिर खेलेंगे कदम-कदम।' },
    ],
  },
  {
    id: 'rhyme-train',
    color: '#dcfce7',
    title: { en: 'Chuk-Chuk Toy Train', hi: 'छुक-छुक रेलगाड़ी' },
    lines: [
      { en: 'Chuk-chuk goes the happy train,', hi: 'छुक-छुक चलती रेलगाड़ी,' },
      { en: 'Past the hills and mango lane.', hi: 'हरा खेत और आम की बाड़ी।' },
      { en: 'All my friends sit in a row,', hi: 'सारे दोस्त बैठे एक कतार,' },
      { en: 'Clap and cheer, away we go!', hi: 'ताली बजाकर चलें उस पार!' },
    ],
  },
  {
    id: 'rhyme-mango',
    color: '#ffedd5',
    title: { en: 'Sweet Yellow Mango', hi: 'मीठा पीला आम' },
    lines: [
      { en: 'Yellow mango, round and sweet,', hi: 'पीला-पीला मीठा आम,' },
      { en: 'Summer gives a tasty treat.', hi: 'फलों का राजा इसका नाम।' },
      { en: 'Share a slice with mom and dad,', hi: 'मम्मी-पापा के संग खाओ,' },
      { en: 'Sharing makes our whole home glad!', hi: 'सबको खुश करके मुस्काओ!' },
    ],
  },
  {
    id: 'rhyme-hands',
    color: '#fce7f3',
    title: { en: 'Clean Little Hands', hi: 'साफ-सुथरे नन्हे हाथ' },
    lines: [
      { en: 'Soap and bubbles, scrub and rub,', hi: 'साबुन लगाकर हाथ मलें,' },
      { en: 'Splish and splash inside the tub.', hi: 'साफ रहें तो सदा खिलें।' },
      { en: 'Tiny germs all run away,', hi: 'कीटाणु सारे भाग जाएं,' },
      { en: 'We stay healthy every day!', hi: 'हम स्वस्थ रहकर खेलें-गाएं!' },
    ],
  },
];

export const STORIES: StoryItem[] = [
  {
    id: 'story-bunny',
    title: { en: 'Bunny and the Wooden Bridge', hi: 'खरगोश और लकड़ी का पुल' },
    image: '/src/assets/images/story_magic_forest_1798093798991.jpg',
    moral: { en: 'Kindness and helping others bring smiles to everyone.', hi: 'दयालुता और दूसरों की मदद सबको खुशी देती है।' },
    pages: [
      {
        en: 'One sunny morning, little Tara saw a shy bunny waiting beside a sparkling river.',
        hi: 'एक सुहानी सुबह, छोटी तारा ने चमकती नदी के पास एक नन्हे खरगोश को देखा।',
      },
      {
        en: 'She gently held Bunny’s paw and helped him cross the little wooden bridge.',
        hi: 'उसने प्यार से खरगोश का हाथ थामा और लकड़ी का छोटा पुल पार कराया।',
      },
      {
        en: 'Soon butterflies danced around them, and both friends laughed in the tulip garden.',
        hi: 'जल्द ही रंगीन तितलियाँ चारों ओर नाचने लगीं और दोनों दोस्त फूलों के बगीचे में खूब खेले।',
      },
    ],
  },
  {
    id: 'story-moon',
    title: { en: 'Mira’s Paper Rocket', hi: 'मीरा का कागज़ वाला रॉकेट' },
    image: '/src/assets/images/story_space_cloud_1798093800614.jpg',
    moral: { en: 'Curiosity helps us discover wonderful new things.', hi: 'जिज्ञासा और सवाल हमें नई चीज़ें सिखाते हैं।' },
    pages: [
      {
        en: 'Curious Mira folded a shiny blue rocket and imagined floating past soft white clouds.',
        hi: 'जिज्ञासु मीरा ने एक चमकता नीला रॉकेट बनाया और सफेद बादलों के ऊपर उड़ने की कल्पना की।',
      },
      {
        en: 'She counted every twinkling star aloud from one to ten and waved hello to the Moon.',
        hi: 'उसने एक से दस तक झिलमिल तारे गिने और चंदा मामा को हाथ हिलाकर नमस्ते कहा।',
      },
      {
        en: 'When morning came, she opened her science picture book to learn even more about planets.',
        hi: 'सुबह होते ही उसने ग्रहों के बारे में और जानने के लिए अपनी किताब खोली।',
      },
    ],
  },
  {
    id: 'story-family',
    title: { en: 'The Warm Diya Evening', hi: 'दीयों की प्यारी शाम' },
    image: '/src/assets/images/sanskar_ceremony_1798284953253.jpg',
    moral: { en: 'Spending joyful time with family is the brightest gift.', hi: 'परिवार के साथ प्यार से समय बिताना सबसे सुंदर उपहार है।' },
    pages: [
      {
        en: 'Ananya and Aarav helped their parents place marigold flowers around the home.',
        hi: 'अनन्या और आरव ने मम्मी-पापा के साथ घर में गेंदे के सुंदर फूल सजाए।',
      },
      {
        en: 'Together they lit one warm diya and sang a sweet thank-you song for their loving home.',
        hi: 'सबने मिलकर एक प्यारा दीया जलाया और खुशहाल घर के लिए धन्यवाद गीत गाया।',
      },
      {
        en: 'Their baby brother clapped happily, filling the whole room with laughter.',
        hi: 'छोटे भैया ने खुश होकर ताली बजाई और पूरा घर हंसी से खिल उठा।',
      },
    ],
  },
  {
    id: 'story-ocean',
    title: { en: 'The Friendly Blue Whale', hi: 'मिलनसार नीली व्हेल' },
    image: '/src/assets/images/ocean_world_scene_1798284953517.jpg',
    moral: { en: 'Keeping water clean keeps our animal friends safe.', hi: 'पानी को साफ रखने से सभी जीव सुरक्षित रहते हैं।' },
    pages: [
      {
        en: 'Deep under the blue waves lived a gentle whale who loved greeting dolphins and turtles.',
        hi: 'नीली लहरों के नीचे एक प्यारी व्हेल रहती थी जो डॉल्फिन और कछुए से दोस्ती करती थी।',
      },
      {
        en: 'One day, a yellow submarine visited, and the children promised never to throw plastic in water.',
        hi: 'एक दिन पीली पनडुब्बी आई और बच्चों ने वादा किया कि वे पानी में कचरा कभी नहीं फेंकेंगे।',
      },
      {
        en: 'All the ocean creatures cheered with shiny bubbles in the sparkling clean sea.',
        hi: 'साफ समुद्र में चमकते बुलबुलों के साथ सभी समुद्री जीव खुशी से झूम उठे।',
      },
    ],
  },
];

export const MANTRAS: MantraItem[] = [
  {
    id: 'mantra-hanuman-chalisa',
    title: { en: 'Complete Shri Hanuman Chalisa', hi: 'सम्पूर्ण श्री हनुमान चालीसा' },
    image: '/src/assets/images/mantra_hanuman_1798109461337.jpg',
    chant: `दोहा:
श्रीगुरु चरन सरोज रज, निज मनु मुकुरु सुधारि।
बरनऊँ रघुबर बिमल जसु, जो दायकु फल चारि॥
बुद्धिहीन तनु जानिके, सुमिरौं पवन-कुमार।
बल बुद्धि बिद्या देहु मोहिं, हरहु कलेस बिकार॥

चौपाई:
जय हनुमान ज्ञान गुन सागर। जय कपीस तिहुँ लोक उजागर॥ १॥
राम दूत अतुलित बल धामा। अंजनि-पुत्र पवनसुत नामा॥ २॥
महाबीर बिक्रम बजरंगी। कुमति निवार सुमति के संगी॥ ३॥
कंचन बरन बिराज सुबेसा। कानन कुंडल कुंचित केसा॥ ४॥
हाथ बज्र औ ध्वजा बिराजै। काँधे मूँज जनेऊ साजै॥ ५॥
संकर सुवन केसरीनंदन। तेज प्रताप महा जग बंदन॥ ६॥
बिद्यावान गुनी अति चातुर। राम काज करिबे को आतुर॥ ७॥
प्रभु चरित्र सुनिबे को रसिया। राम लखन सीता मन बसिया॥ ८॥
सूक्ष्म रूप धरि सियहिं दिखावा। बिकट रूप धरि लंक जरावा॥ ९॥
भीम रूप धरि असुर सँहारे। रामचंद्र के काज सँवारे॥ १०॥
लाय सजीवन लखन जियाये। श्रीरघुबीर हरषि उर लाये॥ ११॥
रघुपति कीन्ही बहुत बड़ाई। तुम मम प्रिय भरतहि सम भाई॥ १२॥
सहस बदन तुम्हरो जस गावैं। अस कहि श्रीपति कंठ लगावैं॥ १३॥
सनकादिक ब्रह्मादि मुनीसा। नारद सारद सहित अहीसा॥ १४॥
जम कुबेर दिगपाल जहाँ ते। कबि कोबिद कहि सके कहाँ ते॥ १५॥
तुम उपकार सुग्रीवहिं कीन्हा। राम मिलाय राज पद दीन्हा॥ १६॥
तुम्हरो मंत्र बिभीषन माना। लंकेस्वर भए सब जग जाना॥ १७॥
जुग सहस्र जोजन पर भानू। लील्यो ताहि मधुर फल जानू॥ १८॥
प्रभु मुद्रिका मेलि मुख माहीं। जलधि लाँघि गये अचरज नाहीं॥ १९॥
दुर्गम काज जगत के जेते। सुगम अनुग्रह तुम्हरे तेते॥ २०॥
राम दुआरे तुम रखवारे। होत न आज्ञा बिनु पैसारे॥ २१॥
सब सुख लहै तुम्हारी सरना। तुम रक्षक काहू को डर ना॥ २२॥
आपन तेज सम्हारो आपै। तीनों लोक हाँक तें काँपै॥ २३॥
भूत पिसाच निकट नहिं आवै। महाबीर जब नाम सुनावै॥ २४॥
नासै रोग हरै सब पीरा। जपत निरंतर हनुमत बीरा॥ २५॥
संकट तें हनुमान छुड़ावै। मन क्रम बचन ध्यान जो लावै॥ २६॥
सब पर राम तपस्वी राजा। तिन के काज सकल तुम साजा॥ २७॥
और मनोरथ जो कोई लावै। सोइ अमित जीवन फल पावै॥ २८॥
चारों जुग परताप तुम्हारा। है परसिद्ध जगत उजियारा॥ २९॥
साधु-संत के तुम रखवारे। असुर निकंदन राम दुलारे॥ ३०॥
अष्ट सिद्धि नौ निधि के दाता। अस बर दीन जानकी माता॥ ३१॥
राम रसायन तुम्हरे पासा। सदा रहो रघुपति के दासा॥ ३२॥
तुम्हरे भजन राम को पावै। जनम-जनम के दुख बिसरावै॥ ३३॥
अंतकाल रघुबर पुर जाई। जहाँ जन्म हरि-भक्त कहाई॥ ३४॥
और देवता चित्त न धरई। हनुमत सेइ सर्ब सुख करई॥ ३५॥
संकट कटै मिटै सब पीरा। जो सुमिरै हनुमत बलबीरा॥ ३६॥
जै जै जै हनुमान गोसाईं। कृपा करहु गुरुदेव की नाईं॥ ३७॥
जो सत बार पाठ कर कोई। छूटहि बंदि महा सुख होई॥ ३८॥
जो यह पढ़ै हनुमान चालीसा। होय सिद्धि साखी गौरीसा॥ ३९॥
तुलसीदास सदा हरि चेरा। कीजै नाथ हृदय महँ डेरा॥ ४०॥

दोहा:
पवनतनय संकट हरन, मंगल मूरति रूप।
राम लखन सीता सहित, हृदय बसहु सुर भूप॥`,
    meaning: {
      en: 'The complete sacred hymn of 40 verses praising Lord Hanuman’s courage, devotion, wisdom, and blessings for strength and peace.',
      hi: 'भगवान श्री हनुमान जी की शक्ति, भक्ति, बुद्धि और संकटों से रक्षा के लिए संपूर्ण 40 चौपाइयों व दोहों सहित श्री हनुमान चालीसा।',
    },
  },
  {
    id: 'mantra-vishnu',
    title: { en: 'Complete Shri Vishnu Mantra', hi: 'सम्पूर्ण श्री विष्णु मंत्र व स्तुति' },
    image: '/src/assets/images/mantra_vishnu_1798109459754.jpg',
    chant: `ॐ नमो भगवते वासुदेवाय॥

शान्ताकारं भुजगशयनं पद्मनाभं सुरेशं,
विश्वाधारं गगनसदृशं मेघवर्णं शुभाङ्गम्।
लक्ष्मीकान्तं कमलनयनं योगिभिर्ध्यानगम्यं,
वन्दे विष्णुं भवभयहरं सर्वलोकैकनाथम्॥

मंगलं भगवान विष्णुः, मंगलं गरुडध्वजः।
मंगलं पुण्डरीकाक्षः, मंगलाय तनो हरिः॥

ॐ नारायणाय विद्महे। वासुदेवाय धीमहि। तन्नो विष्णुः प्रचोदयात्॥`,
    meaning: {
      en: 'Complete sacred prayer to Lord Vishnu, peaceful protector of the universe, praying for auspiciousness, calm minds, and blessings.',
      hi: 'सम्पूर्ण संसार के पालनहार शांत स्वरूप भगवान श्री विष्णु का पूर्ण मंत्र, शांताकारं स्तुति, मंगल श्लोक और श्री विष्णु गायत्री मंत्र।',
    },
  },
  {
    id: 'mantra-ganesha',
    title: { en: 'Ganesh Vandana', hi: 'गणेश वंदना' },
    image: '/src/assets/images/mantra_ganesha_1798109460347.jpg',
    chant: `वक्रतुण्ड महाकाय, सूर्यकोटि समप्रभ।
निर्विघ्नं कुरु मे देव, सर्वकार्येषु सर्वदा॥

ॐ गं गणपतये नमः॥`,
    meaning: {
      en: 'Dear Lord Ganesha, shining bright like a million suns, bless our good work to go smoothly.',
      hi: 'हे भगवान गणेश, करोड़ों सूर्यों के समान तेजस्वी, मेरे सभी अच्छे काम बिना किसी बाधा के पूरे करें।',
    },
  },
  {
    id: 'mantra-gayatri',
    title: { en: 'Gayatri Mantra', hi: 'गायत्री मंत्र' },
    image: '/src/assets/images/mantra_gayatri_1798109460198.jpg',
    chant: `ॐ भूर्भुवः स्वः।
तत्सवितुर्वरेण्यं, भर्गो देवस्य धीमहि।
धियो यो नः प्रचोदयात्॥`,
    meaning: {
      en: 'May the bright divine light guide our minds toward wisdom, truth, and kindness.',
      hi: 'वह परम प्रकाश हमारी बुद्धि को सही, सच्चे और अच्छे मार्ग की ओर प्रेरित करे।',
    },
  },
  {
    id: 'mantra-saraswati',
    title: { en: 'Saraswati Vandana', hi: 'सरस्वती वंदना' },
    image: '/src/assets/images/mantra_saraswati_1798109460652.jpg',
    chant: `या कुन्देन्दुतुषारहारधवला, या शुभ्रवस्त्रावृता।
या वीणावरदण्डमण्डितकरा, या श्वेतपद्मासना।
या ब्रह्माच्युतशङ्करप्रभृतिभिर्देवैः सदा वन्दिता,
सा मां पातु सरस्वती भगवती निःशेषजाड्यापहा॥`,
    meaning: {
      en: 'We bow to Goddess Saraswati, symbol of learning, music, purity, and bright curiosity.',
      hi: 'ज्ञान, संगीत और स्वच्छ विचार की देवी माँ सरस्वती को हमारा प्रेमपूर्वक नमन।',
    },
  },
  {
    id: 'mantra-peace',
    title: { en: 'Morning Gratitude Shloka', hi: 'प्रातः धन्यवाद श्लोक' },
    image: '/src/assets/images/mantra_ganesha_1798109460347.jpg',
    chant: `कराग्रे वसते लक्ष्मीः, करमध्ये सरस्वती।
करमूले तु गोविन्दः, प्रभाते करदर्शनम्॥`,
    meaning: {
      en: 'Every morning, look at your palms and thank the gifts of effort, learning, and kindness.',
      hi: 'सुबह अपने हाथों को देखकर मेहनत, विद्या और अच्छे कर्मों के लिए धन्यवाद कहें।',
    },
  },
];

export const WONDERS: WonderItem[] = [
  { id: 'w-taj', title: { en: 'Taj Mahal', hi: 'ताज महल' }, country: { en: 'Agra, India', hi: 'आगरा, भारत' }, image: '/src/assets/images/wonder_taj_mahal_1798284955395.jpg', fact: { en: 'A shining white marble monument celebrated worldwide for its beauty.', hi: 'सफेद संगमरमर से बना भारत का सबसे प्रसिद्ध ऐतिहासिक स्मारक।' } },
  { id: 'w-wall', title: { en: 'Great Wall', hi: 'चीन की महान दीवार' }, country: { en: 'China', hi: 'चीन' }, image: '/src/assets/images/wonder_great_wall_1798286436220.jpg', fact: { en: 'An extraordinarily long stone wall winding across green mountains.', hi: 'हरे पहाड़ों पर दूर तक फैली हुई दुनिया की सबसे लंबी पत्थर की दीवार।' } },
  { id: 'w-colosseum', title: { en: 'Colosseum', hi: 'कोलोसियम' }, country: { en: 'Rome, Italy', hi: 'रोम, इटली' }, image: '/src/assets/images/wonder_colosseum_1798286438262.jpg', fact: { en: 'A giant ancient oval stone stadium built nearly two thousand years ago.', hi: 'लगभग दो हज़ार साल पहले बना विशाल प्राचीन पत्थर का स्टेडियम।' } },
  { id: 'w-petra', title: { en: 'Petra', hi: 'पेट्रा' }, country: { en: 'Jordan', hi: 'जॉर्डन' }, image: '/src/assets/images/wonder_petra_1798286440292.jpg', fact: { en: 'Famous as the Rose City because buildings are carved inside pink cliffs.', hi: 'गुलाबी चट्टानों को तराश कर बनाया गया सुंदर प्राचीन शहर।' } },
  { id: 'w-machu', title: { en: 'Machu Picchu', hi: 'माचू पिच्चू' }, country: { en: 'Peru', hi: 'पेरू' }, image: '/src/assets/images/wonder_machu_picchu_1798286439423.jpg', fact: { en: 'An ancient hillside village resting high above fluffy mountain clouds.', hi: 'ऊंचे पहाड़ों और बादलों के बीच बसा प्राचीन ऐतिहासिक नगर।' } },
  { id: 'w-chichen', title: { en: 'Chichen Itza', hi: 'चिचेन इट्ज़ा' }, country: { en: 'Mexico', hi: 'मेक्सिको' }, image: '/src/assets/images/wonder_chichen_itza_1798286440858.jpg', fact: { en: 'A stepped stone pyramid built to watch the sun and seasons.', hi: 'सूर्य और मौसम को समझने के लिए बनाया गया सीढ़ीदार पिरामिड।' } },
  { id: 'w-christ', title: { en: 'Christ the Redeemer', hi: 'क्राइस्ट द रिडीमर' }, country: { en: 'Brazil', hi: 'ब्राज़ील' }, image: '/src/assets/images/wonder_christ_redeemer_1798286438557.jpg', fact: { en: 'A tall peaceful statue standing high overlooking Rio de Janeiro.', hi: 'ऊंचे पहाड़ पर स्थित शांति और स्वागत का प्रतीक विशाल प्रतिमा।' } },
];
