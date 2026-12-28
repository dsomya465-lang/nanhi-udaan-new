import type { BilingualText } from '../types';

export interface VarnamalaItem {
  char: string;
  wordHi: string;
  wordEn: string;
  icon: string;
  color: string;
  meaning: BilingualText;
}

export interface WordEntry {
  word: string;
  hi: string;
  en: string;
  icon: string;
}

export interface AlphabetItem {
  letter: string;
  phonics: string;
  color: string;
  words: [WordEntry, WordEntry, WordEntry];
}

export interface BuildWordItem {
  id: string;
  letters: string[];
  word: string;
  meaning: BilingualText;
  icon: string;
}

export const SWAR: VarnamalaItem[] = [
  { char: 'अ', wordHi: 'अनार', wordEn: 'Anaar', icon: '🍎', color: '#fee2e2', meaning: { en: 'Pomegranate', hi: 'मीठा अनार' } },
  { char: 'आ', wordHi: 'आम', wordEn: 'Aam', icon: '🥭', color: '#fef3c7', meaning: { en: 'Mango', hi: 'पीला आम' } },
  { char: 'इ', wordHi: 'इमली', wordEn: 'Imli', icon: '🌿', color: '#ecfccb', meaning: { en: 'Tamarind', hi: 'खट्टी इमली' } },
  { char: 'ई', wordHi: 'ईख', wordEn: 'Eekh', icon: '🎋', color: '#dcfce7', meaning: { en: 'Sugarcane', hi: 'मीठा गन्ना' } },
  { char: 'उ', wordHi: 'उल्लू', wordEn: 'Ullu', icon: '🦉', color: '#ffedd5', meaning: { en: 'Owl', hi: 'प्यारा उल्लू' } },
  { char: 'ऊ', wordHi: 'ऊन', wordEn: 'Oon', icon: '🧶', color: '#fce7f3', meaning: { en: 'Wool', hi: 'मुलायम ऊन' } },
  { char: 'ऋ', wordHi: 'ऋषि', wordEn: 'Rishi', icon: '🧘', color: '#fef9c3', meaning: { en: 'Sage', hi: 'ज्ञानी ऋषि' } },
  { char: 'ए', wordHi: 'एड़ी', wordEn: 'Edi', icon: '🦶', color: '#ffe4e6', meaning: { en: 'Heel', hi: 'पैर की एड़ी' } },
  { char: 'ऐ', wordHi: 'ऐनक', wordEn: 'Ainak', icon: '👓', color: '#e0f2fe', meaning: { en: 'Spectacles', hi: 'साफ़ चश्मा' } },
  { char: 'ओ', wordHi: 'ओखली', wordEn: 'Okhli', icon: '🥣', color: '#ede9fe', meaning: { en: 'Mortar', hi: 'मसाला ओखली' } },
  { char: 'औ', wordHi: 'औरत', wordEn: 'Aurat', icon: '👩', color: '#fae8ff', meaning: { en: 'Woman', hi: 'ममतामयी औरत' } },
  { char: 'अं', wordHi: 'अंगूर', wordEn: 'Angoor', icon: '🍇', color: '#f3e8ff', meaning: { en: 'Grapes', hi: 'रसीले अंगूर' } },
  { char: 'अः', wordHi: 'प्रातः', wordEn: 'Praatah', icon: '🌅', color: '#ffedd5', meaning: { en: 'Morning', hi: 'सुहानी सुबह' } },
];

