'use client';

import { useState } from 'react';
import { packages, TourPackage } from '@/data/packages';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Clock, MapPin, Check, PhoneCall, Sparkles, MessageSquareHeart, ShieldCheck } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const categories = ['All', 'Beach Escape', 'Hill Country Tour', 'Wildlife Safari', 'Cultural Journey', 'Luxury Honeymoon', 'Adventure Trips'];
const tiers = ['All Tiers', 'Budget Friendly', 'Starter Class', 'Premium Luxury'];

export default function TourPackagesPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [activeTier, setActiveTier] = useState('All Tiers');

  // Filter package logic
  const filteredPackages = packages.filter((pkg) => {
    const matchesCat = activeTab === 'All' || pkg.type === activeTab;
    
    let matchesTier = true;
    if (activeTier === 'Budget Friendly') matchesTier = pkg.tier === 'Budget';
    else if (activeTier === 'Starter Class') matchesTier = pkg.tier === 'Starter';
    else if (activeTier === 'Premium Luxury') matchesTier = pkg.tier === 'Premium';

    return matchesCat && matchesTier;
  });

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col gap-12">
      
      {/* Page Header */}
      <SectionHeading
        badge="Tailored Budgets"
        title="Unveiling Sri Lanka"
        subtitle="Choose the perfect pricing tier that fits your standard: Backpacker Budget, Executive Starter, or ultra-luxe Premium VIP."
      />

      {/* FILTER CONSOLE CONTAINER */}
      <div className="bg-white rounded-3xl p-6.5 border border-slate-100 shadow-xs flex flex-col gap-6">
        
        {/* Tier Selector (Starter, Premium, Budget Friendly) */}
        <div className="flex flex-col gap-3">
          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest px-1">Select Pricing Tier</span>
          <div className="flex flex-wrap gap-2.5">
            {tiers.map((tier) => (
              <button
                key={tier}
                onClick={() => setActiveTier(tier)}
                className={`px-4.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 border ${
                  activeTier === tier
                    ? 'bg-linear-to-r from-sky-400 to-ocean-blue text-white border-sky-400 shadow-md scale-102'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-navy-text border-slate-200/50 shadow-2xs'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>

        {/* Category Tabs Filter Bar */}
        <div className="flex flex-col gap-3 pt-4.5 border-t border-slate-100/60">
          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest px-1">Select Experience Category</span>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 border ${
                  activeTab === cat
                    ? 'bg-sky-100/60 text-ocean-blue border-sky-300 shadow-3xs'
                    : 'bg-white text-slate-500 hover:text-sky-500 hover:border-sky-200/50 border-slate-200/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Grid List */}
      <motion.div 
        layout 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredPackages.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group bg-white glass-card rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col h-full border border-slate-100/80 hover:border-sky-200/40"
            >
              {/* Photo Header */}
              <div className="relative h-64 w-full overflow-hidden bg-slate-50">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                />
                
                {/* Category chip */}
                <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-[9px] uppercase tracking-widest font-extrabold px-3.5 py-1.5 rounded-full text-sky-500 shadow-2xs border border-sky-100">
                  {pkg.type}
                </span>

                {/* Pricing Tier Badge */}
                <span className={`absolute top-4 right-4 text-[9px] uppercase tracking-widest font-extrabold px-3.5 py-1.5 rounded-full shadow-2xs border ${
                  pkg.tier === 'Premium'
                    ? 'bg-amber-500/90 text-white border-amber-400'
                    : pkg.tier === 'Starter'
                    ? 'bg-sky-500/90 text-white border-sky-400'
                    : 'bg-emerald-500/90 text-white border-emerald-400'
                }`}>
                  ★ {pkg.tier === 'Budget' ? 'Budget' : pkg.tier}
                </span>

                {/* Duration chip */}
                <span className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-sky-300" />
                  {pkg.duration}
                </span>

                {/* Rating stars */}
                <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full shadow-2xs border border-slate-100">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-[10px] font-bold text-slate-800">{pkg.rating}</span>
                </div>
              </div>

              {/* Main specifications */}
              <div className="p-6.5 flex flex-col flex-grow gap-4">
                
                <div className="flex flex-col gap-2">
                  <h3 className="font-heading font-extrabold text-xl text-navy-text leading-tight group-hover:text-ocean-blue transition-colors">
                    {pkg.name}
                  </h3>
                  <div className="flex items-center gap-1 text-slate-400">
                    <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                    <span className="text-xs font-semibold line-clamp-1">{pkg.locations.join(' → ')}</span>
                  </div>
                </div>

                <p className="text-slate-500 text-xs font-medium leading-relaxed">
                  {pkg.description}
                </p>

                {/* Tour Highlights list */}
                <div className="flex flex-col gap-2 pt-2">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-extrabold">Tour Highlights</span>
                  <div className="flex flex-col gap-1.5">
                    {pkg.highlights.slice(0, 3).map((high, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs font-semibold text-slate-600">
                        <Check className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        <span>{high}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Activities Row */}
                <div className="flex flex-wrap gap-1.5 py-1">
                  {pkg.activities.map((act, i) => (
                    <span key={i} className="text-[9px] font-extrabold uppercase tracking-wide bg-sky-50 text-sky-600 border border-sky-100 px-2.5 py-1 rounded-md">
                      {act}
                    </span>
                  ))}
                </div>

                {/* Footer and dynamic booking CTA */}
                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Price per Person</span>
                    <span className="font-heading font-extrabold text-navy-text text-2xl">
                      ${pkg.price}
                      <span className="text-xs font-semibold text-slate-400"> /total</span>
                    </span>
                  </div>

                  <a
                    href={`https://wa.me/94771234567?text=Hi%20CeylonPremium,%20I%20would%20like%20to%20book%20the%20${pkg.tier}%20tier%20${pkg.name}%20(${pkg.duration})%20package.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-linear-to-r from-sky-400 to-ocean-blue hover:from-ocean-blue hover:to-sky-500 text-white font-extrabold text-xs transition-all shadow-md hover:shadow-lg btn-glow-blue cursor-pointer"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Inquire Now</span>
                  </a>
                </div>

              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Floating Customize Banner */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-20 bg-linear-to-tr from-sky-50 to-indigo-50/50 rounded-3xl p-8 border border-sky-100/60 shadow-lg text-center flex flex-col items-center gap-4.5"
      >
        <span className="h-10 w-10 rounded-full bg-white shadow-xs flex items-center justify-center text-sky-500 border border-sky-100">
          <MessageSquareHeart className="w-5 h-5 animate-pulse" />
        </span>
        <h3 className="font-heading font-extrabold text-2xl text-navy-text">Want a fully customized tour itinerary?</h3>
        <p className="text-sm text-slate-500 font-semibold max-w-xl">
          Share your favorite destinations, duration, and budget. Our experts will layout a tailor-made day-by-day plan absolutely free of charge!
        </p>
        <a
          href="https://wa.me/94771234567?text=Hi%20CeylonPremium,%20I'd%20like%20to%20customize%20a%20private%20tour%20for%20my%20group."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm shadow-md transition-all active:scale-95"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Chat with Tour Planner</span>
        </a>
      </motion.div>

    </div>
  );
}
