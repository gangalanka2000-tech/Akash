
import { Destination, BlogPost } from './types';

const TRAVEL_IMAGES = [
  'https://images.unsplash.com/photo-1523544545175-92e04b96d26b?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1493246507139-91e8bef99c02?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1525625293386-3fb0ad7c1ae7?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1504829857797-ddff29c27947?auto=format&fit=crop&q=80&w=1200'
];

const getImageUrl = (name: string) => {
  const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return TRAVEL_IMAGES[hash % TRAVEL_IMAGES.length];
};

// --- LOCAL DESTINATIONS (STRICTLY 450 NODES) ---
const BASE_LOCAL_DATA: Omit<Destination, 'id' | 'image'>[] = [
  { name: 'Ella', nameSi: 'ඇල්ල', category: 'Local', mustVisit: ['Nine Arch Bridge', 'Little Adams Peak'], bestTime: 'Jan-Mar', estimatedCost: '$40-70', description: 'Lush tea plantations and cool mountain breeze.', rating: 4.8 },
  { name: 'Sigiriya', nameSi: 'සීගිරිය', category: 'Local', mustVisit: ['Lion Rock', 'Pidurangala'], bestTime: 'May-Sep', estimatedCost: '$50-90', description: 'Ancient rock fortress and world heritage site.', rating: 4.9 },
  { name: 'Galle', nameSi: 'ගාල්ල', category: 'Local', mustVisit: ['Dutch Fort', 'Lighthouse'], bestTime: 'Dec-Apr', estimatedCost: '$60-150', description: 'Colonial architecture and beautiful coastline.', rating: 4.7 },
  { name: 'Kandy', nameSi: 'මහනුවර', category: 'Local', mustVisit: ['Temple of Tooth', 'Royal Botanical Gardens'], bestTime: 'Jan-Apr', estimatedCost: '$40-90', description: 'The spiritual heart of Sri Lanka.', rating: 4.8 },
  { name: 'Nuwara Eliya', nameSi: 'නුවරඑළිය', category: 'Local', mustVisit: ['Gregory Lake', 'Tea Factories'], bestTime: 'Apr-Jun', estimatedCost: '$50-100', description: 'Little England with misty mountains.', rating: 4.7 }
];

const REGIONS = ['Anuradhapura', 'Polonnaruwa', 'Matara', 'Jaffna', 'Trincomalee', 'Badulla', 'Ratnapura', 'Kurunegala', 'Hambantota', 'Kalutara'];
const TYPES = ['Temple', 'Waterfall', 'Sanctuary', 'Ancient Ruin', 'Viewpoint', 'Heritage Site', 'Cave', 'Beach Node', 'Monastery', 'Strategic Point'];

const GENERATED_LOCAL_DATA: Omit<Destination, 'id' | 'image'>[] = (() => {
  const list = [...BASE_LOCAL_DATA];
  for (let i = list.length; i < 450; i++) {
    const region = REGIONS[i % REGIONS.length];
    const type = TYPES[Math.floor(i / REGIONS.length) % TYPES.length];
    const name = `${region} ${type} ${i + 1}`;
    list.push({
      name,
      nameSi: `${region} ${type} කලාපය`,
      category: 'Local',
      mustVisit: [`${region} Gateway`, 'Heritage Path'],
      bestTime: 'Year-round',
      estimatedCost: '$20-60',
      description: `Exploring the historic ${type.toLowerCase()} of ${region}, a key heritage node in Sri Lanka.`,
      rating: 4.0 + (Math.random() * 0.9)
    });
  }
  return list;
})();

// --- INTERNATIONAL DESTINATIONS (STRICTLY 550 NODES) ---
const GLOBAL_CITIES = ['London', 'New York', 'Dubai', 'Singapore', 'Melbourne', 'Berlin', 'Rome', 'Bangkok', 'Seoul', 'Amsterdam', 'Cairo', 'Rio', 'Moscow', 'Toronto'];
const GLOBAL_TYPES = ['Tech Hub', 'Art District', 'Historical Center', 'Nature Reserve', 'Skyscraper Node', 'Port City', 'Alpine Village', 'Desert Oasis'];

