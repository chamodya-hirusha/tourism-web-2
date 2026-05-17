'use client';

import { packages } from '@/data/packages';
import { motion } from 'framer-motion';
import { Star, Clock, MapPin, Eye, PhoneCall } from 'lucide-react';
import Link from 'next/link';
import SectionHeading from '../ui/SectionHeading';

export default function PackagesSection() {
  // Showcase first 3 packages on home page
  const featuredPackages = packages.slice(0, 3);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-linear-to-b from-transparent via-sky-50/20 to-transparent">
      
      {/* Dynamic Header */}
      <SectionHeading
        badge="Curated Experiences"
        title="Most Popular Packages"
        subtitle="Meticulously crafted private journeys featuring breathtaking landmarks, premium boutique stays, and adventure."
      />

      {/* 3-column Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {featuredPackages.map((pkg, index) => (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl border border-slate-100 hover:border-sky-100 transition-all duration-500 flex flex-col h-full"
          >
            {/* Image Header with Hover Zoom */}
            <div className="relative h-64 w-full overflow-hidden">
              <img
                src={pkg.image}
                alt={pkg.name}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
              />
              
              {/* Category tag */}
              <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-[10px] uppercase tracking-widest font-extrabold px-3.5 py-1.5 rounded-full text-sky-500 shadow-xs border border-sky-100">
                {pkg.type}
              </span>

              {/* Price badge */}
              <span className="absolute bottom-4 right-4 bg-linear-to-r from-sky-400 to-ocean-blue text-white text-sm font-extrabold px-4.5 py-2 rounded-full shadow-lg">
                From ${pkg.price}
              </span>
            </div>

            {/* Content Details */}
            <div className="p-6.5 flex flex-col flex-grow gap-4">
              
              {/* Header Info */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-1">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-slate-400 font-bold ml-1">
                    {pkg.rating} ({pkg.reviewsCount} reviews)
                  </span>
                </div>
                
                <h3 className="font-heading font-extrabold text-xl text-navy-text leading-tight group-hover:text-ocean-blue transition-colors">
                  {pkg.name}
                </h3>
              </div>

              {/* Description */}
              <p className="text-slate-500 text-xs font-semibold leading-relaxed line-clamp-3">
                {pkg.description}
              </p>

              {/* Quick Specs */}
              <div className="flex flex-col gap-2 mt-2 pt-4 border-t border-slate-100 text-xs font-semibold text-slate-500">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-sky-400" />
                  <span>{pkg.duration}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span className="line-clamp-1">{pkg.locations.join(' • ')}</span>
                </div>
              </div>

              {/* CTA Booking panel */}
              <div className="mt-auto pt-4 flex gap-3">
                <Link
                  href="/packages"
                  className="flex-1 inline-flex items-center justify-center text-center bg-slate-50 hover:bg-sky-50 text-slate-700 hover:text-ocean-blue font-bold text-xs py-3.5 px-4 rounded-xl border border-slate-200/60 hover:border-sky-200/40 transition-colors"
                >
                  View Details
                </Link>
                <a
                  href={`https://wa.me/94771234567?text=Hi%20CeylonPremium,%20I'm%20interested%20in%20booking%20the%20${pkg.name}%20package.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-linear-to-r from-sky-400 to-ocean-blue text-white font-extrabold text-xs py-3.5 px-4 rounded-xl shadow-md hover:shadow-lg transition-all"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Book Now</span>
                </a>
              </div>

            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer Nav Link */}
      <div className="mt-14 text-center">
        <Link
          href="/packages"
          className="inline-flex items-center gap-2 text-sm font-bold text-ocean-blue hover:text-sky-500 transition-colors group"
        >
          <span>Explore All Tour Packages</span>
          <Eye className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

    </section>
  );
}
