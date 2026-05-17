'use client';

import { testimonials } from '@/data/testimonials';
import Marquee from 'react-fast-marquee';
import { Star, Quote } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

export default function Testimonials() {
  return (
    <section className="py-20 bg-linear-to-b from-sky-50/20 via-white to-transparent overflow-hidden">
      
      {/* Dynamic Header */}
      <SectionHeading
        badge="Guest Stories"
        title="Unforgettable Memories"
        subtitle="Read real reviews from global travelers who experienced our premium vehicle rentals and personalized itineraries."
      />

      {/* Infinite Scrolling Marquee Wrapper */}
      <div className="relative w-full py-4">
        {/* Soft edge blur overlays */}
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <Marquee speed={35} pauseOnHover={true} gradient={false}>
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="w-96 mx-4 glass-card p-6 rounded-2xl flex flex-col gap-4.5 bg-white border border-slate-100 hover:border-sky-200/50 hover:shadow-lg transition-all duration-300 select-none cursor-pointer"
            >
              {/* Star Rating & Quote Mark */}
              <div className="flex justify-between items-center">
                <div className="flex text-amber-400">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-sky-200/50 shrink-0" />
              </div>

              {/* Review Text */}
              <p className="text-slate-600 text-xs font-semibold leading-relaxed italic">
                "{test.text}"
              </p>

              {/* Tour Name Tag */}
              <div className="bg-sky-50 px-3 py-1.5 rounded-lg w-max border border-sky-100/50">
                <span className="text-[10px] font-extrabold uppercase text-sky-600">
                  🎒 Tour: {test.tourName}
                </span>
              </div>

              <hr className="border-slate-100" />

              {/* User Bio */}
              <div className="flex items-center gap-3">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="h-10 w-10 rounded-full object-cover border-2 border-sky-200/50"
                />
                <div className="flex flex-col">
                  <span className="font-heading font-bold text-xs text-navy-text leading-tight">
                    {test.name}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold mt-0.5">
                    {test.role} • {test.country}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </Marquee>
      </div>

    </section>
  );
}