export const VYANJAN: VarnamalaItem[] = [
  { char: 'क', wordHi: 'कमल', wordEn: 'Kamal', icon: '🪷', color: '#fce7f3', meaning: { en: 'Lotus', hi: 'सुंदर कमल' } },
  { char: 'ख', wordHi: 'खरगोश', wordEn: 'Khargosh', icon: '🐇', color: '#f1f5f9', meaning: { en: 'Rabbit', hi: 'प्यारा खरगोश' } },
  { char: 'ग', wordHi: 'गमला', wordEn: 'Gamla', icon: '🪴', color: '#dcfce7', meaning: { en: 'Flower Pot', hi: 'फूलों का गमला' } },
  { char: 'घ', wordHi: 'घर', wordEn: 'Ghar', icon: '🏠', color: '#fef3c7', meaning: { en: 'House', hi: 'अपना घर' } },
  { char: 'ङ', wordHi: 'खाली', wordEn: 'Nga', icon: '✨', color: '#ede9fe', meaning: { en: 'Nasal sound', hi: 'अनुनासिक ध्वनि' } },
  { char: 'च', wordHi: 'चम्मच', wordEn: 'Chammach', icon: '🥄', color: '#e0f2fe', meaning: { en: 'Spoon', hi: 'साफ़ चम्मच' } },
  { char: 'छ', wordHi: 'छाता', wordEn: 'Chhata', icon: '☂️', color: '#fae8ff', meaning: { en: 'Umbrella', hi: 'रंगीन छाता' } },
  { char: 'ज', wordHi: 'जहाज़', wordEn: 'Jahaaz', icon: '🚢', color: '#dbeafe', meaning: { en: 'Ship', hi: 'बड़ा जहाज़' } },
  { char: 'झ', wordHi: 'झंडा', wordEn: 'Jhanda', icon: '🇮🇳', color: '#ffedd5', meaning: { en: 'Flag', hi: 'तिरंगा झंडा' } },
  { char: 'ञ', wordHi: 'खाली', wordEn: 'Nya', icon: '🎵', color: '#f3e8ff', meaning: { en: 'Nasal sound', hi: 'अनुनासिक ध्वनि' } },
  { char: 'ट', wordHi: 'टमाटर', wordEn: 'Tamatar', icon: '🍅', color: '#fee2e2', meaning: { en: 'Tomato', hi: 'लाल टमाटर' } },
  { char: 'ठ', wordHi: 'ठेला', wordEn: 'Thela', icon: '🛒', color: '#fef9c3', meaning: { en: 'Cart', hi: 'सब्ज़ी ठेला' } },
  { char: 'ड', wordHi: 'डमरू', wordEn: 'Damru', icon: '🥁', color: '#ffedd5', meaning: { en: 'Hand Drum', hi: 'बजता डमरू' } },
  { char: 'ढ', wordHi: 'ढोलक', wordEn: 'Dholak', icon: '🪘', color: '#fef3c7', meaning: { en: 'Drum', hi: 'मीठी ढोलक' } },
  { char: 'ण', wordHi: 'किरण', wordEn: 'Kiran', icon: '🌤️', color: '#e0f2fe', meaning: { en: 'Sun Ray', hi: 'सूरज की किरण' } },
  { char: 'त', wordHi: 'तरबूज़', wordEn: 'Tarbooz', icon: '🍉', color: '#dcfce7', meaning: { en: 'Watermelon', hi: 'मीठा तरबूज़' } },
  { char: 'थ', wordHi: 'थर्मस', wordEn: 'Thermas', icon: '🧴', color: '#e0e7ff', meaning: { en: 'Flask', hi: 'पानी का थर्मस' } },
  { char: 'द', wordHi: 'दवा', wordEn: 'Dava', icon: '💊', color: '#ffe4e6', meaning: { en: 'Medicine', hi: 'उपयोगी दवा' } },
  { char: 'ध', wordHi: 'धनुष', wordEn: 'Dhanush', icon: '🏹', color: '#fef3c7', meaning: { en: 'Bow', hi: 'सुंदर धनुष' } },
  { char: 'न', wordHi: 'नल', wordEn: 'Nal', icon: '🚰', color: '#dbeafe', meaning: { en: 'Tap', hi: 'पानी का नल' } },
  { char: 'प', wordHi: 'पतंग', wordEn: 'Patang', icon: '🪁', color: '#fce7f3', meaning: { en: 'Kite', hi: 'उड़ती पतंग' } },
  { char: 'फ', wordHi: 'फल', wordEn: 'Phal', icon: '🍊', color: '#ffedd5', meaning: { en: 'Fruits', hi: 'ताज़े फल' } },
  { char: 'ब', wordHi: 'बत्तख', wordEn: 'Battakh', icon: '🦆', color: '#fef9c3', meaning: { en: 'Duck', hi: 'तैरती बत्तख' } },
  { char: 'भ', wordHi: 'भालू', wordEn: 'Bhaloo', icon: '🐻', color: '#fde68a', meaning: { en: 'Bear', hi: 'प्यारा भालू' } },
  { char: 'म', wordHi: 'मछली', wordEn: 'Machhli', icon: '🐠', color: '#cffafe', meaning: { en: 'Fish', hi: 'रंगीन मछली' } },
  { char: 'य', wordHi: 'यज्ञ', wordEn: 'Yagya', icon: '🪔', color: '#ffedd5', meaning: { en: 'Sacred Lamp', hi: 'शुभ यज्ञ' } },
  { char: 'र', wordHi: 'रथ', wordEn: 'Rath', icon: '🛞', color: '#fef3c7', meaning: { en: 'Chariot', hi: 'सुंदर रथ' } },
  { char: 'ल', wordHi: 'लट्टू', wordEn: 'Lattu', icon: '🪀', color: '#fae8ff', meaning: { en: 'Spinning Top', hi: 'घूमता लट्टू' } },
  { char: 'व', wordHi: 'वन', wordEn: 'Van', icon: '🌳', color: '#dcfce7', meaning: { en: 'Forest', hi: 'हरा वन' } },
  { char: 'श', wordHi: 'शेर', wordEn: 'Sher', icon: '🦁', color: '#fef3c7', meaning: { en: 'Lion', hi: 'बहादुर शेर' } },
  { char: 'ष', wordHi: 'षटकोण', wordEn: 'Shatkon', icon: '⬡', color: '#e0e7ff', meaning: { en: 'Hexagon', hi: 'छह भुजाओं का आकार' } },
  { char: 'स', wordHi: 'सूरज', wordEn: 'Sooraj', icon: '☀️', color: '#fef9c3', meaning: { en: 'Sun', hi: 'चमकता सूरज' } },
  { char: 'ह', wordHi: 'हाथी', wordEn: 'Haathi', icon: '🐘', color: '#e2e8f0', meaning: { en: 'Elephant', hi: 'बड़ा हाथी' } },
  { char: 'क्ष', wordHi: 'क्षत्रिय', wordEn: 'Kshatriya', icon: '🛡️', color: '#ede9fe', meaning: { en: 'Brave Hero', hi: 'वीर रक्षक' } },
  { char: 'त्र', wordHi: 'त्रिशूल', wordEn: 'Trishul', icon: '🔱', color: '#fee2e2', meaning: { en: 'Trident', hi: 'चमकता त्रिशूल' } },
  { char: 'ज्ञ', wordHi: 'ज्ञानी', wordEn: 'Gyaani', icon: '📚', color: '#dcfce7', meaning: { en: 'Wise Person', hi: 'बुद्धिमान ज्ञानी' } },
];

