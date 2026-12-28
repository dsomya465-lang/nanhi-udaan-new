import type { BilingualText } from '../types';

export interface BodyPartItem {
  id: string;
  name: BilingualText;
  work: BilingualText;
  icon: string;
  bg: string;
}

export interface TouchCard {
  id: string;
  safe: boolean;
  title: BilingualText;
  meaning: BilingualText;
  examples: BilingualText;
  image?: string;
  icon: string;
  bg: string;
}

export const BODY_PARTS: BodyPartItem[] = [
  { id: 'bp-head', name: { en: 'Head', hi: 'सिर' }, work: { en: 'Protects our brain so we can think and learn.', hi: 'दिमाग की रक्षा करता है जिससे हम सोचते और सीखते हैं।' }, icon: '🧠', bg: '#ede9fe' },
  { id: 'bp-hair', name: { en: 'Hair', hi: 'बाल' }, work: { en: 'Keeps our head warm and safe from sunlight.', hi: 'सिर को धूप और ठंड से सुरक्षित रखता है।' }, icon: '💇', bg: '#fef3c7' },
  { id: 'bp-forehead', name: { en: 'Forehead', hi: 'माथा' }, work: { en: 'Shows expressions when we smile or wonder.', hi: 'चेहरे के भाव दिखाता है और आँखों के ऊपर सुरक्षा देता है।' }, icon: '🙂', bg: '#ffedd5' },
  { id: 'bp-eyes', name: { en: 'Eyes', hi: 'आँखें' }, work: { en: 'Help us see colors, books, family, and nature.', hi: 'रंग, किताबें, परिवार और पूरी दुनिया देखने में मदद करती हैं।' }, icon: '👀', bg: '#dbeafe' },
  { id: 'bp-ears', name: { en: 'Ears', hi: 'कान' }, work: { en: 'Help us hear sweet music, stories, and voices.', hi: 'प्यारी आवाज़, संगीत और कहानियाँ सुनने में मदद करते हैं।' }, icon: '👂', bg: '#fce7f3' },
  { id: 'bp-nose', name: { en: 'Nose', hi: 'नाक' }, work: { en: 'Helps us breathe fresh air and smell flowers.', hi: 'साँस लेने और फूलों-खाने की खुशबू सूँघने में मदद करती है।' }, icon: '👃', bg: '#fee2e2' },
  { id: 'bp-cheeks', name: { en: 'Cheeks', hi: 'गाल' }, work: { en: 'Make our smile cute and hold food while chewing.', hi: 'चेहरे की मुस्कान को सुंदर बनाते हैं।' }, icon: '😊', bg: '#ffe4e6' },
  { id: 'bp-mouth', name: { en: 'Mouth', hi: 'मुँह' }, work: { en: 'Helps us speak kind words, eat, and sing.', hi: 'अच्छी बातें बोलने, गाने और खाना खाने में मदद करता है।' }, icon: '👄', bg: '#fecdd3' },
  { id: 'bp-teeth', name: { en: 'Teeth', hi: 'दाँत' }, work: { en: 'Chew tasty healthy food so our tummy stays strong.', hi: 'खाने को अच्छी तरह चबाकर पचाने में मदद करते हैं।' }, icon: '🦷', bg: '#f1f5f9' },
  { id: 'bp-tongue', name: { en: 'Tongue', hi: 'जीभ' }, work: { en: 'Helps us taste sweet, sour, salty food and talk clearly.', hi: 'मीठा-खट्टा स्वाद चखने और साफ़ बोलने में मदद करती है।' }, icon: '👅', bg: '#fbcfe8' },
  { id: 'bp-chin', name: { en: 'Chin', hi: 'ठोड़ी' }, work: { en: 'Supports the lower jaw while chewing and talking.', hi: 'बोलते और चबाते समय निचले जबड़े को सहारा देती है।' }, icon: '😌', bg: '#fef9c3' },
  { id: 'bp-neck', name: { en: 'Neck', hi: 'गर्दन' }, work: { en: 'Connects head to body and helps us look around.', hi: 'सिर को शरीर से जोड़ती है और दाएँ-बाएँ देखने में मदद करती है।' }, icon: '🧣', bg: '#e0f2fe' },
  { id: 'bp-shoulders', name: { en: 'Shoulders', hi: 'कंधे' }, work: { en: 'Hold our arms and help carry our school bag.', hi: 'हाथों को जोड़ते हैं और स्कूल बैग उठाने में मदद करते हैं।' }, icon: '💪', bg: '#dcfce7' },
  { id: 'bp-arms', name: { en: 'Arms', hi: 'बाँहें' }, work: { en: 'Help us lift toys, hug family, and wave hello.', hi: 'खिलौने उठाने, गले लगाने और हाथ हिलाने में मदद करती हैं।' }, icon: '🤗', bg: '#ffedd5' },
  { id: 'bp-elbows', name: { en: 'Elbows', hi: 'कोहनी' }, work: { en: 'Let our arms bend smoothly like hinges.', hi: 'हाथ को आसानी से मोड़ने और सीधा करने में मदद करती है।' }, icon: '🦾', bg: '#ede9fe' },
  { id: 'bp-hands', name: { en: 'Hands', hi: 'हाथ' }, work: { en: 'Help us write, paint, clap, eat, and share.', hi: 'लिखने, चित्र बनाने, ताली बजाने और खाना खाने में मदद करते हैं।' }, icon: '🙌', bg: '#fef3c7' },
  { id: 'bp-fingers', name: { en: 'Fingers', hi: 'उंगलियाँ' }, work: { en: 'Hold pencils carefully and help us count 1 to 10.', hi: 'पेंसिल पकड़ने और गिनती करने में मदद करती हैं।' }, icon: '🖐️', bg: '#e0f2fe' },
  { id: 'bp-chest', name: { en: 'Chest', hi: 'छाती' }, work: { en: 'Protects our loving heart and breathing lungs.', hi: 'हमारे दिल और फेफड़ों की सुरक्षित रक्षा करती है।' }, icon: '🫁', bg: '#dcfce7' },
  { id: 'bp-heart', name: { en: 'Heart', hi: 'दिल (हृदय)' }, work: { en: 'Pumps blood to every part of our body day and night.', hi: 'पूरे शरीर में दिन-रात खून पहुँचाता है।' }, icon: '❤️', bg: '#fee2e2' },
  { id: 'bp-stomach', name: { en: 'Stomach', hi: 'पेट' }, work: { en: 'Digests healthy food to give us energy to play.', hi: 'खाना पचाकर खेलने और बढ़ने की ताकत देता है।' }, icon: '🍎', bg: '#fef9c3' },
  { id: 'bp-back', name: { en: 'Back', hi: 'पीठ' }, work: { en: 'Holds our spine straight so we sit and stand tall.', hi: 'रीढ़ की हड्डी को सीधा रखकर खड़े रहने और बैठने में मदद करती है।' }, icon: '🧍', bg: '#e0e7ff' },
  { id: 'bp-legs', name: { en: 'Legs', hi: 'पैर (टांगें)' }, work: { en: 'Help us walk, run, jump, dance, and cycle.', hi: 'चलने, दौड़ने, कूदने और साइकिल चलाने में मदद करती हैं।' }, icon: '🦵', bg: '#dcfce7' },
  { id: 'bp-knees', name: { en: 'Knees', hi: 'घुटने' }, work: { en: 'Bend our legs so we can sit, hop, and play sports.', hi: 'पैर मोड़ने, बैठने और उछलने में मदद करते हैं।' }, icon: '🏃', bg: '#fae8ff' },
  { id: 'bp-feet', name: { en: 'Feet & Toes', hi: 'पंजे और उंगलियाँ' }, work: { en: 'Balance our whole body while standing and walking.', hi: 'चलते और खड़े रहते समय शरीर का संतुलन बनाते हैं।' }, icon: '🦶', bg: '#ffedd5' },
];

