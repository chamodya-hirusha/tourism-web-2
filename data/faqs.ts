export interface FAQItem {
  id: string;
  category: 'Booking' | 'Refund' | 'Vehicles' | 'Payment' | 'Custom';
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    id: 'faq1',
    category: 'Booking',
    question: 'How do I book a tour or a vehicle?',
    answer: 'You can browse our selection of vehicles and tour packages, click on "Book on WhatsApp", and it will generate an automated message for our customer support team who will assist you instantly with the itinerary confirmation, vehicle slot locking, and advance deposit instructions.',
  },
  {
    id: 'faq2',
    category: 'Booking',
    question: 'Do you offer self-drive vehicles, or are they all chauffeur-driven?',
    answer: 'We provide both self-drive options (for standard cars and SUVs, subject to international driving permit verification) and premium chauffeur-driven options. Highly recommended luxury tours and safari jeeps are strictly chauffeur/guide-driven to ensure your ultimate relaxation.',
  },
  {
    id: 'faq3',
    category: 'Refund',
    question: 'What is your cancellation and refund policy?',
    answer: 'Cancellations made 14 days or more before the pickup/tour start date receive a full 100% refund of the deposit. Cancellations made between 7-13 days receive a 50% refund. Cancellations under 7 days are non-refundable, but we allow date changes free of charge up to 48 hours beforehand.',
  },
  {
    id: 'faq4',
    category: 'Vehicles',
    question: 'Are fuel and driver fees included in the vehicle pricing?',
    answer: 'For chauffeur-driven packages, driver accommodation and standard mileage fuel are fully included. For self-drive bookings, fuel is run on a "tank-to-tank" basis (you receive it full and return it full) and driver accommodation is charged additionally if you select an optional overnight driver.',
  },
  {
    id: 'faq5',
    category: 'Payment',
    question: 'What payment methods do you accept?',
    answer: 'We accept secure payments via Visa, Mastercard, American Express, PayPal, Bank Transfers (local/international LKR/USD), and cash on arrival. A minor deposit (typically 20%) is required to lock in your booking.',
  },
  {
    id: 'faq6',
    category: 'Custom',
    question: 'Can I design a customized itinerary for my Sri Lankan trip?',
    answer: 'Absolutely! Our specialty is tailoring tailor-made journeys. You can click on the "AI Trip Planner" or contact us via WhatsApp to share your desired destinations, duration, hotel preferences, and vehicle types. Our destination experts will formulate a personalized plan within 2 hours.',
  },
  {
    id: 'faq7',
    category: 'Vehicles',
    question: 'What happens if a vehicle breaks down during the tour?',
    answer: 'We have 24/7 roadside assistance across Sri Lanka. In the rare case of a breakdown, we immediately dispatch a replacement vehicle of the same or higher category from our nearest regional hub to ensure your travel schedule is uninterrupted.',
  },
  {
    id: 'faq8',
    category: 'Custom',
    question: 'Are entry tickets to national parks and heritage sites included in tour prices?',
    answer: 'Unless specifically mentioned in your customized itinerary, entry tickets to Sigiriya Rock, Kandy Temple, safari parks (like Yala), etc., are not included in the standard price. We can, however, pre-purchase these tickets for you to skip queues if requested.',
  }
];
