'use client';

import { vehicles } from '@/data/vehicles';
import { motion } from 'framer-motion';
import { Users, Briefcase, Fuel, Settings, Eye, PhoneCall } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from '../ui/SectionHeading';

export default function VehicleCarousel() {
  // Take first 4 vehicles for home page showcase
  const featuredVehicles = vehicles.slice(0, 4);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Dynamic Header */}
      <SectionHeading
        badge="Elite Transport"
        title="Our Premium Fleet"
        subtitle="Unparalleled seating comfort, advanced off-road setups, and executive style. Rent with private certified drivers."
      />

      {/* Grid Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuredVehicles.map((vehicle, index) => (
          <motion.div
            key={vehicle.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group glass-card rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full bg-white/70"
          >
            {/* Image Wrapper */}
            <div className="relative h-48 w-full overflow-hidden">
              <img
                src={vehicle.image}
                alt={vehicle.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-[10px] uppercase tracking-widest font-extrabold px-3 py-1 rounded-full text-sky-500 shadow-xs border border-sky-100">
                {vehicle.type}
              </span>
              {vehicle.available ? (
                <span className="absolute top-3 right-3 flex items-center gap-1 bg-emerald-50/95 backdrop-blur-md text-[10px] font-bold px-2.5 py-1 rounded-full text-emerald-600 shadow-xs border border-emerald-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Available Live
                </span>
              ) : (
                <span className="absolute top-3 right-3 bg-slate-50/90 text-slate-500 text-[10px] font-semibold px-2.5 py-1 rounded-full">
                  Booked Out
                </span>
              )}
            </div>

            {/* Content Details */}
            <div className="p-5 flex flex-col flex-grow gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="font-heading font-bold text-lg text-navy-text group-hover:text-ocean-blue transition-colors">
                  {vehicle.name}
                </h3>
                <p className="text-xs text-slate-400 font-semibold">{vehicle.fuel} • {vehicle.transmission}</p>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-3.5 py-3 border-y border-slate-100 text-xs font-semibold text-slate-500">
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-sky-400" />
                  <span>{vehicle.seats} Passengers</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-sky-400" />
                  <span>{vehicle.luggage} Cases</span>
                </div>
              </div>

              {/* Price details & CTA */}
              <div className="mt-auto pt-2 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Daily Rate</span>
                  <span className="font-heading font-extrabold text-navy-text text-xl">
                    ${vehicle.pricePerDay}
                    <span className="text-xs font-semibold text-slate-400">/day</span>
                  </span>
                </div>
                
                <a
                  href={`https://wa.me/94771234567?text=Hi%20CeylonPremium,%20I%20would%20like%20to%20book%20the%20${vehicle.name}%20for%20a%20private%20trip.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-xl bg-sky-50 hover:bg-sky-400 text-sky-500 hover:text-white flex items-center justify-center transition-all shadow-xs border border-sky-100 hover:border-sky-400"
                  title="WhatsApp Enquiry"
                >
                  <PhoneCall className="w-4.5 h-4.5" />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer Nav Link */}
      <div className="mt-12 text-center">
        <Link
          href="/vehicles"
          className="inline-flex items-center gap-2 text-sm font-bold text-ocean-blue hover:text-sky-500 transition-colors group"
        >
          <span>View All Vehicles</span>
          <Eye className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

    </section>
  );
}
