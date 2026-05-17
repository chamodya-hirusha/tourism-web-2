'use client';

import { motion } from 'framer-motion';
import { Sparkles, CalendarCheck, ShieldCheck, MapPin } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const steps = [
  {
    icon: <CalendarCheck className="w-5 h-5 text-sky-500" />,
    title: '1. Select Vehicle & Route',
    desc: 'Browse our luxurious fleet of cars, SUVs, vans, safari jeeps, and curated tour paths. Choose the setup that fits your party size and style.',
  },
  {
    icon: <Sparkles className="w-5 h-5 text-sky-500" />,
    title: '2. Customize Itinerary',
    desc: 'Engage with our customized AI Trip Planner tool, or jump on WhatsApp for a dedicated destination expert to draft your exact day-by-day map.',
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-sky-500" />,
    title: '3. Secure Booking Slot',
    desc: 'Pay a secure minor booking advance deposit via Visa/Mastercard, Amex, or bank transfers. We immediately lock in your premium vehicle and driver.',
  },
  {
    icon: <MapPin className="w-5 h-5 text-sky-500" />,
    title: '4. Embark on Adventure',
    desc: 'Your professional English-speaking guide meets you at Colombo airport or hotel. Lean back, sink into your soft high-back seats, and explore paradise!',
  },
];

export default function TravelTimeline() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      
      {/* Dynamic Header */}
      <SectionHeading
        badge="Roadmap"
        title="Bespoke Booking Journey"
        subtitle="Uncomplicating your holiday prep. Here is how we design and secure your premium private travel from arrival to take-off."
      />

      {/* Vertical Timeline Track */}
      <div className="relative border-l-2 border-sky-100 pl-6 sm:pl-10 flex flex-col gap-12 ml-4 sm:ml-8">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="relative flex flex-col gap-2 group"
          >
            {/* Timeline Dot Indicator */}
            <span className="absolute -left-[45px] sm:-left-[61px] top-1 h-8 w-8 rounded-full bg-white border-2 border-sky-300 flex items-center justify-center shadow-xs group-hover:scale-110 group-hover:border-ocean-blue transition-all duration-300">
              {step.icon}
            </span>

            {/* Step Heading */}
            <h3 className="font-heading font-extrabold text-base sm:text-lg text-navy-text group-hover:text-ocean-blue transition-colors">
              {step.title}
            </h3>

            {/* Description */}
            <p className="text-slate-500 text-xs sm:text-sm font-medium leading-relaxed max-w-2xl">
              {step.desc}
            </p>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
