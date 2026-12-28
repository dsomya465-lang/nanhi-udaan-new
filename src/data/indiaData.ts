import type { BilingualText } from '../types';

export interface IndiaStateInfo {
  id: string;
  code: string;
  kind: 'state' | 'ut';
  name: BilingualText;
  capital: BilingualText;
  region: 'north' | 'south' | 'east' | 'west' | 'central' | 'northeast';
  color: string;
  pinX: number; // % coordinate on our clean India map overlay
  pinY: number;
  specialty: BilingualText;
  districts: string[];
}

export interface NationalSymbol {
  id: string;
  category: BilingualText;
  name: BilingualText;
  fact: BilingualText;
  image?: string;
  icon: string;
  bg: string;
}

export const NATIONAL_SYMBOLS: NationalSymbol[] = [
  {
    id: 'sym-flag',
    category: { en: 'National Flag', hi: 'राष्ट्रीय ध्वज' },
    name: { en: 'Tiranga (Tricolor)', hi: 'तिरंगा' },
    fact: {
      en: 'Saffron means courage, White means peace, Green means growth, and the navy Ashoka Chakra has 24 spokes.',
      hi: 'केसरिया साहस का, सफेद शांति का, हरा हरियाली का और 24 तीलियों वाला अशोक चक्र प्रगति का प्रतीक है।',
    },
    image: '/src/assets/images/symbol_flag_3d_1798483121110.jpg',
    icon: '🇮🇳',
    bg: '#fff7ed',
  },
  {
    id: 'sym-emblem',
    category: { en: 'National Emblem', hi: 'राष्ट्रीय चिह्न' },
    name: { en: 'Lion Capital of Ashoka', hi: 'अशोक स्तंभ' },
    fact: {
      en: 'Taken from Sarnath, with four proud lions and the motto "Satyameva Jayate" (Truth Alone Triumphs).',
      hi: 'सारनाथ से लिया गया यह चिह्न सत्य, साहस और आत्मविश्वास दिखाता है। नीचे "सत्यमेव जयते" लिखा है।',
    },
    icon: '🏛️',
    bg: '#fef3c7',
  },
  {
    id: 'sym-anthem',
    category: { en: 'National Anthem', hi: 'राष्ट्रीय गान' },
    name: { en: 'Jana Gana Mana', hi: 'जन गण मन' },
    fact: {
      en: 'Written by Rabindranath Tagore. We stand respectfully when our national anthem is sung (about 52 seconds).',
      hi: 'रवींद्रनाथ टैगोर द्वारा रचित। इसे लगभग 52 सेकंड में आदर के साथ खड़े होकर गाया जाता है।',
    },
    icon: '🎶',
    bg: '#e0f2fe',
  },
  {
    id: 'sym-song',
    category: { en: 'National Song', hi: 'राष्ट्रीय गीत' },
    name: { en: 'Vande Mataram', hi: 'वन्दे मातरम्' },
    fact: {
      en: 'Composed by Bankim Chandra Chattopadhyay, honoring our beautiful motherland India.',
      hi: 'बंकिम चंद्र चट्टोपाध्याय द्वारा रचित, जो हमारी प्यारी मातृभूमि भारत की वंदना करता है।',
    },
    icon: '🎼',
    bg: '#fce7f3',
  },
  {
    id: 'sym-animal',
    category: { en: 'National Animal', hi: 'राष्ट्रीय पशु' },
    name: { en: 'Royal Bengal Tiger', hi: 'बाघ (रॉयल बंगाल टाइगर)' },
    fact: {
      en: 'Strong, graceful, and brave, the Bengal Tiger lives in India’s lush forests.',
      hi: 'ताकतवर, फुर्तीला और बहादुर बाघ हमारे देश के घने जंगलों की शान है।',
    },
    image: '/src/assets/images/symbol_tiger_3d_1798483120998.jpg',
    icon: '🐯',
    bg: '#ffedd5',
  },
  {
    id: 'sym-bird',
    category: { en: 'National Bird', hi: 'राष्ट्रीय पक्षी' },
    name: { en: 'Indian Peacock', hi: 'मोर' },
    fact: {
      en: 'The colorful peacock dances joyfully during the monsoon rains with shimmering blue-green feathers.',
      hi: 'रंग-बिरंगे पंखों वाला सुंदर मोर बारिश में खुशी से नाचता है।',
    },
    image: '/src/assets/images/symbol_peacock_3d_1798483119704.jpg',
    icon: '🦚',
    bg: '#e0f2fe',
  },
  {
    id: 'sym-flower',
    category: { en: 'National Flower', hi: 'राष्ट्रीय फूल' },
    name: { en: 'Lotus', hi: 'कमल' },
    fact: {
      en: 'The lotus blooms clean and bright above water, teaching us to stay pure and smiling.',
      hi: 'कमल पानी और कीचड़ में रहकर भी साफ और सुंदर खिलता है, यह पवित्रता का प्रतीक है।',
    },
    image: '/src/assets/images/symbol_lotus_3d_1798483122062.jpg',
    icon: '🪷',
    bg: '#fce7f3',
  },
  {
    id: 'sym-tree',
    category: { en: 'National Tree', hi: 'राष्ट्रीय वृक्ष' },
    name: { en: 'Indian Banyan Tree', hi: 'बरगद का पेड़' },
    fact: {
      en: 'Its wide branches give cool shade and home to many birds for hundreds of years.',
      hi: 'बरगद की घनी छाया और विशाल शाखाएँ सैकड़ों साल तक जीवन और आश्रय देती हैं।',
    },
    image: '/src/assets/images/symbol_banyan_3d_1798483121864.jpg',
    icon: '🌳',
    bg: '#dcfce7',
  },
  {
    id: 'sym-fruit',
    category: { en: 'National Fruit', hi: 'राष्ट्रीय फल' },
    name: { en: 'Mango', hi: 'आम' },
    fact: {
      en: 'Known as the King of Fruits, sweet summer mangoes are loved across every home in India.',
      hi: 'फलों का राजा आम गर्मियों में पूरे भारत में बड़े चाव से खाया जाता है।',
    },
    icon: '🥭',
    bg: '#fef9c3',
  },
  {
    id: 'sym-aquatic',
    category: { en: 'National Aquatic Animal', hi: 'राष्ट्रीय जलीय जीव' },
    name: { en: 'Ganges River Dolphin', hi: 'गंगा डॉल्फ़िन' },
    fact: {
      en: 'Lives in clean freshwater rivers like the Ganga and uses gentle echoes to swim safely.',
      hi: 'यह मीठे पानी की प्यारी जीव गंगा नदी में रहती है और पानी की स्वच्छता का संकेत देती है।',
    },
    image: '/src/assets/images/symbol_dolphin_3d_1798483122485.jpg',
    icon: '🐬',
    bg: '#dbeafe',
  },
  {
    id: 'sym-heritage',
    category: { en: 'National Heritage Animal', hi: 'राष्ट्रीय विरासत पशु' },
    name: { en: 'Indian Elephant', hi: 'हाथी' },
    fact: {
      en: 'Gentle, smart, and family-loving, elephants are treasured in Indian culture.',
      hi: 'समझदार, शांत और बलवान हाथी भारत की समृद्ध संस्कृति और विरासत का प्रतीक है।',
    },
    icon: '🐘',
    bg: '#ede9fe',
  },
  {
    id: 'sym-river',
    category: { en: 'National River', hi: 'राष्ट्रीय नदी' },
    name: { en: 'River Ganga', hi: 'गंगा नदी' },
    fact: {
      en: 'Flowing from the snowy Himalayas down to the sea, Ganga nourishes millions of farms and families.',
      hi: 'हिमालय से निकलकर बहने वाली पवित्र गंगा नदी भारत की जीवनरेखा मानी जाती है।',
    },
    icon: '🌊',
    bg: '#cffafe',
  },
  {
    id: 'sym-currency',
    category: { en: 'National Currency', hi: 'राष्ट्रीय मुद्रा' },
    name: { en: 'Indian Rupee (₹)', hi: 'भारतीय रुपया (₹)' },
    fact: {
      en: 'India’s official currency symbol ₹ combines the Devanagari letter "र" and the Roman letter "R".',
      hi: 'रुपये का चिह्न ₹ देवनागरी अक्षर "र" और अंग्रेज़ी अक्षर "R" के मेल से बना है।',
    },
    icon: '💰',
    bg: '#dcfce7',
  },
  {
    id: 'sym-reptile',
    category: { en: 'National Reptile', hi: 'राष्ट्रीय सरीसृप' },
    name: { en: 'King Cobra', hi: 'किंग कोबरा (नागराज)' },
    fact: {
      en: 'A fascinating forest creature that protects balance in nature by living peacefully in deep jungles.',
      hi: 'यह जंगलों में प्रकृति के संतुलन को बनाए रखने वाला प्रसिद्ध जीव है।',
    },
    icon: '🐍',
    bg: '#ecfccb',
  },
];