export const WORD_BUILD_LIST: BuildWordItem[] = [
  { id: 'wb-1', letters: ['क', 'म', 'ल'], word: 'कमल', icon: '🪷', meaning: { en: 'Lotus', hi: 'सुंदर कमल फूल' } },
  { id: 'wb-2', letters: ['घ', 'र'], word: 'घर', icon: '🏠', meaning: { en: 'Home', hi: 'हमारा प्यारा घर' } },
  { id: 'wb-3', letters: ['न', 'ल'], word: 'नल', icon: '🚰', meaning: { en: 'Water Tap', hi: 'पानी का नल' } },
  { id: 'wb-4', letters: ['फ', 'ल'], word: 'फल', icon: '🍎', meaning: { en: 'Fruit', hi: 'मीठे ताज़े फल' } },
  { id: 'wb-5', letters: ['म', 'ट', 'र'], word: 'मटर', icon: '🫛', meaning: { en: 'Green Peas', hi: 'हरे-हरे मटर' } },
  { id: 'wb-6', letters: ['ज', 'ल'], word: 'जल', icon: '💧', meaning: { en: 'Water', hi: 'साफ़ पानी (जल)' } },
  { id: 'wb-7', letters: ['ब', 'स'], word: 'बस', icon: '🚌', meaning: { en: 'Bus', hi: 'सवारी बस' } },
  { id: 'wb-8', letters: ['र', 'थ'], word: 'रथ', icon: '🛞', meaning: { en: 'Chariot', hi: 'सुंदर रथ' } },
  { id: 'wb-9', letters: ['क', 'प'], word: 'कप', icon: '☕', meaning: { en: 'Cup', hi: 'दूध का कप' } },
  { id: 'wb-10', letters: ['स', 'ड़', 'क'], word: 'सड़क', icon: '🛣️', meaning: { en: 'Road', hi: 'साफ़ सड़क' } },
  { id: 'wb-11', letters: ['श', 'ह', 'द'], word: 'शहद', icon: '🍯', meaning: { en: 'Honey', hi: 'मीठा शहद' } },
  { id: 'wb-12', letters: ['ब', 'त', 'ख'], word: 'बतख', icon: '🦆', meaning: { en: 'Duck', hi: 'तैरती बत्तख' } },
  { id: 'wb-13', letters: ['क', 'ल', 'म'], word: 'कलम', icon: '🖊️', meaning: { en: 'Pen', hi: 'लिखने की कलम' } },
  { id: 'wb-14', letters: ['न', 'म', 'क'], word: 'नमक', icon: '🧂', meaning: { en: 'Salt', hi: 'खाने का नमक' } },
  { id: 'wb-15', letters: ['भ', 'व', 'न'], word: 'भवन', icon: '🏛️', meaning: { en: 'Building', hi: 'बड़ा भवन' } },
  { id: 'wb-16', letters: ['म', 'ग', 'र'], word: 'मगर', icon: '🐊', meaning: { en: 'Crocodile', hi: 'पानी का मगरमच्छ' } },
  { id: 'wb-17', letters: ['क', 'ल', 'श'], word: 'कलश', icon: '🏺', meaning: { en: 'Sacred Pot', hi: 'पूजा का कलश' } },
  { id: 'wb-18', letters: ['ब', 'ट', 'न'], word: 'बटन', icon: '🔘', meaning: { en: 'Button', hi: 'शर्ट का बटन' } },
  { id: 'wb-19', letters: ['ह', 'ल'], word: 'हल', icon: '🌾', meaning: { en: 'Plough', hi: 'खेत का हल' } },
  { id: 'wb-20', letters: ['व', 'न'], word: 'वन', icon: '🌳', meaning: { en: 'Forest', hi: 'हरा-भरा वन' } },
  { id: 'wb-21', letters: ['श', 'ल', 'ग', 'म'], word: 'शलगम', icon: 'TURN', meaning: { en: 'Turnip', hi: 'गोल शलगम' } },
  { id: 'wb-22', letters: ['अ', 'ज', 'ग', 'र'], word: 'अजगर', icon: '🐍', meaning: { en: 'Python', hi: 'बड़ा अजगर' } },
  { id: 'wb-23', letters: ['ब', 'र', 'ग', 'द'], word: 'बरगद', icon: '🌲', meaning: { en: 'Banyan Tree', hi: 'बड़ा बरगद पेड़' } },
  { id: 'wb-24', letters: ['उ', 'प', 'व', 'न'], word: 'उपवन', icon: '🏞️', meaning: { en: 'Garden', hi: 'सुंदर उपवन' } },
];