const GENERATED_INT_DATA: Omit<Destination, 'id' | 'image'>[] = (() => {
  const list: Omit<Destination, 'id' | 'image'>[] = [
    { name: 'Paris', nameSi: 'පැරිසිය', category: 'International', mustVisit: ['Eiffel Tower', 'Louvre'], bestTime: 'Apr-Jun', estimatedCost: '$200-500', description: 'The city of lights and global art.', rating: 4.9 },
    { name: 'Tokyo', nameSi: 'ටෝකියෝ', category: 'International', mustVisit: ['Shibuya', 'Mount Fuji'], bestTime: 'Mar-May', estimatedCost: '$150-400', description: 'Neon-lit futuristic marvel.', rating: 4.8 }
  ];

  for (let i = list.length; i < 550; i++) {
    const city = GLOBAL_CITIES[i % GLOBAL_CITIES.length];
    const type = GLOBAL_TYPES[Math.floor(i / GLOBAL_CITIES.length) % GLOBAL_TYPES.length];
    const name = `${city} ${type} ${i + 1}`;
    list.push({
      name,
      nameSi: `${city} ගෝලීය කලාපය`,
      category: 'International',
      mustVisit: [`${city} Landmark`, `${type} Square`],
      bestTime: 'Seasonal',
      estimatedCost: '$200-800',
      description: `A premier international ${type.toLowerCase()} located in ${city}, part of our global intelligence network.`,
      rating: 4.2 + (Math.random() * 0.7)
    });
  }
  return list;
})();

export const DESTINATIONS: Destination[] = (() => {
  const dests: Destination[] = [];
  GENERATED_LOCAL_DATA.forEach((d, i) => dests.push({ ...d, id: `local-${i}`, image: getImageUrl(d.name) }));
  GENERATED_INT_DATA.forEach((d, i) => dests.push({ ...d, id: `int-${i}`, image: getImageUrl(d.name) }));
  return dests;
})();

// --- BLOG POST GENERATION (EXACTLY 1,000 ARTICLES) ---
export const BLOG_POSTS: BlogPost[] = (() => {
  const posts: BlogPost[] = [];
  const LOCAL_THEMES = ['Sovereign Guide to Heritage in', 'Elite Travel Strategies for', 'Hidden Economic Potential of', 'Luxury Lifestyle Insights in', 'Verified Safety Protocols for', 'Investment Frontiers in'];
  const GLOBAL_THEMES = ['Global Node Analysis:', 'Strategic Intelligence Brief:', 'Financial Hub Report:', 'Digital Nomad Architecture in', 'Art & Culture Synergy in', 'The Future of Travel in'];

  for (let i = 0; i < 450; i++) {
    const dest = GENERATED_LOCAL_DATA[i % GENERATED_LOCAL_DATA.length];
    const theme = LOCAL_THEMES[i % LOCAL_THEMES.length];
    const title = `${theme} ${dest.name}`;
    posts.push({
      id: `blog-local-${i}`,
      title,
      excerpt: `A deep-dive editorial exploring ${dest.name}, focused on heritage and modern luxury. Part of our Sovereign Sri Lanka series.`,
      date: `June ${Math.floor(Math.random() * 20) + 1}, 2024`,
      image: getImageUrl(title),
      content: `This full report explores ${title} in detail. As part of the WanderLuxe Intelligence Index, we cover every strategic aspect of visiting or investing in ${dest.name}.`,
      location: dest.name
    });
  }

  for (let i = 0; i < 550; i++) {
    const dest = GENERATED_INT_DATA[i % GENERATED_INT_DATA.length];
    const theme = GLOBAL_THEMES[i % GLOBAL_THEMES.length];
    const title = `${theme} ${dest.name}`;
    posts.push({
      id: `blog-global-${i}`,
      title,
      excerpt: `Intelligence brief regarding ${dest.name}'s global significance. Analyzing the intersection of art, technology, and travel in ${dest.name}.`,
      date: `June ${Math.floor(Math.random() * 20) + 1}, 2024`,
      image: getImageUrl(title),
      content: `A specialized analysis of ${dest.name}, part of our global intelligence grid.`
    });
  }
  return posts;
})();

export const getGalleryImagesForLocation = (location: string): string[] => {
  return Array.from({ length: 10 }).map((_, i) => getImageUrl(`${location}-${i}`));
};

