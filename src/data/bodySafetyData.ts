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

export interface TouchExampleItem {
  id: string;
  safe: boolean;
  icon: string;
  title: BilingualText;
  desc: BilingualText;
}

export const TOUCH_EXAMPLES: TouchExampleItem[] = [
  { id: 'ex-good-hug', safe: true, icon: '🫂', title: { en: 'Mom & Dad’s Warm Hug', hi: 'मम्मी-पापा की प्यारी झप्पी' }, desc: { en: 'A loving hug from parents when you wake up or come home makes you feel safe and happy.', hi: 'सुबह उठने या घर लौटने पर मम्मी-पापा की झप्पी से प्यार और सुरक्षित महसूस होता है।' } },
  { id: 'ex-good-bless', safe: true, icon: '🙏', title: { en: 'Grandparents’ Blessing', hi: 'दादा-दादी का आशीर्वाद' }, desc: { en: 'A gentle pat on the head from Dadi, Dada, Nani, or Nana when they bless you.', hi: 'जब दादी-दादा या नानी-नाना प्यार से सिर पर हाथ रखकर आशीर्वाद देते हैं।' } },
  { id: 'ex-good-highfive', safe: true, icon: '🙌', title: { en: 'High-Five & Handshake', hi: 'हाई-फ़ाइव और हाथ मिलाना' }, desc: { en: 'Friendly high-five or shaking hands with classmates after winning a game.', hi: 'खेल जीतने या मिलने पर दोस्त से खुशी से हाथ मिलाना या हाई-फ़ाइव करना।' } },
  { id: 'ex-good-road', safe: true, icon: '🤝', title: { en: 'Holding Hands on Road', hi: 'सड़क पार करते हाथ पकड़ना' }, desc: { en: 'Parents holding your hand tightly while crossing a busy street to keep you safe.', hi: 'भीड़ या सड़क पार करते समय सुरक्षा के लिए मम्मी-पापा का हाथ पकड़ना।' } },
  { id: 'ex-good-pat', safe: true, icon: '🌟', title: { en: 'Teacher’s Pat on Back', hi: 'टीचर की शाबाशी' }, desc: { en: 'A cheerful gentle pat on the shoulder or back when you do great homework.', hi: 'अच्छा काम करने पर टीचर का कंधे या पीठ पर हल्की शाबाशी देना।' } },
  { id: 'ex-good-doctor', safe: true, icon: '🩺', title: { en: 'Doctor with Parents Present', hi: 'मम्मी-पापा के सामने डॉक्टर जाँच' }, desc: { en: 'A doctor checking your tummy or throat ONLY when Mom or Dad is standing right beside you.', hi: 'डॉक्टर द्वारा स्वास्थ्य जाँच करना, जब मम्मी या पापा ठीक आपके पास खड़े हों।' } },
  { id: 'ex-bad-private', safe: false, icon: '🚫', title: { en: 'Touching Private Areas', hi: 'निजी अंगों को छूना' }, desc: { en: 'Anyone touching the parts covered by your swimsuit or innerwear is a BAD touch.', hi: 'स्विमसूट या अंडरगारमेंट से ढके हिस्सों को कोई भी छुए तो वह बैड टच है।' } },
  { id: 'ex-bad-hurt', safe: false, icon: '😣', title: { en: 'Hitting, Pinching or Pushing', hi: 'मारना, चिकोटी काटना या धक्का' }, desc: { en: 'Any touch that hurts your body, pulls your hair, slaps, or makes you cry.', hi: 'ऐसा कोई भी स्पर्श जिससे दर्द हो, चोट लगे, कोई मारे या आपको रोना आए।' } },
  { id: 'ex-bad-secret', safe: false, icon: '🤫', title: { en: 'Asking to Keep a Secret', hi: 'बात छिपाने (सीक्रेट) को कहना' }, desc: { en: 'If anyone says "Don’t tell Mom or Dad," it is a BIG warning sign—tell right away!', hi: 'कोई कहे "मम्मी-पापा को मत बताना" — तो यह खतरे की घंटी है, तुरंत घर बताएं!' } },
  { id: 'ex-bad-alone', safe: false, icon: '🚪', title: { en: 'Calling to a Lonely Room', hi: 'अकेली जगह या कमरे में बुलाना' }, desc: { en: 'If someone tries to pull you into a dark or empty room away from your family.', hi: 'अगर कोई परिवार से दूर किसी अंधेरे या अकेले कमरे में चलने को कहे।' } },
  { id: 'ex-bad-force', safe: false, icon: '🙅', title: { en: 'Forced Hug or Kiss', hi: 'ज़बरदस्ती गले लगाना या चूमना' }, desc: { en: 'Even if you know the person, nobody can force a hug or kiss when you feel uncomfortable.', hi: 'भले ही कोई जान-पहचान का हो, अगर आपका मन न हो तो कोई ज़बरदस्ती गले नहीं लगा सकता।' } },
  { id: 'ex-bad-photo', safe: false, icon: '📵', title: { en: 'Secret Photos or Videos', hi: 'बिना बताए फ़ोटो या वीडियो लेना' }, desc: { en: 'Nobody should take photos or videos of you without your parents knowing and allowing it.', hi: 'मम्मी-पापा की अनुमति के बिना किसी को आपकी फ़ोटो या वीडियो नहीं लेने देना चाहिए।' } },
];

