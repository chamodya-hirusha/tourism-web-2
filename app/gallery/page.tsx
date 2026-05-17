'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Play, X, Compass, ArrowLeft, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

interface GalleryItem {
  id: string;
  category: 'Beaches' | 'Mountains' | 'Wildlife' | 'Vehicles';
  src: string;
  title: string;
  location: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    category: 'Mountains',
    src: 'https://images.unsplash.com/photo-1545161296-d9c2c241f2ad?auto=format&fit=crop&w=800&q=80',
    title: 'Scenic Ella Odyssey Train Track',
    location: 'Ella Hills',
  },
  {
    id: 'g2',
    category: 'Beaches',
    src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    title: 'Coconut Tree Hill Crescent Shore',
    location: 'Mirissa Coastline',
  },
  {
    id: 'g3',
    category: 'Wildlife',
    src: 'https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=800&q=80',
    title: 'Majestic Wild Elephant Herds Crossing',
    location: 'Udawalawe Reserve',
  },
  {
    id: 'g4',
    category: 'Vehicles',
    src: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    title: 'Toyota Prado Chauffeur Fleet Standby',
    location: 'Nuwara Eliya Hills',
  },
  {
    id: 'g5',
    category: 'Mountains',
    src: 'https://images.unsplash.com/photo-1588598126707-160fa4e82dfd?auto=format&fit=crop&w=800&q=80',
    title: 'Ancient Sigiriya Lion Sky Fortress',
    location: 'Central Plains Matale',
  },
  {
    id: 'g6',
    category: 'Beaches',
    src: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    title: 'Historic Colonial Dutch Bastions Lighthouse',
    location: 'Galle Fort Bastion',
  },
  {
    id: 'g7',
    category: 'Wildlife',
    src: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&w=800&q=80',
    title: 'Glamping Safari Base Campsite',
    location: 'Yala National Park',
  },
  {
    id: 'g8',
    category: 'Vehicles',
    src: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
    title: 'Premium Mercedes Benz E-Class Airport Pickup',
    location: 'Colombo Airport VIP',
  }
];

