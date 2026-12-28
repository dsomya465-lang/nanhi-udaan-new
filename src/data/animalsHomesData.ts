import type { BilingualText } from '../types';

export interface AnimalHomeItem {
  id: string;
  icon: string;
  babyIcon: string;
  homeIcon: string;
  animal: BilingualText;
  baby: BilingualText;
  home: BilingualText;
  sound: BilingualText;
  bg: string;
  lip: string;
}

export const ANIMALS_HOMES: AnimalHomeItem[] = [
  { id: 'ah-cow', icon: '🐄', babyIcon: '🐮', homeIcon: '🏚️', animal: { en: 'Cow', hi: 'गाय' }, baby: { en: 'Calf', hi: 'बछड़ा' }, home: { en: 'Shed / Barn', hi: 'गौशाला (तबेला)' }, sound: { en: 'Moo', hi: 'अँभा' }, bg: '#fffbeb', lip: '#fde68a' },
  { id: 'ah-lion', icon: '🦁', babyIcon: '🐱', homeIcon: '🪨', animal: { en: 'Lion', hi: 'शेर' }, baby: { en: 'Cub', hi: 'शावक' }, home: { en: 'Den / Cave', hi: 'गुफा (माँद)' }, sound: { en: 'Roar', hi: 'दहाड़' }, bg: '#fff7ed', lip: '#fed7aa' },
  { id: 'ah-dog', icon: '🐕', babyIcon: '🐶', homeIcon: '🏠', animal: { en: 'Dog', hi: 'कुत्ता' }, baby: { en: 'Puppy', hi: 'पिल्ला' }, home: { en: 'Kennel', hi: 'डॉग हाउस (केनेल)' }, sound: { en: 'Bark / Woof', hi: 'भौं-भौं' }, bg: '#fdf2f8', lip: '#fbcfe8' },
  { id: 'ah-cat', icon: '🐈', babyIcon: '🐱', homeIcon: '🧺', animal: { en: 'Cat', hi: 'बिल्ली' }, baby: { en: 'Kitten', hi: 'बिल्ली का बच्चा' }, home: { en: 'Basket / Home', hi: 'टोकरी / घर' }, sound: { en: 'Meow', hi: 'म्याऊँ' }, bg: '#faf5ff', lip: '#e9d5ff' },
  { id: 'ah-horse', icon: '🐎', babyIcon: '🐴', homeIcon: '🏚️', animal: { en: 'Horse', hi: 'घोड़ा' }, baby: { en: 'Foal / Colt', hi: 'बछेड़ा' }, home: { en: 'Stable', hi: 'अस्तबल' }, sound: { en: 'Neigh', hi: 'हिनहिनाहट' }, bg: '#fef3c7', lip: '#fcd34d' },
  { id: 'ah-duck', icon: '🦆', babyIcon: '🐥', homeIcon: '💧', animal: { en: 'Duck', hi: 'बत्तख' }, baby: { en: 'Duckling', hi: 'बत्तख का बच्चा' }, home: { en: 'Pond', hi: 'तालाब' }, sound: { en: 'Quack', hi: 'क्वैक-क्वैक' }, bg: '#ecfeff', lip: '#a5f3fc' },
  { id: 'ah-bird', icon: '🐦', babyIcon: '🐣', homeIcon: '🪺', animal: { en: 'Bird', hi: 'चिड़िया (पक्षी)' }, baby: { en: 'Chick / Hatchling', hi: 'चूज़ा' }, home: { en: 'Nest', hi: 'घोंसला' }, sound: { en: 'Chirp', hi: 'चूँ-चूँ' }, bg: '#f0fdf4', lip: '#bbf7d0' },
  { id: 'ah-hen', icon: '🐔', babyIcon: '🐥', homeIcon: '🛖', animal: { en: 'Hen', hi: 'मुर्गी' }, baby: { en: 'Chick', hi: 'चूज़ा' }, home: { en: 'Coop', hi: 'दरबा' }, sound: { en: 'Cluck', hi: 'कुट-कुट' }, bg: '#fefce8', lip: '#fde68a' },
  { id: 'ah-sheep', icon: '🐑', babyIcon: '🐏', homeIcon: '🏡', animal: { en: 'Sheep', hi: 'भेड़' }, baby: { en: 'Lamb', hi: 'मेमना' }, home: { en: 'Pen / Fold', hi: 'बाड़ा' }, sound: { en: 'Baa', hi: 'मैं-मैं' }, bg: '#f8fafc', lip: '#cbd5e1' },
  { id: 'ah-goat', icon: '🐐', babyIcon: '🐐', homeIcon: '🏡', animal: { en: 'Goat', hi: 'बकरी' }, baby: { en: 'Kid', hi: 'मेमना' }, home: { en: 'Pen / Shed', hi: 'बाड़ा' }, sound: { en: 'Bleat', hi: 'मैं-मैं' }, bg: '#f0fdf4', lip: '#bbf7d0' },
  { id: 'ah-rabbit', icon: '🐇', babyIcon: '🐰', homeIcon: '🕳️', animal: { en: 'Rabbit', hi: 'खरगोश' }, baby: { en: 'Bunny / Kit', hi: 'खरगोश का बच्चा' }, home: { en: 'Burrow', hi: 'बिल' }, sound: { en: 'Squeak', hi: 'धीमी चीं-चीं' }, bg: '#fdf2f8', lip: '#fbcfe8' },
  { id: 'ah-bee', icon: '🐝', babyIcon: '🐛', homeIcon: '🍯', animal: { en: 'Honeybee', hi: 'मधुमक्खी' }, baby: { en: 'Larva', hi: 'लार्वा' }, home: { en: 'Beehive', hi: 'छत्ता' }, sound: { en: 'Buzz', hi: 'भिनभिनाहट' }, bg: '#fefce8', lip: '#fde047' },
  { id: 'ah-spider', icon: '🕷️', babyIcon: '🕷️', homeIcon: '🕸️', animal: { en: 'Spider', hi: 'मकड़ी' }, baby: { en: 'Spiderling', hi: 'छोटी मकड़ी' }, home: { en: 'Web', hi: 'जाला' }, sound: { en: 'Silent', hi: 'चुपचाप रहती है' }, bg: '#f1f5f9', lip: '#cbd5e1' },
  { id: 'ah-frog', icon: '🐸', babyIcon: '🫧', homeIcon: '🪷', animal: { en: 'Frog', hi: 'मेंढक' }, baby: { en: 'Tadpole', hi: 'टैडपोल' }, home: { en: 'Pond', hi: 'तालाब' }, sound: { en: 'Croak', hi: 'टर्र-टर्र' }, bg: '#ecfdf5', lip: '#a7f3d0' },
  { id: 'ah-elephant', icon: '🐘', babyIcon: '🐘', homeIcon: '🌳', animal: { en: 'Elephant', hi: 'हाथी' }, baby: { en: 'Calf', hi: 'हाथी का बच्चा' }, home: { en: 'Forest / Jungle', hi: 'जंगल' }, sound: { en: 'Trumpet', hi: 'चिंघाड़' }, bg: '#eef2ff', lip: '#c7d2fe' },
  { id: 'ah-monkey', icon: '🐒', babyIcon: '🐵', homeIcon: '🌴', animal: { en: 'Monkey', hi: 'बंदर' }, baby: { en: 'Infant', hi: 'बंदर का बच्चा' }, home: { en: 'Tree', hi: 'पेड़' }, sound: { en: 'Chatter', hi: 'खो-खो' }, bg: '#fff7ed', lip: '#fed7aa' },
  { id: 'ah-bear', icon: '🐻', babyIcon: '🧸', homeIcon: '🪨', animal: { en: 'Bear', hi: 'भालू' }, baby: { en: 'Cub', hi: 'शावक' }, home: { en: 'Cave / Den', hi: 'गुफा' }, sound: { en: 'Growl', hi: 'गुर्राना' }, bg: '#fef3c7', lip: '#fde68a' },
  { id: 'ah-ant', icon: '🐜', babyIcon: '🥚', homeIcon: '⛰️', animal: { en: 'Ant', hi: 'चींटी' }, baby: { en: 'Larva', hi: 'लार्वा' }, home: { en: 'Anthill', hi: 'बाँबी' }, sound: { en: 'Tiny Tap', hi: 'चुपचाप काम' }, bg: '#fff1f2', lip: '#fecdd3' },
];
