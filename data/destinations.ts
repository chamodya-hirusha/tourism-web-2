export interface Destination {
  id: string;
  name: string;
  image: string;
  description: string;
  bestTimeToVisit: string;
  activities: string[];
  nearbyTours: string[];
  coordinates: { x: number; y: number }; // Relative position percentage for customized visual map mockup
  averageTemp: string;
  highlight: string;
}

export const destinations: Destination[] = [
  {
    id: 'd1',
    name: 'Ella',
    image: 'https://images.unsplash.com/photo-1545161296-d9c2c241f2ad?auto=format&fit=crop&w=800&q=80',
    description: 'A serene mountain village surrounded by emerald tea plantations, mist-covered peaks, and stunning waterfalls like Ravana Falls.',
    bestTimeToVisit: 'January to April',
    activities: ['Hiking', 'Scenic Train Ride', 'Tea Tasting', 'Ziplining'],
    nearbyTours: ['Tea Trails & Misty Mountains', 'The Ultimate Island Adrenaline'],
    coordinates: { x: 55, y: 65 },
    averageTemp: '22°C',
    highlight: 'Nine Arch Bridge & Ella Rock',
  },
  {
    id: 'd2',
    name: 'Sigiriya',
    image: 'https://images.unsplash.com/photo-1588598126707-160fa4e82dfd?auto=format&fit=crop&w=800&q=80',
    description: 'The ancient rock fortress rising 200m from central plains, featuring stunning frescoes, mirror walls, and landscaped royal gardens.',
    bestTimeToVisit: 'November to May',
    activities: ['Rock Climbing', 'Ancient History', 'Village Cycles', 'Hot Air Ballooning'],
    nearbyTours: ['Ancient Kingdoms & Heritage', 'Tropical Honeymoon Royalty'],
    coordinates: { x: 48, y: 35 },
    averageTemp: '28°C',
    highlight: 'Lion Rock & Mirror Wall',
  },
  {
    id: 'd3',
    name: 'Kandy',
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=800&q=80',
    description: 'The cultural capital nestled around a peaceful lake, holding the sacred Temple of the Tooth Relic, surrounded by botanical gardens.',
    bestTimeToVisit: 'December to April',
    activities: ['Temple Walks', 'Traditional Dance', 'Lake Boating', 'Spices Gardens'],
    coordinates: { x: 47, y: 48 },
    averageTemp: '24°C',
    nearbyTours: ['Tea Trails & Misty Mountains', 'Ancient Kingdoms & Heritage'],
    highlight: 'Temple of the Sacred Tooth Relic',
  },
  {
    id: 'd4',
    name: 'Nuwara Eliya',
    image: 'https://images.unsplash.com/photo-1625996160533-3d0263f350c3?auto=format&fit=crop&w=800&q=80',
    description: 'Known as "Little England", this colonial-style town features manicured lawns, brick houses, tea estates, and a cool mountain climate.',
    bestTimeToVisit: 'February to May',
    activities: ['Golfing', 'Boating at Gregory Lake', 'Horton Plains Trek', 'High Tea'],
    coordinates: { x: 50, y: 58 },
    averageTemp: '16°C',
    nearbyTours: ['Tea Trails & Misty Mountains', 'Tropical Honeymoon Royalty'],
    highlight: 'Horton Plains & Gregory Lake',
  },
  {
    id: 'd5',
    name: 'Mirissa',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    description: 'A crescent-shaped tropical beach haven famed for whale watching, breathtaking sunsets, vibrant beach clubs, and Coconut Tree Hill.',
    bestTimeToVisit: 'November to April',
    activities: ['Whale Watching', 'Surfing', 'Snorkeling', 'Beach Clubs'],
    coordinates: { x: 42, y: 88 },
    averageTemp: '29°C',
    nearbyTours: ['Southern Golden Sands', 'Tropical Honeymoon Royalty'],
    highlight: 'Coconut Tree Hill & Whale Safari',
  },
  {
    id: 'd6',
    name: 'Galle',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    description: 'A historic Dutch colonial fortress city blending majestic ancient bastions with chic boutiques, luxury cafes, and artsy lanes.',
    bestTimeToVisit: 'October to April',
    activities: ['Dutch Fort Tour', 'Lighthouse Walk', 'Artsy Shopping', 'Gem Museum'],
    coordinates: { x: 34, y: 82 },
    averageTemp: '28°C',
    nearbyTours: ['Southern Golden Sands', 'Tropical Honeymoon Royalty'],
    highlight: 'Dutch Fort & Galle Lighthouse',
  },
  {
    id: 'd7',
    name: 'Yala',
    image: 'https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=800&q=80',
    description: 'Sri Lanka’s premier wildlife sanctuary boasting the highest density of leopards in the world alongside wild elephants and crocodiles.',
    bestTimeToVisit: 'February to June',
    activities: ['4x4 Safari', 'Glamping', 'Wildlife Snaps', 'Jungle Camping'],
    coordinates: { x: 65, y: 80 },
    averageTemp: '30°C',
    nearbyTours: ['Jungle & Safari Expedition'],
    highlight: 'Leopard Safari & Sithulpawwa',
  },
  {
    id: 'd8',
    name: 'Arugam Bay',
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f90f6?auto=format&fit=crop&w=800&q=80',
    description: 'A legendary surf capital known globally for its long, peeling point breaks, relaxed beach-party culture, and wild lagoon safaris.',
    bestTimeToVisit: 'May to September',
    activities: ['Surfing', 'Lagoon Boat Ride', 'Night Beach Parties', 'Yoga Retreats'],
    coordinates: { x: 74, y: 68 },
    averageTemp: '31°C',
    nearbyTours: ['The Ultimate Island Adrenaline'],
    highlight: 'Main Point Surfing & Whisky Point',
  }
];