const categories = ['All', 'Beaches', 'Mountains', 'Wildlife', 'Vehicles'];

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter items logic
  const filteredItems = activeTab === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeTab);

  // Lightbox navigation
  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1);
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1);
  };

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col gap-20">
      
      {/* Page Header */}
      <SectionHeading
        badge="Sight Gallery"
        title="Cinematic Island Capture"
        subtitle="Browse our collections of professional photography and high-altitude drone perspectives. Select any card to launch lightboxes."
      />

      {/* Categories Tabs Filter Bar */}
      <div className="flex flex-wrap gap-2.5 justify-center pb-2 border-b border-slate-100">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-4.5 py-2 rounded-full text-xs font-bold transition-all duration-300 border ${
              activeTab === cat
                ? 'bg-linear-to-r from-sky-400 to-ocean-blue text-white border-sky-400 shadow-md scale-102'
                : 'bg-white text-slate-500 hover:text-sky-500 hover:border-sky-200/50 border-slate-200/60 shadow-2xs'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry CSS Grid Layout */}
      <motion.div 
        layout 
        className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              onClick={() => setLightboxIndex(index)}
              className="break-inside-avoid relative rounded-3xl overflow-hidden shadow-xs hover:shadow-xl border border-slate-100 hover:border-sky-200/30 transition-all duration-300 cursor-pointer group bg-slate-50"
            >
              {/* Image element */}
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-auto object-cover group-hover:scale-103 transition-transform duration-500 group-hover:blur-3xs"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Floating Meta Details (revealed on hover) */}
              <div className="absolute bottom-5 inset-x-5 text-white opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300 flex flex-col gap-1 pointer-events-none">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-sky-300">
                  📍 {item.location}
                </span>
                <h4 className="font-heading font-extrabold text-sm leading-tight">
                  {item.title}
                </h4>
              </div>

              {/* Micro Camera trigger icon */}
              <div className="absolute top-4 right-4 h-8 w-8 rounded-full bg-white/80 backdrop-blur-xs flex items-center justify-center text-slate-600 shadow-sm border border-white/20 group-hover:scale-110 transition-transform">
                <Camera className="w-4 h-4 text-sky-500" />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* 2. DRONE FOOTAGE SHOWCASE */}
      <section className="bg-linear-to-tr from-sky-50/50 to-indigo-50/30 rounded-3xl p-8 sm:p-12 border border-sky-100/60 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="px-3 py-1 rounded-full text-[10px] font-extrabold bg-white text-ocean-blue tracking-wider uppercase border border-sky-200/40 w-max shadow-2xs">
              Drone Reels
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-navy-text leading-tight">
              Unrivaled High-Altitude Perspectives
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm font-medium leading-relaxed">
              Explore the raw, dramatic landscapes of Nuwara Eliya tea trails, Mirissa golden coves, and Yala rivers captured by our professional media drones. Enjoy high-quality reels.
            </p>
            <a
              href="https://wa.me/94771234567?text=Hi%20CeylonPremium,%20I'm%20planning%20a%20commercial/photo%20shoot%20tour."
              target="_blank"
              rel="noopener noreferrer"
              className="w-max inline-flex items-center gap-2 bg-linear-to-r from-sky-400 to-ocean-blue hover:from-ocean-blue hover:to-sky-500 text-white font-extrabold text-xs px-6 py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg btn-glow-blue"
            >
              <Camera className="w-4.5 h-4.5" />
              <span>Inquire Professional Tour Shoots</span>
            </a>
          </div>

          <div className="lg:col-span-6 relative h-64 sm:h-80 rounded-2xl overflow-hidden shadow-2xl group cursor-pointer bg-slate-200">
            <img
              src="https://images.unsplash.com/photo-1545161296-d9c2c241f2ad?auto=format&fit=crop&w=800&q=80"
              alt="Drone Tea Estate"
              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/35 backdrop-blur-3xs" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="h-16 w-16 rounded-full bg-white text-sky-500 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                <Play className="w-6 h-6 fill-current text-ocean-blue" />
              </span>
            </div>
            <div className="absolute bottom-4 left-4 text-white">
              <span className="text-[9px] font-bold uppercase tracking-wider text-sky-300">Aerial Footage Mockup</span>
              <h4 className="font-heading font-bold text-xs mt-0.5">Ella Mountain Passes Drone Reel (4K)</h4>
            </div>
          </div>

        </div>
      </section>

      {/* FULL SCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 bg-slate-950/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
          >
            {/* Lightbox Header Bar */}
            <div className="flex items-center justify-between text-white border-b border-white/10 pb-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] text-sky-300 font-extrabold uppercase tracking-widest">
                  {filteredItems[lightboxIndex].category} • {filteredItems[lightboxIndex].location}
                </span>
                <h3 className="font-heading font-extrabold text-sm sm:text-base leading-none">
                  {filteredItems[lightboxIndex].title}
                </h3>
              </div>
              
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Interactive Visual Frame */}
            <div className="flex-grow flex items-center justify-between gap-4 max-w-6xl mx-auto w-full my-6">
              
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="p-3.5 rounded-full bg-white/5 hover:bg-white/15 text-white border border-white/10 shrink-0 transition-colors"
                aria-label="Previous image"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              {/* Actual Image View */}
              <div className="relative max-h-[65vh] w-full flex justify-center overflow-hidden">
                <motion.img
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  src={filteredItems[lightboxIndex].src}
                  alt={filteredItems[lightboxIndex].title}
                  className="max-w-full max-h-[65vh] object-contain rounded-2xl shadow-2xl border border-white/10"
                />
              </div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="p-3.5 rounded-full bg-white/5 hover:bg-white/15 text-white border border-white/10 shrink-0 transition-colors"
                aria-label="Next image"
              >
                <ArrowRight className="w-5 h-5" />
              </button>

            </div>

            {/* Lightbox Footer Bar */}
            <div className="text-center text-white/50 text-xs font-semibold pb-4">
              Image {lightboxIndex + 1} of {filteredItems.length}
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