export const SECRETS_VS_SURPRISES = [
  { id: 'sec-good', isGood: true, icon: '🎁', title: { en: 'Good Surprise (Safe!)', hi: 'अच्छा सरप्राइज़ (सुरक्षित!)' }, meaning: { en: 'Makes everyone smile and is told very soon—like a birthday gift or party!', hi: 'जिससे सबको खुशी मिले और जो जल्दी ही सबको पता चल जाए!' }, example: { en: 'Hiding Dad’s birthday cake until evening or planning a Mother’s Day card.', hi: 'पापा के जन्मदिन का केक शाम तक छिपाकर रखना या मम्मी के लिए कार्ड बनाना।' } },
  { id: 'sec-bad', isGood: false, icon: '⚠️', title: { en: 'Bad Secret (Tell Immediately!)', hi: 'बुरा सीक्रेट (तुरंत बताएं!)' }, meaning: { en: 'Makes you feel worried, scared, or heavy inside—and someone tells you "never tell".', hi: 'जिससे डर, चिंता या बेचैनी लगे और कोई कहे "किसी को कभी मत बताना"।'}, example: { en: 'Always break a bad secret! Tell Mom, Dad, or Teacher right away—you will never be in trouble.', hi: 'बुरे सीक्रेट को तुरंत तोड़ दें! मम्मी-पापा को बताने पर आपको कभी डाँट नहीं पड़ेगी।' } },
];

export const BODY_RULES_EXTRA = [
  { id: 'br-boss', icon: '👑', title: { en: 'You Are the Boss of Your Body', hi: 'अपने शरीर के बॉस आप खुद हैं' }, desc: { en: 'Your body belongs only to you. You can always say NO to any touch you do not like.', hi: 'आपका शरीर केवल आपका है। जो स्पर्श अच्छा न लगे उसे आप हमेशा "ना" कह सकते हैं।' }, bg: '#f5f3ff' },
  { id: 'br-known', icon: '🛡️', title: { en: 'Rules Apply to Everyone', hi: 'यह नियम सब पर लागू होता है' }, desc: { en: 'Not just strangers—even relatives, neighbours, or older kids must respect your body.', hi: 'सिर्फ़ अजनबी ही नहीं, बल्कि रिश्तेदार, पड़ोसी या बड़े बच्चे भी निजी हिस्सों को नहीं छू सकते।' }, bg: '#ecfeff' },
  { id: 'br-gifts', icon: '🍬', title: { en: 'Say NO to Bribes & Gifts', hi: 'चॉकलेट या तोहफ़े के लालच में न आएं' }, desc: { en: 'Never go anywhere or keep secrets in exchange for candy, toys, or mobile games.', hi: 'चॉकलेट, खिलौना या मोबाइल गेम के लालच में किसी के साथ न जाएं और कोई बात न छिपाएं।' }, bg: '#fff7ed' },
  { id: 'br-fault', icon: '💛', title: { en: 'It Is NEVER Your Fault!', hi: 'इसमें आपकी कभी कोई गलती नहीं!' }, desc: { en: 'If something bad ever happens, you are brave for speaking up—parents will always love and protect you.', hi: 'अगर कभी कुछ बुरा लगे तो डरें नहीं, आप बहुत बहादुर हैं—मम्मी-पापा हमेशा आपका साथ देंगे।' }, bg: '#fefce8' },
];