export const TOUCH_LESSONS: TouchCard[] = [
  {
    id: 'touch-good',
    safe: true,
    title: { en: 'Good Touch (Safe Touch)', hi: 'गुड टच (सुरक्षित स्पर्श)' },
    meaning: {
      en: 'A touch that makes you feel happy, loved, proud, comfortable, and completely safe.',
      hi: 'ऐसा स्पर्श जिससे आपको खुशी, प्यार, आराम और सुरक्षित महसूस हो।',
    },
    examples: {
      en: 'Mom or Dad’s warm hug, a friendly high-five, holding hands while crossing the road, or a pat on the back for doing well.',
      hi: 'मम्मी-पापा की प्यारी झप्पी, दोस्त से हाई-फाइव, सड़क पार करते समय हाथ पकड़ना, या शाबाशी की थपकी।',
    },
    image: '/src/assets/images/good_touch_3d_1798483065590.jpg',
    icon: '💚',
    bg: '#dcfce7',
  },
  {
    id: 'touch-bad',
    safe: false,
    title: { en: 'Bad Touch (Unsafe Touch)', hi: 'बैड टच (असुरक्षित स्पर्श)' },
    meaning: {
      en: 'Any touch that makes you feel scared, sad, uncomfortable, confused, or asks you to keep a secret.',
      hi: 'ऐसा कोई भी स्पर्श जिससे डर, बुरा, असहज लगे या कोई इसे छिपाने (सीक्रेट रखने) को कहे।',
    },
    examples: {
      en: 'Remember the Swimsuit Rule: the private areas covered by your swimsuit belong ONLY to you. Nobody may touch them (except parents or a doctor with parents present for health/cleaning).',
      hi: 'याद रखें: आपके शरीर के निजी हिस्से केवल आपके हैं। कोई भी उन्हें नहीं छू सकता (सिर्फ़ देखभाल के लिए मम्मी-पापा या उनके सामने डॉक्टर)।',
    },
    image: '/src/assets/images/bad_touch_3d_safe_1798483062848.jpg',
    icon: '🛑',
    bg: '#fee2e2',
  },
];

export const SAFETY_STEPS = [
  {
    id: 'step-no',
    step: '1',
    title: { en: 'Say NO Loudly', hi: 'ज़ोर से "ना" बोलो' },
    desc: { en: 'Use a strong, clear voice: "NO! Stop! Do not touch me!"', hi: 'साफ़ और तेज़ आवाज़ में कहें: "नहीं! रुक जाओ! मुझे मत छुओ!"' },
    icon: '✋',
    color: '#fecaca',
  },
  {
    id: 'step-go',
    step: '2',
    title: { en: 'GO Away Safely', hi: 'तुरंत दूर भागो' },
    desc: { en: 'Run quickly to a bright place near your parents, teacher, or family.', hi: 'वहाँ से तुरंत हटकर मम्मी-पापा, शिक्षक या सुरक्षित जगह पर जाएँ।' },
    icon: '🏃',
    color: '#fde68a',
  },
  {
    id: 'step-tell',
    step: '3',
    title: { en: 'TELL a Trusted Adult', hi: 'भरोसेमंद बड़ों को बताओ' },
    desc: { en: 'Tell Mom, Dad, Grandparents, or Teacher right away. Never keep unsafe secrets!', hi: 'तुरंत मम्मी, पापा, दादा-दादी या टीचर को बताएं। डरावनी बात कभी न छिपाएं!' },
    icon: '🗣️',
    color: '#bbf7d0',
  },
];
