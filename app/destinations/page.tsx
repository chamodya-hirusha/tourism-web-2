'use client';

import { useState } from 'react';
import { destinations, Destination } from '@/data/destinations';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Compass, Thermometer, CalendarRange, CheckSquare, Sparkles } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

export default function DestinationsPage() {
  const [selectedDest, setSelectedDest] = useState<Destination>(destinations[0]);

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Intro */}
      <SectionHeading
        badge="Paradise Map"
        title="Interactive Destinations Guide"
        subtitle="Click on any region on our vector map mockup to discover local climates, peak travel seasons, things to do, and matching tour packages."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        
        {/* LEFT COLUMN: Map Mockup (Interactive Vector Visual) - 5 cols */}
        <div className="lg:col-span-5 bg-linear-to-b from-sky-50/70 to-indigo-50/40 rounded-3xl p-6 border border-sky-100/60 shadow-inner flex flex-col items-center justify-center min-h-[480px]">
          
          <div className="flex flex-col items-center gap-1.5 mb-6 text-center">
            <span className="text-[10px] font-bold text-sky-500 uppercase tracking-widest">Interactive Sri Lanka Grid</span>
            <p className="text-[11px] text-slate-400 font-semibold leading-relaxed">Select markers to details populate</p>
          </div>

          {/* Sri Lanka Vector Map Mockup container */}
          <div className="relative w-72 h-[380px] bg-sky-200/20 rounded-full border border-sky-200/40 flex items-center justify-center shadow-xs">
            
            {/* Outline Silhouette Representation */}
            <div className="absolute w-56 h-[340px] bg-white/70 backdrop-blur-md rounded-full shadow-2xl border border-white/80 scale-x-90" 
                 style={{ clipPath: 'polygon(50% 0%, 85% 15%, 100% 45%, 95% 75%, 65% 100%, 35% 100%, 5% 75%, 0% 45%, 15% 15%)' }}
            />

            {/* Render coordinates markers */}
            {destinations.map((dest) => {
              const isSelected = selectedDest.id === dest.id;
              
              return (
                <button
                  key={dest.id}
                  onClick={() => setSelectedDest(dest)}
                  className="absolute p-1 group z-20 focus:outline-hidden transition-all duration-300"
                  style={{
                    left: `${dest.coordinates.x}%`,
                    top: `${dest.coordinates.y}%`,
                  }}
                  title={dest.name}
                >
                  <div className="relative flex items-center justify-center">
                    {/* Ring ping */}
                    {isSelected && (
                      <span className="absolute animate-ping h-8 w-8 rounded-full bg-sky-400/40" />
                    )}
                    
                    {/* Glowing Marker */}
                    <div className={`h-5 w-5 rounded-full flex items-center justify-center shadow-lg transition-all border ${
                      isSelected
                        ? 'bg-ocean-blue border-white text-white scale-120'
                        : 'bg-white border-sky-300 text-sky-500 hover:scale-110 hover:bg-sky-50'
                    }`}>
                      <MapPin className="w-3.5 h-3.5" />
                    </div>

                    {/* Pop-up label */}
                    <span className={`absolute top-6.5 whitespace-nowrap bg-slate-900/90 text-white text-[9px] font-bold px-2 py-0.5 rounded-md shadow-md transition-opacity pointer-events-none ${
                      isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}>
                      {dest.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

        </div>

        {/* RIGHT COLUMN: Selected Destination Detailed View - 7 cols */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDest.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-white glass-card rounded-3xl p-6.5 sm:p-8 border border-slate-100 shadow-xl flex flex-col gap-6"
            >
              {/* Photo Wrapper */}
              <div className="relative h-64 w-full rounded-2xl overflow-hidden shadow-md">
                <img
                  src={selectedDest.image}
                  alt={selectedDest.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Highlight text overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 text-white">
                  <span className="text-[10px] text-sky-300 font-extrabold uppercase tracking-widest">Highlight Spot</span>
                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl mt-0.5">{selectedDest.highlight}</h3>
                </div>
              </div>

              {/* Title & Specs */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-navy-text flex items-center gap-2">
                    <Compass className="w-6 h-6 text-sky-400 animate-spin-slow" />
                    {selectedDest.name}
                  </h2>
                </div>
                
                <p className="text-slate-500 text-sm font-medium leading-relaxed">
                  {selectedDest.description}
                </p>
              </div>

              {/* Climate & Season details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 bg-sky-50/50 border border-sky-100/50 p-4 rounded-xl">
                  <CalendarRange className="w-5 h-5 text-sky-500 shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Best Time To Visit</span>
                    <span className="text-xs font-bold text-slate-700">{selectedDest.bestTimeToVisit}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-sky-50/50 border border-sky-100/50 p-4 rounded-xl">
                  <Thermometer className="w-5 h-5 text-sky-500 shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Average Temperature</span>
                    <span className="text-xs font-bold text-slate-700">{selectedDest.averageTemp}</span>
                  </div>
                </div>
              </div>

              {/* Activities list */}
              <div className="flex flex-col gap-3">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-extrabold flex items-center gap-1.5">
                  <CheckSquare className="w-4 h-4 text-sky-400" />
                  Key Activities
                </span>
                
                <div className="flex flex-wrap gap-2">
                  {selectedDest.activities.map((act, i) => (
                    <span key={i} className="text-xs font-semibold px-4.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 shadow-2xs hover:border-sky-300 hover:text-sky-500 transition-colors">
                      🚀 {act}
                    </span>
                  ))}
                </div>
              </div>

              {/* Nearby tours matching */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex flex-col gap-1 text-center sm:text-left">
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Matching Tour Path</span>
                  <span className="text-xs font-bold text-slate-700">
                    {selectedDest.nearbyTours?.[0] || 'Southern Golden Sands'}
                  </span>
                </div>
                
                <a
                  href={`https://wa.me/94771234567?text=Hi%20CeylonPremium,%20I'm%20planning%20to%20visit%20${selectedDest.name}%20and%20need%20a%20driver/vehicle.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-linear-to-r from-sky-400 to-ocean-blue hover:from-ocean-blue hover:to-sky-500 text-white font-extrabold text-xs px-6 py-3 rounded-xl transition-all shadow-md hover:shadow-lg btn-glow-blue w-full sm:w-auto text-center justify-center cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Book Ride to {selectedDest.name}</span>
                </a>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
