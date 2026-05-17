export interface Testimonial {
  id: string;
  name: string;
  country: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
  tourName: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sophia Miller',
    country: 'United Kingdom',
    role: 'Travel Blogger',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    text: 'The best vacation of our lives! The Toyota Land Cruiser Prado was immaculate, our driver-guide was extremely knowledgeable, and Ella was absolutely stunning. Booking through WhatsApp took less than 5 minutes!',
    tourName: 'Tea Trails & Misty Mountains',
  },
  {
    id: 't2',
    name: 'David Kowalski',
    country: 'Poland',
    role: 'Software Architect',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    text: 'Top-notch premium service. The Mercedes E-class was pristine, air conditioning was powerful, and our driver handled the winding mountain bends of Nuwara Eliya with absolute ease. 10/10 recommendation.',
    tourName: 'Luxury Honeymoon Royalty',
  },
  {
    id: 't3',
    name: 'Elena Rostova',
    country: 'Germany',
    role: 'Freelance Photographer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    text: 'A brilliant safari experience. The modified Land Rover Defender with its open-roof setup was amazing for capturing leopard pictures in Yala. Highly professional crew!',
    tourName: 'Jungle & Safari Expedition',
  },
  {
    id: 't4',
    name: 'Marc & Chloe',
    country: 'France',
    role: 'Couple Travelers',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    text: 'Unforgettable southern coastline tour. Surfing in Arugam Bay, walking inside Galle Dutch Fort, and sleeping in boutique beachfront villas was purely magical. Will definitely visit again.',
    tourName: 'Southern Golden Sands',
  },
  {
    id: 't5',
    name: 'Jonathan Lim',
    country: 'Singapore',
    role: 'Corporate Executive',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    text: 'Booked the Toyota Coaster luxury mini-bus for a corporate retreat of 20 people. Exceptional service, high comfort, and a very safe driver. Essential choice for group travel.',
    tourName: 'Ancient Kingdoms & Heritage',
  }
];
