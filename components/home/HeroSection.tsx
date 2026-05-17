'use client';

import { motion } from 'framer-motion';
import { Compass, PhoneCall, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
      
      {/* Real-time Cinematic Background Graphic Layer */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 select-none scale-102"
        style={{ backgroundImage: `url('/images/hero.png')` }}
      />
      
      {/* Airy Soft Blue Light Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-white/20 via-sky-50/40 to-ice-white" />
      
      {/* Light Rays Effect */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-200/20 rounded-full blur-3xl mix-blend-screen animate-pulse" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-blue-100/10 rounded-full blur-3xl mix-blend-screen" />

      {/* Moving Clouds Effect (Light Opacity) */}
      <div 
        className="absolute inset-x-0 top-10 h-32 bg-[url('https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?auto=format&fit=crop&w=1920&q=20')] bg-repeat-x opacity-10 blur-xs pointer-events-none cloud-anim-1" 
        style={{ backgroundSize: 'contain' }}
      />
      <div 
        className="absolute inset-x-0 top-20 h-40 bg-[url('https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?auto=format&fit=crop&w=1920&q=20')] bg-repeat-x opacity-5 blur-sm pointer-events-none cloud-anim-2" 
        style={{ backgroundSize: 'contain' }}
      />

      {/* Floating UI Card Graphic - Hidden on Mobile */}
      <div className="hidden lg:block absolute bottom-24 left-10 glass-card p-4.5 rounded-2xl max-w-xs shadow-2xl hover:scale-105 transition-transform duration-300">
        <div className="flex items-center gap-3">
          <span className="h-10 w-10 flex items-center justify-center rounded-lg bg-sky-100 text-sky-500">
            <Sparkles className="w-5 h-5 animate-spin-slow" />
          </span>
          <div>
            <h4 className="text-xs font-bold text-navy-text">AI Trip Planner</h4>
            <p className="text-[10px] text-slate-500 font-medium">Create customized Sri Lanka plans in seconds.</p>
          </div>
        </div>
      </div>

      <div className="hidden lg:block absolute bottom-40 right-10 glass-card p-4.5 rounded-2xl max-w-xs shadow-2xl hover:scale-105 transition-transform duration-300">
        <div className="flex items-center gap-3">
          <span className="h-10 w-10 flex items-center justify-center rounded-lg bg-emerald-100 text-emerald-500">
            <PhoneCall className="w-5 h-5" />
          </span>
          <div>
            <h4 className="text-xs font-bold text-navy-text">24/7 VIP Concierge</h4>
            <p className="text-[10px] text-slate-500 font-medium">Highly recommended chauffeur services.</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative max-w-5xl mx-auto text-center flex flex-col items-center gap-8">
        
        {/* Floating Mini Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-sky-100/50 shadow-md text-xs font-bold text-ocean-blue tracking-wider uppercase text-glow-blue"
        >
          <Compass className="w-3.5 h-3.5 animate-spin-slow text-sky-400" />
          <span>A paradise island awaits you</span>
        </motion.div>

        {/* Cinematic Animated Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading font-extrabold text-4xl sm:text-6xl md:text-7xl text-navy-text tracking-tight max-w-4xl leading-tight"
        >
          Discover Sri Lanka <br className="hidden sm:inline" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-ocean-blue to-blue-600 drop-shadow-xs">
            Like Never Before
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base sm:text-xl text-slate-600 font-medium max-w-2xl leading-relaxed"
        >
          Embark on a luxury journey with bespoke vehicle bookings & unforgettable private tour packages designed around your dreams.
        </motion.p>

        {/* Hero CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4.5 mt-4"
        >
          <Link
            href="/packages"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-linear-to-r from-sky-400 to-ocean-blue hover:from-ocean-blue hover:to-sky-500 text-white font-extrabold text-base rounded-full shadow-xl hover:shadow-2xl btn-glow-blue transition-all active:scale-95 cursor-pointer"
          >
            <span>Explore Tour Packages</span>
            <Sparkles className="w-4 h-4" />
          </Link>
          
          <a
            href="https://wa.me/94771234567?text=Hi%20CeylonPremium,%20I%20would%20like%20to%20inquire%20about%20a%20luxury%20tour."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/80 hover:bg-white text-navy-text border border-slate-200 hover:border-sky-300 font-extrabold text-base rounded-full shadow-md hover:shadow-lg transition-all active:scale-95"
          >
            <PhoneCall className="w-4 h-4 text-sky-400 animate-pulse" />
            <span>Book via WhatsApp</span>
          </a>
        </motion.div>

        {/* Live Sri Lanka Weather quick ticker info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="flex items-center gap-4 text-xs font-semibold text-slate-400/80 tracking-wide mt-8"
        >
          <span>🌴 100% Tailored Itineraries</span>
          <span>•</span>
          <span>🚗 Certified Professional Drivers</span>
          <span>•</span>
          <span>⭐ 5.0 Star Guest Rating</span>
        </motion.div>

      </div>
    </section>
  );
}