export const TRUSTED_CIRCLE = [
  { id: 'tr-mom', icon: '👩', name: { en: 'Mother (Mummy)', hi: 'माँ (मम्मी)' }, role: { en: 'Always listens and keeps you safe.', hi: 'हमेशा आपकी बात सुनती हैं और बचाती हैं।' }, bg: '#fdf2f8' },
  { id: 'tr-dad', icon: '👨', name: { en: 'Father (Papa)', hi: 'पिता (पापा)' }, role: { en: 'Your superhero protector every day.', hi: 'हर मुसीबत में आपके साथ खड़े रहते हैं।' }, bg: '#eff6ff' },
  { id: 'tr-grand', icon: '👵', name: { en: 'Grandparents', hi: 'दादा-दादी / नानी-नाना' }, role: { en: 'Loving wise elders at home.', hi: 'घर के प्यार करने वाले बड़े-बुज़ुर्ग।' }, bg: '#fffbeb' },
  { id: 'tr-teacher', icon: '👩‍🏫', name: { en: 'School Teacher', hi: 'स्कूल टीचर' }, role: { en: 'Tell your class teacher at school.', hi: 'स्कूल में कोई परेशानी हो तो टीचर को बताएं।' }, bg: '#ecfdf5' },
  { id: 'tr-police', icon: '👮', name: { en: 'Police (100 / 112)', hi: 'पुलिस (100 / 112)' }, role: { en: 'Call in an emergency anytime.', hi: 'आपात स्थिति में तुरंत मदद के लिए।' }, bg: '#eef2ff' },
  { id: 'tr-childline', icon: '📞', name: { en: 'Child Helpline: 1098', hi: 'चाइल्ड हेल्पलाइन: 1098' }, role: { en: 'Free 24-hour help for children in India.', hi: 'बच्चों के लिए 24 घंटे मुफ़्त मदद नंबर।' }, bg: '#fef2f2' },
];

export const TOUCH_QUIZ = [
  { id: 'qz-1', icon: '🙌', scenario: { en: 'Your best friend gives you a happy high-five after winning a race.', hi: 'दौड़ जीतने पर आपका अच्छा दोस्त खुशी से आपको हाई-फ़ाइव देता है।' }, isGood: true, explain: { en: 'Yes! A friendly high-five feels cheerful and safe—it is a Good Touch.', hi: 'शाबाश! दोस्त से हाई-फ़ाइव खुशी देता है, यह गुड टच है।' } },
  { id: 'qz-2', icon: '🤫', scenario: { en: 'Someone touches you in a way that feels weird and says "Don’t tell Mom or Dad."', hi: 'कोई आपको अजीब तरीके से छूता है और कहता है "मम्मी-पापा को मत बताना।"' }, isGood: false, explain: { en: 'Correct! That is a BAD Touch. Shout NO, move away, and tell Mom or Dad immediately!', hi: 'बिल्कुल सही! यह बैड टच है। ज़ोर से "ना" कहें, दूर जाएं और तुरंत मम्मी-पापा को बताएं!' } },
  { id: 'qz-3', icon: '🩺', scenario: { en: 'The doctor checks your fever with your mother holding your hand.', hi: 'मम्मी का हाथ थामे हुए डॉक्टर आपका बुखार चेक करते हैं।' }, isGood: true, explain: { en: 'Right! A doctor checkup with parents right beside you is a safe Good Touch.', hi: 'सही जवाब! मम्मी-पापा की मौजूदगी में डॉक्टर की जाँच सुरक्षित गुड टच है।' } },
  { id: 'qz-4', icon: '🚪', scenario: { en: 'A stranger offers candy and asks you to come inside a quiet room alone.', hi: 'एक अजनबी टॉफ़ी देकर आपको अकेले शांत कमरे में चलने को कहता है।' }, isGood: false, explain: { en: 'Smart thinking! Never go alone with anyone or take bribes. Run to your parents!', hi: 'बहुत समझदारी! किसी के लालच में न आएं और कभी अकेले न जाएं। मम्मी-पापा के पास भागें!' } },
  { id: 'qz-5', icon: '🤝', scenario: { en: 'Papa holds your hand tightly while crossing a busy road.', hi: 'व्यस्त सड़क पार करते समय पापा आपका हाथ मज़बूती से पकड़ते हैं।' }, isGood: true, explain: { en: 'Yes! Parents hold your hand to protect you—that is a loving Good Touch.', hi: 'बिल्कुल सही! सुरक्षा के लिए पापा का हाथ पकड़ना प्यार भरा गुड टच है।' } },
  { id: 'qz-6', icon: '😣', scenario: { en: 'An older kid pushes or pinches you hard and makes you feel scared.', hi: 'कोई बड़ा बच्चा आपको ज़ोर से धक्का देता या चिकोटी काटता है जिससे डर लगे।' }, isGood: false, explain: { en: 'Correct! Any touch that hurts or scares you is a BAD Touch. Tell your teacher or parents!', hi: 'सही! दर्द या डर देने वाला कोई भी स्पर्श बैड टच है। तुरंत टीचर या मम्मी-पापा को बताएं!' } },
];
