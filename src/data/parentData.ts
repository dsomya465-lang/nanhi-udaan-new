import type { BilingualText } from '../types';

export type ParentCategoryId = 'all' | 'habits' | 'screenfree' | 'values' | 'milestones' | 'guide';

export interface ParentTipCard {
  id: string;
  cat: Exclude<ParentCategoryId, 'all'>;
  title: BilingualText;
  body: BilingualText;
  action: BilingualText;
}

export const PARENT_CATEGORIES: Array<{ id: ParentCategoryId; label: BilingualText }> = [
  { id: 'all', label: { en: 'All Tips', hi: 'सभी सुझाव' } },
  { id: 'habits', label: { en: 'Daily Habits', hi: 'अच्छी आदतें' } },
  { id: 'screenfree', label: { en: 'Screen-Free Play', hi: 'बिना मोबाइल खेल' } },
  { id: 'values', label: { en: 'Values & Kindness', hi: 'अच्छे संस्कार' } },
  { id: 'milestones', label: { en: 'Age Milestones', hi: 'उम्र अनुसार सीख' } },
  { id: 'guide', label: { en: 'App Guide', hi: 'ऐप गाइड' } },
];

export const PARENT_TIPS: ParentTipCard[] = [
  {
    id: 'p-1',
    cat: 'habits',
    title: { en: 'Start Mornings With Warm Greetings', hi: 'सुबह की शुरुआत प्यार भरे अभिवादन से' },
    body: {
      en: 'Greet elders cheerfully every morning so children naturally pick up Namaste, Please, Thank You, and Sorry.',
      hi: 'घर में हर सुबह बड़ों का मुस्कुराकर अभिवादन करें, इससे बच्चे खुद नमस्ते, धन्यवाद और कृपया बोलना सीखते हैं।',
    },
    action: { en: 'Try it at breakfast and bedtime.', hi: 'नाश्ते और सोने के समय नियमित अभ्यास करें।' },
  },
  {
    id: 'p-2',
    cat: 'habits',
    title: { en: 'Happy Brushing & Handwashing Song', hi: 'खेल-खेल में दाँत और हाथ की सफाई' },
    body: {
      en: 'Turn the 2-minute brush routine into a cheerful family song instead of rushing with reminders.',
      hi: 'बच्चे को जल्दी-जल्दी टोकने के बजाय दो मिनट का प्यारा गाना गाकर साथ में ब्रश करें।',
    },
    action: { en: 'Brush together morning and night.', hi: 'सुबह और रात दोनों समय साथ में ब्रश करें।' },
  },
  {
    id: 'p-3',
    cat: 'habits',
    title: { en: 'Toy Clean-Up Timer', hi: 'खेल के बाद खिलौने समेटने का नियम' },
    body: {
      en: 'Make tidying fun by racing gently to put blocks and books back into the basket together.',
      hi: 'खेल खत्म होने पर टोकरी में खिलौने और किताबें रखने को मज़ेदार खेल बना दें।',
    },
    action: { en: 'Praise effort warmly after clean-up.', hi: 'खिलौने समेटने पर बच्चे की दिल से तारीफ़ करें।' },
  },
  {
    id: 'p-4',
    cat: 'screenfree',
    title: { en: 'Kitchen Bowl Color Sorting', hi: 'कटोरियों से रंग छांटने का खेल' },
    body: {
      en: 'Use safe pulses, pompoms, or toy blocks to sort by color and size. Builds focus and fine motor skills.',
      hi: 'रंगीन ब्लॉक या बड़े मोतियों को रंग और आकार के अनुसार अलग-अलग कटोरियों में रखवाएं।',
    },
    action: { en: '10 minutes daily builds sharp attention.', hi: 'रोज़ 10 मिनट खेलने से एकाग्रता बढ़ती है।' },
  },
  {
    id: 'p-5',
    cat: 'screenfree',
    title: { en: 'Bedtime Make-Your-Own Story', hi: 'सोने से पहले कल्पना की कहानी' },
    body: {
      en: 'Pick three random objects in the room and weave a funny short story together before sleep.',
      hi: 'कमरे की तीन चीज़ें चुनकर बच्चे के साथ मिलकर एक छोटी-सी मज़ेदार कहानी गढ़ें।',
    },
    action: { en: 'Let your child choose the ending.', hi: 'कहानी का अंत बच्चे को खुद तय करने दें।' },
  },
  {
    id: 'p-6',
    cat: 'screenfree',
    title: { en: 'Outdoor Nature Walk Count', hi: 'टहलते हुए प्रकृति की गिनती' },
    body: {
      en: 'While walking in the park, spot 5 green leaves, 3 birds, and 2 yellow flowers together.',
      hi: 'पार्क में टहलते हुए 5 हरे पत्ते, 3 चिड़ियाँ और 2 पीले फूल साथ में ढूंढें और गिनें।',
    },
    action: { en: 'Talk about textures: smooth, rough, soft.', hi: 'पत्तों और मिट्टी को छूकर नरम-खुरदरा सिखाएं।' },
  },
  {
    id: 'p-7',
    cat: 'values',
    title: { en: 'Model Honest & Calm Words', hi: 'शांति और ईमानदारी का जीवंत उदाहरण' },
    body: {
      en: 'When mistakes happen, respond calmly and solve them together instead of scolding harshly.',
      hi: 'गलती होने पर डाँटने के बजाय शांति से कारण समझकर साथ में सुधारना सिखाएं।',
    },
    action: { en: 'Say thank you when your child tells the truth.', hi: 'सच बोलने पर बच्चे को गले लगाकर धन्यवाद दें।' },
  },
  {
    id: 'p-8',
    cat: 'values',
    title: { en: 'Three Happy Things Every Night', hi: 'रात को तीन अच्छी बातें याद करना' },
    body: {
      en: 'Before lights out, each family member shares one happy moment they feel thankful for today.',
      hi: 'सोने से पहले परिवार के हर सदस्य से दिन की एक प्यारी बात पूछें जिसके लिए वह खुश है।',
    },
    action: { en: 'Builds lasting gratitude and confidence.', hi: 'इससे कृतज्ञता और आत्मविश्वास गहरा होता है।' },
  },
  {
    id: 'p-9',
    cat: 'milestones',
    title: { en: 'Ages 1 to 2: Sounds & First Words', hi: 'उम्र 1 से 2 वर्ष: आवाज़ और पहले शब्द' },
    body: {
      en: 'Point to everyday items, smile warmly, repeat simple words clearly, and sing slow rhymes.',
      hi: 'रोज़ की चीज़ों की ओर इशारा कर धीरे-धीरे साफ़ नाम बोलें और प्यारी लोरियाँ सुनाएं।',
    },
    action: { en: 'Focus on joy, touch, and clear eye contact.', hi: 'बोलते समय बच्चे से आँखें मिलाकर मुस्कुराएं।' },
  },
  {
    id: 'p-10',
    cat: 'milestones',
    title: { en: 'Ages 2 to 4: Colors, Shapes & Values', hi: 'उम्र 2 से 4 वर्ष: रंग, आकार और संस्कार' },
    body: {
      en: 'Explore Kids World stories, Varnamala vowels, English A–Z phonics, and numbers 1–20 playfully.',
      hi: 'कहानियों की दुनिया, स्वर, A से Z फ़ोनिक्स और 1 से 20 गिनती को खेल-खेल में सिखाएं।',
    },
    action: { en: 'Keep sessions short: 10 to 15 minutes.', hi: 'सीखने का समय छोटा और मज़ेदार रखें।' },
  },
  {
    id: 'p-11',
    cat: 'milestones',
    title: { en: 'Ages 4 to 6: Reading & Curiosity', hi: 'उम्र 4 से 6 वर्ष: पढ़ना और सवाल पूछना' },
    body: {
      en: 'Practice Barahkhadi, multiplication tables, and gentle Maths games while answering every "why?" patiently.',
      hi: 'बारहखड़ी, पहाड़े और सरल गणित खेल सिखाएं तथा हर सवाल का धैर्य से उत्तर दें।',
    },
    action: { en: 'Praise curiosity more than perfection.', hi: 'सही उत्तर से ज़्यादा प्रयास की सराहना करें।' },
  },
  {
    id: 'p-12',
    cat: 'guide',
    title: { en: 'Strict Language Switch Guide', hi: 'हिंदी / English बटन कैसे काम करता है' },
    body: {
      en: 'Tap the top-right toggle anytime. Every folder title, lesson, quiz, scanner answer, and voice narration switches cleanly.',
      hi: 'ऊपर दाईं ओर हिंदी / English बटन दबाते ही पूरा ऐप, पाठ, क्विज़ और आवाज़ तुरंत चुनी गई भाषा में बदल जाते हैं।',
    },
    action: { en: 'Try Auto-Play All inside any folder!', hi: 'किसी भी फ़ोल्डर में ऊपर "पूरा सुनें" बटन दबाकर सुनें।' },
  },
  {
    id: 'p-13',
    cat: 'guide',
    title: { en: 'Using the AI Question Scanner Safely', hi: 'सवाल स्कैनर का सही और सुरक्षित उपयोग' },
    body: {
      en: 'Supervise camera photos for homework pages in bright light. Tap Listen to hear step-by-step explanations aloud.',
      hi: 'अच्छी रोशनी में कॉपी या किताब के प्रश्न की साफ़ फ़ोटो लें और "सुनें" दबाकर बच्चों को सरल हल समझाएं।',
    },
    action: { en: 'Works in both Hindi and English.', hi: 'यह चुनी गई भाषा के अनुसार हिंदी या अंग्रेज़ी में हल देता है।' },
  },
];
