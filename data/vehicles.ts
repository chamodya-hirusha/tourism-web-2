export interface Vehicle {
  id: string;
  name: string;
  type: 'Car' | 'SUV' | 'Van' | 'Luxury' | 'Safari' | 'Mini Bus';
  pricePerDay: number;
  image: string;
  seats: number;
  transmission: 'Automatic' | 'Manual';
  luggage: number;
  description: string;
  fuel: 'Petrol' | 'Diesel' | 'Hybrid';
  features: string[];
  available: boolean;
}

export const vehicles: Vehicle[] = [
  {
    id: 'v1',
    name: 'Mercedes-Benz E-Class',
    type: 'Luxury',
    pricePerDay: 120,
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
    seats: 4,
    transmission: 'Automatic',
    luggage: 3,
    description: 'Experience ultimate premium luxury travel across Sri Lanka with chauffeur service. Perfect for business and executive leisure.',
    fuel: 'Petrol',
    features: ['Leather Seats', 'Dual Zone AC', 'Ambient Lighting', 'Chauffeur Driven', 'Mineral Water Provided'],
    available: true,
  },
  {
    id: 'v2',
    name: 'Toyota Land Cruiser Prado',
    type: 'SUV',
    pricePerDay: 95,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    seats: 7,
    transmission: 'Automatic',
    luggage: 5,
    description: 'Sturdy, dominant, and extremely comfortable off-roader designed for hill country and rugged terrain travel.',
    fuel: 'Diesel',
    features: ['4WD/AWD', 'Panoramic Sunroof', 'Advanced GPS', 'Massive Cargo Space', 'USB Charging Port'],
    available: true,
  },
  {
    id: 'v3',
    name: 'Toyota KDH Super GL',
    type: 'Van',
    pricePerDay: 75,
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
    seats: 10,
    transmission: 'Automatic',
    luggage: 8,
    description: 'The absolute king of luxury family transport in Sri Lanka. Exceptional seating comfort with adjustable high-back seats.',
    fuel: 'Diesel',
    features: ['Adjustable Dual AC', 'Spacious Legroom', 'Bluetooth Audio', 'Tinted Windows', 'Luggage Carrier Option'],
    available: true,
  },
  {
    id: 'v4',
    name: 'Toyota Axio Hybrid',
    type: 'Car',
    pricePerDay: 45,
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
    seats: 4,
    transmission: 'Automatic',
    luggage: 2,
    description: 'Eco-friendly, budget-friendly sedan ideal for city rides, quick beach escapes, and highways.',
    fuel: 'Hybrid',
    features: ['Super Fuel Efficient', 'Touchscreen Media', 'Reverse Camera', 'Smooth Automatic Drive', 'Airbags'],
    available: true,
  },
  {
    id: 'v5',
    name: 'Modified Land Rover Defender',
    type: 'Safari',
    pricePerDay: 110,
    image: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&w=800&q=80',
    seats: 6,
    transmission: 'Manual',
    luggage: 4,
    description: 'Customized open-roof classic safari jeep ready to conquer Yala, Wilpattu, and Minneriya national parks.',
    fuel: 'Diesel',
    features: ['Open Roof Canopy', 'Off-road Tires', 'Professional Safari Driver', 'First Aid Kit', 'Binocular Holders'],
    available: true,
  },
  {
    id: 'v6',
    name: 'Toyota Coaster Luxury',
    type: 'Mini Bus',
    pricePerDay: 150,
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
    seats: 29,
    transmission: 'Manual',
    luggage: 20,
    description: 'Premium spacious coach built for tourist groups. Deluxe audio system, high roof, and super cool air conditioning.',
    fuel: 'Diesel',
    features: ['PA Micro System', 'Refrigerator Box', 'Individual AC Vents', 'Adjustable Seats', 'Ample Overhead Storage'],
    available: true,
  },
  {
    id: 'v7',
    name: 'BMW 5 Series M-Sport',
    type: 'Luxury',
    pricePerDay: 140,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80',
    seats: 4,
    transmission: 'Automatic',
    luggage: 3,
    description: 'Indulge in German engineering. High-performance, luxury executive styling for premium island tours.',
    fuel: 'Petrol',
    features: ['M-Sport Design', 'Gesture Controls', 'Premium Sound System', 'Chauffeur Service', 'VIP Security Glass'],
    available: false,
  },
  {
    id: 'v8',
    name: 'Honda Vezel SUV',
    type: 'SUV',
    pricePerDay: 55,
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80',
    seats: 5,
    transmission: 'Automatic',
    luggage: 3,
    description: 'Sophisticated compact SUV providing absolute ride quality, high safety standards, and elegant cabin.',
    fuel: 'Hybrid',
    features: ['Active Braking', 'Cruise Control', 'Climate Control AC', 'Spacious Cargo Trunk', 'Multi-view Monitor'],
    available: true,
  }
];
