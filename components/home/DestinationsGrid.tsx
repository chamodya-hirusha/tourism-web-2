'use client';

import { destinations } from '@/data/destinations';
import { motion } from 'framer-motion';
import { Compass, Cloud, MapPin, Eye } from 'lucide-react';
import Link from 'next/link';
import SectionHeading from '../ui/SectionHeading';

export default function DestinationsGrid() {
  // Showcase first 4 destinations on home page
  const featuredDestinations = destinations.slice(0, 4);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Dynamic Header */}
      <SectionHeading
        badge="Wanderlust"
        title="Top Destinations"
        subtitle="Unveil the diverse wonder of Sri Lanka. From mist-wrapped mountain peaks to sun-drenched golden beaches."
      />

      {/* Grid Layout: First two are tall/wide, last two standard */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {featuredDestinations.map((dest, index) => {
          // Custom column spanning for unique mosaic look
          const colSpan = index === 0 || index === 3 ? 'md:col-span-7' : 'md:col-span-5';
          
          return (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative h-96 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer ${colSpan}`}
            >
              {/* Image Graphic */}
              <img
                src={dest.image}
                alt={dest.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
              />
              
              {/* Gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-black/20" />
              
              {/* Top Quick Badges */}
              <div className="absolute top-4 inset-x-4 flex justify-between items-center pointer-events-none">
                <span className="bg-white/90 backdrop-blur-md text-[10px] font-bold px-3 py-1 rounded-full text-slate-700 border border-slate-200">
                  📅 {dest.bestTimeToVisit}
                </span>
                <span className="flex items-center gap-1 bg-sky-400/90 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full">
                  <Cloud className="w-3.5 h-3.5" />
                  {dest.averageTemp}
                </span>
              </div>

              {/* Bottom Content Detail Panel */}
              <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col gap-2.5 text-white">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-300">Destination</span>
                </div>
                
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl leading-none">
                  {dest.name}
                </h3>
                
                <p className="text-white/80 text-xs font-semibold leading-relaxed line-clamp-2 max-w-lg mt-1 group-hover:line-clamp-none transition-all duration-300">
                  {dest.description}
                </p>

                {/* Micro activities pills - slide in on hover */}
                <div className="flex flex-wrap gap-1.5 mt-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  {dest.activities.map((act, i) => (
                    <span key={i} className="text-[9px] font-extrabold uppercase bg-white/20 backdrop-blur-xs px-2.5 py-1 rounded-md text-white border border-white/10">
                      {act}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          );
        })}
      </div>

      {/* Footer Nav Link */}
      <div className="mt-12 text-center">
        <Link
          href="/destinations"
          className="inline-flex items-center gap-2 text-sm font-bold text-ocean-blue hover:text-sky-500 transition-colors group"
        >
          <span>Explore All 8 Top Destinations</span>
          <Eye className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

    </section>
  );
}