// Replace turnip placeholder with proper root veggie emoji
WORD_BUILD_LIST[20].icon = '🧅';

export const BARAHKHADI_MATRAS = ['', 'ा', 'ि', 'ी', 'ु', 'ू', 'े', 'ै', 'ो', 'ौ', 'ं', 'ः'];

export const BARAHKHADI_BASE = VYANJAN.filter((v) => v.char !== 'ङ' && v.char !== 'ञ');

export function buildBarahkhadi(consonant: string): Array<{ syllable: string; matraLabel: string }> {
  const labels = ['अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ए', 'ऐ', 'ओ', 'औ', 'अं', 'अः'];
  return BARAHKHADI_MATRAS.map((matra, idx) => ({
    syllable: consonant + matra,
    matraLabel: labels[idx],
  }));
}

const C = ['#fef3c7', '#e0f2fe', '#fce7f3', '#dcfce7', '#ede9fe', '#ffedd5'];

// Complete A-Z with EXACTLY 3 spellings, bilingual meanings & crisp pictures per letter!
export const ENGLISH_ALPHABETS: AlphabetItem[] = [
  { letter: 'A', phonics: 'aah', color: C[0], words: [{ word: 'Apple', en: 'Apple', hi: 'सेब', icon: '🍎' }, { word: 'Ant', en: 'Ant', hi: 'चींटी', icon: '🐜' }, { word: 'Airplane', en: 'Airplane', hi: 'हवाई जहाज़', icon: '✈️' }] },
  { letter: 'B', phonics: 'buh', color: C[1], words: [{ word: 'Ball', en: 'Ball', hi: 'गेंद', icon: '⚽' }, { word: 'Banana', en: 'Banana', hi: 'केला', icon: '🍌' }, { word: 'Butterfly', en: 'Butterfly', hi: 'तितली', icon: '🦋' }] },
  { letter: 'C', phonics: 'kuh', color: C[2], words: [{ word: 'Cat', en: 'Cat', hi: 'बिल्ली', icon: '🐱' }, { word: 'Car', en: 'Car', hi: 'गाड़ी', icon: '🚗' }, { word: 'Cake', en: 'Cake', hi: 'केक', icon: '🎂' }] },
  { letter: 'D', phonics: 'duh', color: C[3], words: [{ word: 'Duck', en: 'Duck', hi: 'बत्तख', icon: '🦆' }, { word: 'Dog', en: 'Dog', hi: 'कुत्ता', icon: '🐶' }, { word: 'Drum', en: 'Drum', hi: 'ढोल', icon: '🥁' }] },
  { letter: 'E', phonics: 'eh', color: C[4], words: [{ word: 'Elephant', en: 'Elephant', hi: 'हाथी', icon: '🐘' }, { word: 'Egg', en: 'Egg', hi: 'अंडा', icon: '🥚' }, { word: 'Earth', en: 'Earth', hi: 'पृथ्वी', icon: '🌍' }] },
  { letter: 'F', phonics: 'fuh', color: C[5], words: [{ word: 'Fish', en: 'Fish', hi: 'मछली', icon: '🐟' }, { word: 'Flower', en: 'Flower', hi: 'फूल', icon: '🌸' }, { word: 'Frog', en: 'Frog', hi: 'मेंढक', icon: '🐸' }] },
  { letter: 'G', phonics: 'guh', color: C[0], words: [{ word: 'Grapes', en: 'Grapes', hi: 'अंगूर', icon: '🍇' }, { word: 'Giraffe', en: 'Giraffe', hi: 'जिराफ़', icon: '🦒' }, { word: 'Gift', en: 'Gift', hi: 'उपहार', icon: '🎁' }] },
  { letter: 'H', phonics: 'huh', color: C[1], words: [{ word: 'House', en: 'House', hi: 'घर', icon: '🏠' }, { word: 'Horse', en: 'Horse', hi: 'घोड़ा', icon: '🐴' }, { word: 'Honey', en: 'Honey', hi: 'शहद', icon: '🍯' }] },
  { letter: 'I', phonics: 'ih', color: C[2], words: [{ word: 'Ice Cream', en: 'Ice Cream', hi: 'आइसक्रीम', icon: '🍦' }, { word: 'Igloo', en: 'Igloo', hi: 'बर्फ का घर', icon: '🧊' }, { word: 'Insect', en: 'Insect', hi: 'कीड़ा', icon: '🐞' }] },
  { letter: 'J', phonics: 'juh', color: C[3], words: [{ word: 'Juice', en: 'Juice', hi: 'रस', icon: '🧃' }, { word: 'Jeep', en: 'Jeep', hi: 'जीप', icon: '🚙' }, { word: 'Joker', en: 'Joker', hi: 'जोकर', icon: '🤡' }] },
  { letter: 'K', phonics: 'kuh', color: C[4], words: [{ word: 'Kite', en: 'Kite', hi: 'पतंग', icon: '🪁' }, { word: 'Key', en: 'Key', hi: 'चाबी', icon: '🔑' }, { word: 'Kangaroo', en: 'Kangaroo', hi: 'कंगारू', icon: '🦘' }] },
  { letter: 'L', phonics: 'luh', color: C[5], words: [{ word: 'Lion', en: 'Lion', hi: 'शेर', icon: '🦁' }, { word: 'Lotus', en: 'Lotus', hi: 'कमल', icon: '🪷' }, { word: 'Lamp', en: 'Lamp', hi: 'दीपक', icon: '🪔' }] },
  { letter: 'M', phonics: 'muh', color: C[0], words: [{ word: 'Mango', en: 'Mango', hi: 'आम', icon: '🥭' }, { word: 'Moon', en: 'Moon', hi: 'चाँद', icon: '🌙' }, { word: 'Monkey', en: 'Monkey', hi: 'बंदर', icon: '🐵' }] },
  { letter: 'N', phonics: 'nuh', color: C[1], words: [{ word: 'Nest', en: 'Nest', hi: 'घोंसला', icon: '🪹' }, { word: 'Nose', en: 'Nose', hi: 'नाक', icon: '👃' }, { word: 'Notebook', en: 'Notebook', hi: 'कॉपी', icon: '📓' }] },
  { letter: 'O', phonics: 'aw', color: C[2], words: [{ word: 'Orange', en: 'Orange', hi: 'संतरा', icon: '🍊' }, { word: 'Owl', en: 'Owl', hi: 'उल्लू', icon: '🦉' }, { word: 'Octopus', en: 'Octopus', hi: 'ऑक्टोपस', icon: '🐙' }] },
  { letter: 'P', phonics: 'puh', color: C[3], words: [{ word: 'Peacock', en: 'Peacock', hi: 'मोर', icon: '🦚' }, { word: 'Pencil', en: 'Pencil', hi: 'पेंसिल', icon: '✏️' }, { word: 'Parrot', en: 'Parrot', hi: 'तोता', icon: '🦜' }] },
  { letter: 'Q', phonics: 'kwuh', color: C[4], words: [{ word: 'Queen', en: 'Queen', hi: 'रानी', icon: '👸' }, { word: 'Quilt', en: 'Quilt', hi: 'रज़ाई', icon: '🛏️' }, { word: 'Question', en: 'Question', hi: 'सवाल', icon: '❓' }] },
  { letter: 'R', phonics: 'ruh', color: C[5], words: [{ word: 'Rainbow', en: 'Rainbow', hi: 'इंद्रधनुष', icon: '🌈' }, { word: 'Rabbit', en: 'Rabbit', hi: 'खरगोश', icon: '🐇' }, { word: 'Rose', en: 'Rose', hi: 'गुलाब', icon: '🌹' }] },
  { letter: 'S', phonics: 'suh', color: C[0], words: [{ word: 'Sun', en: 'Sun', hi: 'सूरज', icon: '☀️' }, { word: 'Star', en: 'Star', hi: 'तारा', icon: '⭐' }, { word: 'Ship', en: 'Ship', hi: 'जहाज़', icon: '🚢' }] },
  { letter: 'T', phonics: 'tuh', color: C[1], words: [{ word: 'Tree', en: 'Tree', hi: 'पेड़', icon: '🌳' }, { word: 'Tiger', en: 'Tiger', hi: 'बाघ', icon: '🐯' }, { word: 'Train', en: 'Train', hi: 'रेलगाड़ी', icon: '🚂' }] },
  { letter: 'U', phonics: 'uh', color: C[2], words: [{ word: 'Umbrella', en: 'Umbrella', hi: 'छाता', icon: '☂️' }, { word: 'Unicorn', en: 'Unicorn', hi: 'यूनिकॉर्न', icon: '🦄' }, { word: 'Up', en: 'Up', hi: 'ऊपर', icon: '⬆️' }] },
  { letter: 'V', phonics: 'vuh', color: C[3], words: [{ word: 'Van', en: 'Van', hi: 'वैन', icon: '🚐' }, { word: 'Violin', en: 'Violin', hi: 'वायलिन', icon: '🎻' }, { word: 'Vegetable', en: 'Vegetable', hi: 'सब्ज़ी', icon: '🥕' }] },
  { letter: 'W', phonics: 'wuh', color: C[4], words: [{ word: 'Watermelon', en: 'Watermelon', hi: 'तरबूज़', icon: '🍉' }, { word: 'Watch', en: 'Watch', hi: 'घड़ी', icon: '⌚' }, { word: 'Whale', en: 'Whale', hi: 'व्हेल', icon: '🐋' }] },
  { letter: 'X', phonics: 'ks', color: C[5], words: [{ word: 'Xylophone', en: 'Xylophone', hi: 'ज़ाइलोफ़ोन', icon: '🎵' }, { word: 'X-Ray', en: 'X-Ray', hi: 'एक्स-रे', icon: '🦴' }, { word: 'Xmas Tree', en: 'Xmas Tree', hi: 'क्रिसमस पेड़', icon: '🎄' }] },
  { letter: 'Y', phonics: 'yuh', color: C[0], words: [{ word: 'Yacht', en: 'Yacht', hi: 'नाव', icon: '⛵' }, { word: 'Yo-Yo', en: 'Yo-Yo', hi: 'यो-यो', icon: '🪀' }, { word: 'Yellow', en: 'Yellow', hi: 'पीला रंग', icon: '💛' }] },
  { letter: 'Z', phonics: 'zuh', color: C[1], words: [{ word: 'Zebra', en: 'Zebra', hi: 'ज़ेबरा', icon: '🦓' }, { word: 'Zoo', en: 'Zoo', hi: 'चिड़ियाघर', icon: '🐾' }, { word: 'Zero', en: 'Zero', hi: 'शून्य', icon: '0️⃣' }] },
];