// ALL 28 STATES + 8 UNION TERRITORIES OF INDIA with complete/comprehensive district lists
export const INDIA_STATES: IndiaStateInfo[] = [
  // NORTH
  {
    id: 'ap-jk', code: 'JK', kind: 'ut', region: 'north', color: '#bfdbfe', pinX: 31, pinY: 12,
    name: { en: 'Jammu and Kashmir', hi: 'जम्मू और कश्मीर' },
    capital: { en: 'Srinagar (Summer) / Jammu (Winter)', hi: 'श्रीनगर / जम्मू' },
    specialty: { en: 'Snowy valleys, saffron & Dal Lake.', hi: 'बर्फीली वादियाँ, केसर और डल झील।' },
    districts: ['Anantnag', 'Bandipora', 'Baramulla', 'Budgam', 'Doda', 'Ganderbal', 'Jammu', 'Kathua', 'Kishtwar', 'Kulgam', 'Kupwara', 'Poonch', 'Pulwama', 'Rajouri', 'Ramban', 'Reasi', 'Samba', 'Shopian', 'Srinagar', 'Udhampur'],
  },
  {
    id: 'la', code: 'LA', kind: 'ut', region: 'north', color: '#c7d2fe', pinX: 39, pinY: 9,
    name: { en: 'Ladakh', hi: 'लद्दाख' },
    capital: { en: 'Leh', hi: 'लेह' },
    specialty: { en: 'High mountain passes & Pangong Lake.', hi: 'ऊँचे पहाड़ और पैंगोंग झील।' },
    districts: ['Leh', 'Kargil'],
  },
  {
    id: 'hp', code: 'HP', kind: 'state', region: 'north', color: '#bbf7d0', pinX: 36, pinY: 19,
    name: { en: 'Himachal Pradesh', hi: 'हिमाचल प्रदेश' },
    capital: { en: 'Shimla', hi: 'शिमला' },
    specialty: { en: 'Apples, pine hills & Shimla-Manali.', hi: 'मीठे सेब, शिमला और मनाली।' },
    districts: ['Bilaspur', 'Chamba', 'Hamirpur', 'Kangra', 'Kinnaur', 'Kullu', 'Lahaul and Spiti', 'Mandi', 'Shimla', 'Sirmaur', 'Solan', 'Una'],
  },
  {
    id: 'pb', code: 'PB', kind: 'state', region: 'north', color: '#fde68a', pinX: 30, pinY: 22,
    name: { en: 'Punjab', hi: 'पंजाब' },
    capital: { en: 'Chandigarh', hi: 'चंडीगढ़' },
    specialty: { en: 'Golden Temple, wheat fields & Bhangra.', hi: 'स्वर्ण मंदिर, लहलहाते खेत और भांगड़ा।' },
    districts: ['Amritsar', 'Barnala', 'Bathinda', 'Faridkot', 'Fatehgarh Sahib', 'Fazilka', 'Ferozepur', 'Gurdaspur', 'Hoshiarpur', 'Jalandhar', 'Kapurthala', 'Ludhiana', 'Malerkotla', 'Mansa', 'Moga', 'Mohali', 'Muktsar', 'Pathankot', 'Patiala', 'Rupnagar', 'Sangrur', 'Shaheed Bhagat Singh Nagar', 'Tarn Taran'],
  },
  {
    id: 'ch', code: 'CH', kind: 'ut', region: 'north', color: '#fed7aa', pinX: 34, pinY: 23,
    name: { en: 'Chandigarh', hi: 'चंडीगढ़' },
    capital: { en: 'Chandigarh', hi: 'चंडीगढ़' },
    specialty: { en: 'Rock Garden & Rose Garden.', hi: 'रॉक गार्डन और रोज़ गार्डन।' },
    districts: ['Chandigarh'],
  },
  {
    id: 'uk', code: 'UK', kind: 'state', region: 'north', color: '#a7f3d0', pinX: 41, pinY: 23,
    name: { en: 'Uttarakhand', hi: 'उत्तराखंड' },
    capital: { en: 'Dehradun', hi: 'देहरादून' },
    specialty: { en: 'Devbhoomi, Himalayas & Ganga origin.', hi: 'देवभूमि, हिमालय और गंगा का उद्गम।' },
    districts: ['Almora', 'Bageshwar', 'Chamoli', 'Champawat', 'Dehradun', 'Haridwar', 'Nainital', 'Pauri Garhwal', 'Pithoragarh', 'Rudraprayag', 'Tehri Garhwal', 'Udham Singh Nagar', 'Uttarkashi'],
  },
  {
    id: 'hr', code: 'HR', kind: 'state', region: 'north', color: '#fef08a', pinX: 33, pinY: 28,
    name: { en: 'Haryana', hi: 'हरियाणा' },
    capital: { en: 'Chandigarh', hi: 'चंडीगढ़' },
    specialty: { en: 'Sports champions & Kurukshetra.', hi: 'खेलों में आगे और कुरुक्षेत्र।' },
    districts: ['Ambala', 'Bhiwani', 'Charkhi Dadri', 'Faridabad', 'Fatehabad', 'Gurugram', 'Hisar', 'Jhajjar', 'Jind', 'Kaithal', 'Karnal', 'Kurukshetra', 'Mahendragarh', 'Nuh', 'Palwal', 'Panchkula', 'Panipat', 'Rewari', 'Rohtak', 'Sirsa', 'Sonipat', 'Yamunanagar'],
  },
  {
    id: 'dl', code: 'DL', kind: 'ut', region: 'north', color: '#fecaca', pinX: 36, pinY: 30,
    name: { en: 'Delhi (NCT)', hi: 'दिल्ली' },
    capital: { en: 'New Delhi', hi: 'नई दिल्ली' },
    specialty: { en: 'Capital of India, India Gate & Red Fort.', hi: 'भारत की राजधानी, इंडिया गेट और लाल किला।' },
    districts: ['Central Delhi', 'East Delhi', 'New Delhi', 'North Delhi', 'North East Delhi', 'North West Delhi', 'Shahdara', 'South Delhi', 'South East Delhi', 'South West Delhi', 'West Delhi'],
  },
  {
    id: 'up', code: 'UP', kind: 'state', region: 'north', color: '#fed7aa', pinX: 46, pinY: 34,
    name: { en: 'Uttar Pradesh', hi: 'उत्तर प्रदेश' },
    capital: { en: 'Lucknow', hi: 'लखनऊ' },
    specialty: { en: 'Taj Mahal, Ayodhya, Kashi & Prayagraj.', hi: 'ताज महल, अयोध्या, काशी और प्रयागराज।' },
    districts: ['Agra', 'Aligarh', 'Ambedkar Nagar', 'Amethi', 'Amroha', 'Auraiya', 'Ayodhya', 'Azamgarh', 'Baghpat', 'Bahraich', 'Ballia', 'Balrampur', 'Banda', 'Barabanki', 'Bareilly', 'Basti', 'Bhadohi', 'Bijnor', 'Budaun', 'Bulandshahr', 'Chandauli', 'Chitrakoot', 'Deoria', 'Etah', 'Etawah', 'Farrukhabad', 'Fatehpur', 'Firozabad', 'Gautam Buddha Nagar', 'Ghaziabad', 'Ghazipur', 'Gonda', 'Gorakhpur', 'Hamirpur', 'Hapur', 'Hardoi', 'Hathras', 'Jalaun', 'Jaunpur', 'Jhansi', 'Kannauj', 'Kanpur Dehat', 'Kanpur Nagar', 'Kasganj', 'Kaushambi', 'Kheri', 'Kushinagar', 'Lalitpur', 'Lucknow', 'Maharajganj', 'Mahoba', 'Mainpuri', 'Mathura', 'Mau', 'Meerut', 'Mirzapur', 'Moradabad', 'Muzaffarnagar', 'Pilibhit', 'Pratapgarh', 'Prayagraj', 'Raebareli', 'Rampur', 'Saharanpur', 'Sambhal', 'Sant Kabir Nagar', 'Shahjahanpur', 'Shamli', 'Shravasti', 'Siddharthnagar', 'Sitapur', 'Sonbhadra', 'Sultanpur', 'Unnao', 'Varanasi'],
  },
  // WEST
  {
    id: 'rj', code: 'RJ', kind: 'state', region: 'west', color: '#fbcfe8', pinX: 25, pinY: 35,
    name: { en: 'Rajasthan', hi: 'राजस्थान' },
    capital: { en: 'Jaipur (Pink City)', hi: 'जयपुर (गुलाबी नगरी)' },
    specialty: { en: 'Forts, camels, Thar desert & folk dance.', hi: 'किले, ऊँट, थार मरुस्थल और घूमर नृत्य।' },
    districts: ['Ajmer', 'Alwar', 'Banswara', 'Baran', 'Barmer', 'Bharatpur', 'Bhilwara', 'Bikaner', 'Bundi', 'Chittorgarh', 'Churu', 'Dausa', 'Dholpur', 'Dungarpur', 'Hanumangarh', 'Jaipur', 'Jaisalmer', 'Jalore', 'Jhalawar', 'Jhunjhunu', 'Jodhpur', 'Karauli', 'Kota', 'Nagaur', 'Pali', 'Pratapgarh', 'Rajsamand', 'Sawai Madhopur', 'Sikar', 'Sirohi', 'Sri Ganganagar', 'Tonk', 'Udaipur'],
  },
  {
    id: 'gj', code: 'GJ', kind: 'state', region: 'west', color: '#fde68a', pinX: 18, pinY: 46,
    name: { en: 'Gujarat', hi: 'गुजरात' },
    capital: { en: 'Gandhinagar', hi: 'गांधीनगर' },
    specialty: { en: 'Gir lions, Garba & Statue of Unity.', hi: 'गिर के शेर, गरबा और स्टैच्यू ऑफ यूनिटी।' },
    districts: ['Ahmedabad', 'Amreli', 'Anand', 'Aravalli', 'Banaskantha', 'Bharuch', 'Bhavnagar', 'Botad', 'Chhota Udaipur', 'Dahod', 'Dang', 'Devbhoomi Dwarka', 'Gandhinagar', 'Gir Somnath', 'Jamnagar', 'Junagadh', 'Kheda', 'Kutch', 'Mahisagar', 'Mehsana', 'Morbi', 'Narmada', 'Navsari', 'Panchmahal', 'Patan', 'Porbandar', 'Rajkot', 'Sabarkantha', 'Surat', 'Surendranagar', 'Tapi', 'Vadodara', 'Valsad'],
  },
  {
    id: 'dn', code: 'DN', kind: 'ut', region: 'west', color: '#e9d5ff', pinX: 21, pinY: 54,
    name: { en: 'Dadra & Nagar Haveli and Daman & Diu', hi: 'दादरा और नगर हवेली एवं दमन और दीव' },
    capital: { en: 'Daman', hi: 'दमन' },
    specialty: { en: 'Peaceful beaches & coastal forts.', hi: 'शांत समुद्र तट और किले।' },
    districts: ['Dadra and Nagar Haveli', 'Daman', 'Diu'],
  },
  {
    id: 'mh', code: 'MH', kind: 'state', region: 'west', color: '#f5d0fe', pinX: 29, pinY: 56,
    name: { en: 'Maharashtra', hi: 'महाराष्ट्र' },
    capital: { en: 'Mumbai', hi: 'मुंबई' },
    specialty: { en: 'Gateway of India, Ajanta-Ellora & oranges.', hi: 'गेटवे ऑफ इंडिया, अजंता-एलोरा और संतरे।' },
    districts: ['Ahilyanagar', 'Akola', 'Amravati', 'Beed', 'Bhandara', 'Buldhana', 'Chandrapur', 'Chhatrapati Sambhajinagar', 'Dharashiv', 'Dhule', 'Gadchiroli', 'Gondia', 'Hingoli', 'Jalgaon', 'Jalna', 'Kolhapur', 'Latur', 'Mumbai City', 'Mumbai Suburban', 'Nagpur', 'Nanded', 'Nandurbar', 'Nashik', 'Palghar', 'Parbhani', 'Pune', 'Raigad', 'Ratnagiri', 'Sangli', 'Satara', 'Sindhudurg', 'Solapur', 'Thane', 'Wardha', 'Washim', 'Yavatmal'],
  },
  {
    id: 'ga', code: 'GA', kind: 'state', region: 'west', color: '#99f6e4', pinX: 25, pinY: 67,
    name: { en: 'Goa', hi: 'गोवा' },
    capital: { en: 'Panaji', hi: 'पणजी' },
    specialty: { en: 'Smallest state with sunny beaches.', hi: 'सुंदर समुद्र तटों वाला सबसे छोटा राज्य।' },
    districts: ['North Goa', 'South Goa'],
  },
  // CENTRAL
  {
    id: 'mp', code: 'MP', kind: 'state', region: 'central', color: '#fde68a', pinX: 37, pinY: 44,
    name: { en: 'Madhya Pradesh', hi: 'मध्य प्रदेश' },
    capital: { en: 'Bhopal', hi: 'भोपाल' },
    specialty: { en: 'Heart of India, forests & Sanchi Stupa.', hi: 'भारत का हृदय, जंगल और साँची स्तूप।' },
    districts: ['Agar Malwa', 'Alirajpur', 'Anuppur', 'Ashoknagar', 'Balaghat', 'Barwani', 'Betul', 'Bhind', 'Bhopal', 'Burhanpur', 'Chhatarpur', 'Chhindwara', 'Damoh', 'Datia', 'Dewas', 'Dhar', 'Dindori', 'Guna', 'Gwalior', 'Harda', 'Indore', 'Jabalpur', 'Jhabua', 'Katni', 'Khandwa', 'Khargone', 'Maihar', 'Mandla', 'Mandsaur', 'Mauganj', 'Morena', 'Narmadapuram', 'Narsinghpur', 'Neemuch', 'Niwari', 'Pandhurna', 'Panna', 'Raisen', 'Rajgarh', 'Ratlam', 'Rewa', 'Sagar', 'Satna', 'Sehore', 'Seoni', 'Shahdol', 'Shajapur', 'Sheopur', 'Shivpuri', 'Sidhi', 'Singrauli', 'Tikamgarh', 'Ujjain', 'Umaria', 'Vidisha'],
  },
  {
    id: 'cg', code: 'CG', kind: 'state', region: 'central', color: '#bbf7d0', pinX: 50, pinY: 50,
    name: { en: 'Chhattisgarh', hi: 'छत्तीसगढ़' },
    capital: { en: 'Raipur', hi: 'रायपुर' },
    specialty: { en: 'Rice Bowl of India & Chitrakote Falls.', hi: 'धान का कटोरा और चित्रकोट झरना।' },
    districts: ['Balod', 'Baloda Bazar', 'Balrampur', 'Bastar', 'Bemetara', 'Bijapur', 'Bilaspur', 'Dantewada', 'Dhamtari', 'Durg', 'Gariaband', 'Gaurela-Pendra-Marwahi', 'Janjgir-Champa', 'Jashpur', 'Kabirdham', 'Kanker', 'Khairagarh-Chhuikhadan-Gandai', 'Kondagaon', 'Korba', 'Koriya', 'Mahasamund', 'Manendragarh-Chirmiri-Bharatpur', 'Mohla-Manpur-Ambagarh Chowki', 'Mungeli', 'Narayanpur', 'Raigarh', 'Raipur', 'Rajnandgaon', 'Sakti', 'Sarangarh-Bilaigarh', 'Sukma', 'Surajpur', 'Surguja'],
  },
  // EAST
  {
    id: 'br', code: 'BR', kind: 'state', region: 'east', color: '#fcd34d', pinX: 60, pinY: 37,
    name: { en: 'Bihar', hi: 'बिहार' },
    capital: { en: 'Patna', hi: 'पटना' },
    specialty: { en: 'Nalanda, Bodh Gaya & Madhubani art.', hi: 'नालंदा, बोधगया और मधुबनी कला।' },
    districts: ['Araria', 'Arwal', 'Aurangabad', 'Banka', 'Begusarai', 'Bhagalpur', 'Bhojpur', 'Buxar', 'Darbhanga', 'East Champaran', 'Gaya', 'Gopalganj', 'Jamui', 'Jehanabad', 'Kaimur', 'Katihar', 'Khagaria', 'Kishanganj', 'Lakhisarai', 'Madhepura', 'Madhubani', 'Munger', 'Muzaffarpur', 'Nalanda', 'Nawada', 'Patna', 'Purnia', 'Rohtas', 'Saharsa', 'Samastipur', 'Saran', 'Sheikhpura', 'Sheohar', 'Sitamarhi', 'Siwan', 'Supaul', 'Vaishali', 'West Champaran'],
  },
  {
    id: 'jh', code: 'JH', kind: 'state', region: 'east', color: '#a7f3d0', pinX: 59, pinY: 45,
    name: { en: 'Jharkhand', hi: 'झारखंड' },
    capital: { en: 'Ranchi', hi: 'रांची' },
    specialty: { en: 'City of Waterfalls & green forests.', hi: 'झरनों और हरियाली का राज्य।' },
    districts: ['Bokaro', 'Chatra', 'Deoghar', 'Dhanbad', 'Dumka', 'East Singhbhum', 'Garhwa', 'Giridih', 'Godda', 'Gumla', 'Hazaribagh', 'Jamtara', 'Khunti', 'Koderma', 'Latehar', 'Lohardaga', 'Pakur', 'Palamu', 'Ramgarh', 'Ranchi', 'Sahibganj', 'Seraikela Kharsawan', 'Simdega', 'West Singhbhum'],
  },
  {
    id: 'wb', code: 'WB', kind: 'state', region: 'east', color: '#bae6fd', pinX: 67, pinY: 43,
    name: { en: 'West Bengal', hi: 'पश्चिम बंगाल' },
    capital: { en: 'Kolkata', hi: 'कोलकाता' },
    specialty: { en: 'Howrah Bridge, Sundarbans & Rasgulla.', hi: 'हावड़ा ब्रिज, सुंदरवन और रसगुल्ला।' },
    districts: ['Alipurduar', 'Bankura', 'Birbhum', 'Cooch Behar', 'Dakshin Dinajpur', 'Darjeeling', 'Hooghly', 'Howrah', 'Jalpaiguri', 'Jhargram', 'Kalimpong', 'Kolkata', 'Malda', 'Murshidabad', 'Nadia', 'North 24 Parganas', 'Paschim Bardhaman', 'Paschim Medinipur', 'Purba Bardhaman', 'Purba Medinipur', 'Purulia', 'South 24 Parganas', 'Uttar Dinajpur'],
  },
  {
    id: 'od', code: 'OD', kind: 'state', region: 'east', color: '#fed7aa', pinX: 59, pinY: 54,
    name: { en: 'Odisha', hi: 'ओडिशा' },
    capital: { en: 'Bhubaneswar', hi: 'भुवनेश्वर' },
    specialty: { en: 'Konark Sun Temple, Puri & Odissi dance.', hi: 'कोणार्क सूर्य मंदिर, पुरी और ओडिसी नृत्य।' },
    districts: ['Angul', 'Balangir', 'Balasore', 'Bargarh', 'Bhadrak', 'Boudh', 'Cuttack', 'Deogarh', 'Dhenkanal', 'Gajapati', 'Ganjam', 'Jagatsinghpur', 'Jajpur', 'Jharsuguda', 'Kalahandi', 'Kandhamal', 'Kendrapara', 'Kendujhar', 'Khordha', 'Koraput', 'Malkangiri', 'Mayurbhanj', 'Nabarangpur', 'Nayagarh', 'Nuapada', 'Puri', 'Rayagada', 'Sambalpur', 'Subarnapur', 'Sundargarh'],
  },
  // NORTHEAST
  {
    id: 'sk', code: 'SK', kind: 'state', region: 'northeast', color: '#ddd6fe', pinX: 70, pinY: 32,
    name: { en: 'Sikkim', hi: 'सिक्किम' },
    capital: { en: 'Gangtok', hi: 'गंगटोक' },
    specialty: { en: 'Kanchenjunga peaks & clean green valleys.', hi: 'कंचनजंगा शिखर और स्वच्छ हरियाली।' },
    districts: ['Gangtok', 'Gyalshing', 'Mangan', 'Namchi', 'Pakyong', 'Soreng'],
  },
  {
    id: 'ar', code: 'AR', kind: 'state', region: 'northeast', color: '#bbf7d0', pinX: 87, pinY: 29,
    name: { en: 'Arunachal Pradesh', hi: 'अरुणाचल प्रदेश' },
    capital: { en: 'Itanagar', hi: 'ईटानगर' },
    specialty: { en: 'Land of the Rising Sun in India.', hi: 'भारत में सबसे पहले सूर्योदय का राज्य।' },
    districts: ['Anjaw', 'Changlang', 'Dibang Valley', 'East Kameng', 'East Siang', 'Kamle', 'Kra Daadi', 'Kurung Kumey', 'Lepa Rada', 'Lohit', 'Longding', 'Lower Dibang Valley', 'Lower Siang', 'Lower Subansiri', 'Namsai', 'Pakke Kessang', 'Papum Pare', 'Shi Yomi', 'Siang', 'Tawang', 'Tirap', 'Upper Siang', 'Upper Subansiri', 'West Kameng', 'West Siang'],
  },
  {
    id: 'as', code: 'AS', kind: 'state', region: 'northeast', color: '#86efac', pinX: 82, pinY: 36,
    name: { en: 'Assam', hi: 'असम' },
    capital: { en: 'Dispur', hi: 'दिसपुर' },
    specialty: { en: 'Tea gardens, Bihu & Kaziranga rhinos.', hi: 'चाय के बागान, बिहू और एक सींग वाला गैंडा।' },
    districts: ['Baksa', 'Barpeta', 'Biswanath', 'Bongaigaon', 'Cachar', 'Charaideo', 'Chirang', 'Darrang', 'Dhemaji', 'Dhubri', 'Dibrugarh', 'Dima Hasao', 'Goalpara', 'Golaghat', 'Hailakandi', 'Hojai', 'Jorhat', 'Kamrup', 'Kamrup Metropolitan', 'Karbi Anglong', 'Karimganj', 'Kokrajhar', 'Lakhimpur', 'Majuli', 'Morigaon', 'Nagaon', 'Nalbari', 'Sivasagar', 'Sonitpur', 'South Salmara-Mankachar', 'Tinsukia', 'Udalguri', 'West Karbi Anglong'],
  },
  {
    id: 'ml', code: 'ML', kind: 'state', region: 'northeast', color: '#a5f3fc', pinX: 77, pinY: 40,
    name: { en: 'Meghalaya', hi: 'मेघालय' },
    capital: { en: 'Shillong', hi: 'शिलांग' },
    specialty: { en: 'Abode of Clouds & living root bridges.', hi: 'बादलों का घर और प्राकृतिक जड़ पुल।' },
    districts: ['East Garo Hills', 'East Jaintia Hills', 'East Khasi Hills', 'Eastern West Khasi Hills', 'North Garo Hills', 'Ri Bhoi', 'South Garo Hills', 'South West Garo Hills', 'South West Khasi Hills', 'West Garo Hills', 'West Jaintia Hills', 'West Khasi Hills'],
  },
  {
    id: 'nl', code: 'NL', kind: 'state', region: 'northeast', color: '#fca5a5', pinX: 89, pinY: 37,
    name: { en: 'Nagaland', hi: 'नागालैंड' },
    capital: { en: 'Kohima', hi: 'कोहिमा' },
    specialty: { en: 'Hornbill Festival & green mountains.', hi: 'हॉर्नबिल उत्सव और सुंदर पहाड़।' },
    districts: ['Chümoukedima', 'Dimapur', 'Kiphire', 'Kohima', 'Longleng', 'Mokokchung', 'Mon', 'Niuland', 'Noklak', 'Peren', 'Phek', 'Shamator', 'Tseminyü', 'Tuensang', 'Wokha', 'Zünheboto'],
  },
  {
    id: 'mn', code: 'MN', kind: 'state', region: 'northeast', color: '#fbcfe8', pinX: 87, pinY: 43,
    name: { en: 'Manipur', hi: 'मणिपुर' },
    capital: { en: 'Imphal', hi: 'इंफाल' },
    specialty: { en: 'Loktak floating lake & graceful dance.', hi: 'लोकतक झील और मणिपुरी नृत्य।' },
    districts: ['Bishnupur', 'Chandel', 'Churachandpur', 'Imphal East', 'Imphal West', 'Jiribam', 'Kakching', 'Kamjong', 'Kangpokpi', 'Noney', 'Pherzawl', 'Senapati', 'Tamenglong', 'Tengnoupal', 'Thoubal', 'Ukhrul'],
  },
  {
    id: 'mz', code: 'MZ', kind: 'state', region: 'northeast', color: '#fde047', pinX: 84, pinY: 48,
    name: { en: 'Mizoram', hi: 'मिज़ोरम' },
    capital: { en: 'Aizawl', hi: 'आइज़ोल' },
    specialty: { en: 'Bamboo hills & cheerful music.', hi: 'हरे पहाड़ और बाँस नृत्य।' },
    districts: ['Aizawl', 'Champhai', 'Hnahthial', 'Khawzawl', 'Kolasib', 'Lawngtlai', 'Lunglei', 'Mamit', 'Saitual', 'Serchhip', 'Siaha'],
  },
  {
    id: 'tr', code: 'TR', kind: 'state', region: 'northeast', color: '#fdba74', pinX: 79, pinY: 46,
    name: { en: 'Tripura', hi: 'त्रिपुरा' },
    capital: { en: 'Agartala', hi: 'अगरतला' },
    specialty: { en: 'Ujjayanta Palace & bamboo crafts.', hi: 'उज्जयंत महल और बाँस शिल्प।' },
    districts: ['Dhalai', 'Gomati', 'Khowai', 'North Tripura', 'Sepahijala', 'South Tripura', 'Unakoti', 'West Tripura'],
  },
  // SOUTH
  {
    id: 'ts', code: 'TS', kind: 'state', region: 'south', color: '#ddd6fe', pinX: 40, pinY: 62,
    name: { en: 'Telangana', hi: 'तेलंगाना' },
    capital: { en: 'Hyderabad', hi: 'हैदराबाद' },
    specialty: { en: 'Charminar, pearls & Golconda Fort.', hi: 'चारमीनार, मोती और गोलकोंडा किला।' },
    districts: ['Adilabad', 'Bhadradri Kothagudem', 'Hanamkonda', 'Hyderabad', 'Jagtial', 'Jangaon', 'Jayashankar Bhupalpally', 'Jogulamba Gadwal', 'Kamareddy', 'Karimnagar', 'Khammam', 'Komaram Bheem Asifabad', 'Mahabubabad', 'Mahabubnagar', 'Mancherial', 'Medak', 'Medchal-Malkajgiri', 'Mulugu', 'Nagarkurnool', 'Nalgonda', 'Narayanpet', 'Nirmal', 'Nizamabad', 'Peddapalli', 'Rajanna Sircilla', 'Rangareddy', 'Sangareddy', 'Siddipet', 'Suryapet', 'Vikarabad', 'Wanaparthy', 'Warangal', 'Yadadri Bhuvanagiri'],
  },
  {
    id: 'ap', code: 'AP', kind: 'state', region: 'south', color: '#bae6fd', pinX: 46, pinY: 69,
    name: { en: 'Andhra Pradesh', hi: 'आंध्र प्रदेश' },
    capital: { en: 'Amaravati', hi: 'अमरावती' },
    specialty: { en: 'Tirupati, Kuchipudi & coastal beauty.', hi: 'तिरुपति, कुचिपुड़ी नृत्य और सुंदर तट।' },
    districts: ['Alluri Sitharama Raju', 'Anakapalli', 'Ananthapuramu', 'Annamayya', 'Bapatla', 'Chittoor', 'Dr. B.R. Ambedkar Konaseema', 'East Godavari', 'Eluru', 'Guntur', 'Kakinada', 'Krishna', 'Kurnool', 'Nandyal', 'NTR', 'Palnadu', 'Parvathipuram Manyam', 'Prakasam', 'SPSR Nellore', 'Sri Sathya Sai', 'Srikakulam', 'Tirupati', 'Visakhapatnam', 'Vizianagaram', 'West Godavari', 'YSR Kadapa'],
  },
  {
    id: 'ka', code: 'KA', kind: 'state', region: 'south', color: '#fecdd3', pinX: 31, pinY: 71,
    name: { en: 'Karnataka', hi: 'कर्नाटक' },
    capital: { en: 'Bengaluru', hi: 'बेंगलुरु' },
    specialty: { en: 'Garden City, Mysore Palace & coffee hills.', hi: 'बेंगलुरु, मैसूर पैलेस और कॉफ़ी के बागान।' },
    districts: ['Bagalkote', 'Ballari', 'Belagavi', 'Bengaluru Rural', 'Bengaluru Urban', 'Bidar', 'Chamarajanagar', 'Chikkaballapura', 'Chikkamagaluru', 'Chitradurga', 'Dakshina Kannada', 'Davanagere', 'Dharwad', 'Gadag', 'Hassan', 'Haveri', 'Kalaburagi', 'Kodagu', 'Kolar', 'Koppal', 'Mandya', 'Mysuru', 'Raichur', 'Ramanagara', 'Shivamogga', 'Tumakuru', 'Udupi', 'Uttara Kannada', 'Vijayanagara', 'Vijayapura', 'Yadgir'],
  },
  {
    id: 'kl', code: 'KL', kind: 'state', region: 'south', color: '#6ee7b7', pinX: 32, pinY: 86,
    name: { en: 'Kerala', hi: 'केरल' },
    capital: { en: 'Thiruvananthapuram', hi: 'तिरुवनंतपुरम' },
    specialty: { en: 'Coconut palms, houseboats & Kathakali.', hi: 'नारियल के पेड़, हाउसबोट और कथकली।' },
    districts: ['Alappuzha', 'Ernakulam', 'Idukki', 'Kannur', 'Kasaragod', 'Kollam', 'Kottayam', 'Kozhikode', 'Malappuram', 'Palakkad', 'Pathanamthitta', 'Thiruvananthapuram', 'Thrissur', 'Wayanad'],
  },
  {
    id: 'tn', code: 'TN', kind: 'state', region: 'south', color: '#fde68a', pinX: 41, pinY: 83,
    name: { en: 'Tamil Nadu', hi: 'तमिलनाडु' },
    capital: { en: 'Chennai', hi: 'चेन्नई' },
    specialty: { en: 'Grand temples, Bharatanatyam & dosa.', hi: 'भव्य मंदिर, भरतनाट्यम और स्वादिष्ट डोसा।' },
    districts: ['Ariyalur', 'Chengalpattu', 'Chennai', 'Coimbatore', 'Cuddalore', 'Dharmapuri', 'Dindigul', 'Erode', 'Kallakurichi', 'Kanchipuram', 'Kanniyakumari', 'Karur', 'Krishnagiri', 'Madurai', 'Mayiladuthurai', 'Nagapattinam', 'Namakkal', 'Nilgiris', 'Perambalur', 'Pudukkottai', 'Ramanathapuram', 'Ranipet', 'Salem', 'Sivaganga', 'Tenkasi', 'Thanjavur', 'Theni', 'Thoothukudi', 'Tiruchirappalli', 'Tirunelveli', 'Tirupathur', 'Tiruppur', 'Tiruvallur', 'Tiruvannamalai', 'Tiruvarur', 'Vellore', 'Viluppuram', 'Virudhunagar'],
  },
  {
    id: 'py', code: 'PY', kind: 'ut', region: 'south', color: '#c4b5fd', pinX: 46, pinY: 82,
    name: { en: 'Puducherry', hi: 'पुदुचेरी' },
    capital: { en: 'Puducherry', hi: 'पुदुचेरी' },
    specialty: { en: 'Peaceful seaside town & colorful lanes.', hi: 'शांत समुद्र किनारा और रंगीन सड़कें।' },
    districts: ['Karaikal', 'Mahe', 'Puducherry', 'Yanam'],
  },
  {
    id: 'ld', code: 'LD', kind: 'ut', region: 'south', color: '#7dd3fc', pinX: 20, pinY: 86,
    name: { en: 'Lakshadweep', hi: 'लक्षद्वीप' },
    capital: { en: 'Kavaratti', hi: 'कवरत्ती' },
    specialty: { en: 'Turquoise coral islands in Arabian Sea.', hi: 'अरब सागर के सुंदर प्रवाल द्वीप।' },
    districts: ['Lakshadweep'],
  },
  {
    id: 'an', code: 'AN', kind: 'ut', region: 'south', color: '#67e8f9', pinX: 77, pinY: 82,
    name: { en: 'Andaman & Nicobar Islands', hi: 'अंडमान और निकोबार द्वीप समूह' },
    capital: { en: 'Sri Vijaya Puram (Port Blair)', hi: 'श्री विजय पुरम (पोर्ट ब्लेयर)' },
    specialty: { en: 'Crystal blue beaches & coral reefs.', hi: 'नीले समुद्र तट और हरी-भरी वनस्पतियाँ।' },
    districts: ['Nicobar', 'North and Middle Andaman', 'South Andaman'],
  },
];
