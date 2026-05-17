'use client';

import { useState } from 'react';
import { vehicles, Vehicle } from '@/data/vehicles';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Briefcase, Fuel, Settings, PhoneCall, Sparkles, MapPin, Calendar, Clock, CheckCircle } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const vehicleCategories = ['All', 'Cars', 'SUVs', 'Vans', 'Luxury', 'Safari', 'Mini Bus'];

export default function VehiclesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [passengers, setPassengers] = useState('2');
  const [selectedVehicle, setSelectedVehicle] = useState(vehicles[0].name);

  // Filter logic
  const filteredVehicles = selectedCategory === 'All'
    ? vehicles
    : vehicles.filter(v => v.type === selectedCategory);

  // Auto-generate customized WhatsApp message
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi CeylonPremium, I'd like to book the following premium ride:
    
🚗 Vehicle: ${selectedVehicle}
📍 Pickup Location: ${pickup || 'Not Specified'}
📍 Destination: ${dropoff || 'Not Specified'}
📅 Date: ${date || 'Not Specified'}
⏰ Time: ${time || 'Not Specified'}
👥 Passengers: ${passengers}

Please verify availability and provide a quotation.`;

    const encodedMsg = encodeURIComponent(message);
    window.open(`https://wa.me/94771234567?text=${encodedMsg}`, '_blank');
  };

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Intro Header */}
      <SectionHeading
        badge="Luxury Rental Fleet"
        title="Find Your Perfect Ride"
        subtitle="Select from executive sedans, rugged 4x4 SUVs, spacious family vans, safari jeeps, or group coaches. All kept in pristine condition."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* LEFT PANEL: Vehicles Catalog (Grid) - 8 cols */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2.5 pb-2 border-b border-slate-100">
            {vehicleCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4.5 py-2 rounded-full text-xs font-bold transition-all duration-300 border ${
                  selectedCategory === cat
                    ? 'bg-linear-to-r from-sky-400 to-ocean-blue text-white border-sky-400 shadow-md scale-102'
                    : 'bg-white text-slate-500 hover:text-sky-500 hover:border-sky-200/50 border-slate-200/60 shadow-2xs'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <motion.div 
            layout 
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredVehicles.map((vehicle) => (
                <motion.div
                  key={vehicle.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="group bg-white glass-card rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col h-full border border-slate-100/80 hover:border-sky-200/40"
                >
                  {/* Vehicle Graphic */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-50">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                    />
                    
                    {/* Badge */}
                    <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-[9px] uppercase tracking-widest font-extrabold px-3 py-1.5 rounded-full text-sky-500 shadow-2xs border border-sky-100">
                      {vehicle.type}
                    </span>

                    {/* Live indicator */}
                    {vehicle.available ? (
                      <span className="absolute top-4 right-4 flex items-center gap-1.5 bg-emerald-50/95 backdrop-blur-md text-[9px] font-extrabold px-2.5 py-1 rounded-full text-emerald-600 shadow-2xs border border-emerald-100">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Available Now
                      </span>
                    ) : (
                      <span className="absolute top-4 right-4 bg-slate-100/90 text-slate-500 text-[9px] font-extrabold px-2.5 py-1 rounded-full border border-slate-200/50">
                        Booked Out
                      </span>
                    )}
                  </div>

                  {/* Body details */}
                  <div className="p-5.5 flex flex-col flex-grow gap-4">
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-heading font-extrabold text-lg text-navy-text group-hover:text-ocean-blue transition-colors">
                        {vehicle.name}
                      </h3>
                      <p className="text-slate-400 text-xs font-semibold">{vehicle.fuel} • {vehicle.transmission}</p>
                    </div>

                    <p className="text-slate-500 text-xs font-medium leading-relaxed">
                      {vehicle.description}
                    </p>

                    {/* Features Chips */}
                    <div className="flex flex-wrap gap-1.5 py-1">
                      {vehicle.features.slice(0, 3).map((feat, i) => (
                        <span key={i} className="text-[9px] font-extrabold bg-sky-50/60 border border-sky-100 text-sky-600 px-2 py-0.5 rounded-md">
                          ✓ {feat}
                        </span>
                      ))}
                    </div>

                    {/* Tech Specs */}
                    <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-100 text-xs font-semibold text-slate-500">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-sky-400 shrink-0" />
                        <span>{vehicle.seats} Max Seats</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-sky-400 shrink-0" />
                        <span>{vehicle.luggage} Suitcases</span>
                      </div>
                    </div>

                    {/* Bottom Pricing & Trigger */}
                    <div className="mt-auto pt-3 flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Daily Rate</span>
                        <span className="font-heading font-extrabold text-navy-text text-xl">
                          ${vehicle.pricePerDay}
                          <span className="text-xs font-semibold text-slate-400">/day</span>
                        </span>
                      </div>
                      
                      <button
                        onClick={() => {
                          setSelectedVehicle(vehicle.name);
                          // Auto scroll to form on mobile
                          document.getElementById('booking-panel')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-400 border border-sky-100 hover:border-sky-400 text-sky-500 hover:text-white font-extrabold text-xs transition-all duration-300 shadow-2xs active:scale-95"
                      >
                        <span>Select</span>
                        <Sparkles className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>

        {/* RIGHT PANEL: Floating Booking Form Panel - 4 cols */}
        <div id="booking-panel" className="lg:col-span-4 sticky top-28">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white glass-card rounded-3xl p-6.5 border border-slate-100 shadow-xl"
          >
            <div className="flex items-center gap-2.5 mb-5.5">
              <span className="h-9 w-9 rounded-lg bg-sky-100 flex items-center justify-center text-sky-500 shrink-0 border border-sky-200/30">
                <Sparkles className="w-4.5 h-4.5 animate-spin-slow" />
              </span>
              <div>
                <h3 className="font-heading font-bold text-base text-navy-text leading-none">Instant Quote Panel</h3>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Fast WhatsApp Dispatch</span>
              </div>
            </div>

            <form onSubmit={handleBookingSubmit} className="flex flex-col gap-4">
              
              {/* Selected Vehicle Showcase */}
              <div className="bg-sky-50/50 border border-sky-100 rounded-2xl p-4 flex flex-col gap-1">
                <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Selected Vehicle</label>
                <select
                  value={selectedVehicle}
                  onChange={(e) => setSelectedVehicle(e.target.value)}
                  className="font-heading font-bold text-sm text-navy-text bg-transparent border-none focus:outline-hidden p-0 w-full cursor-pointer"
                >
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.name}>{v.name} (${v.pricePerDay}/day)</option>
                  ))}
                </select>
              </div>

              {/* Pickup location */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-sky-400" />
                  Pickup Point
                </label>
                <input
                  type="text"
                  placeholder="e.g., Colombo Airport or Hotel"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200/80 focus:border-sky-300 focus:outline-hidden text-xs font-semibold text-slate-800"
                  required
                />
              </div>

              {/* Dropoff location */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-sky-400" />
                  Destination
                </label>
                <input
                  type="text"
                  placeholder="e.g., Ella, Galle, or Tour Path"
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200/80 focus:border-sky-300 focus:outline-hidden text-xs font-semibold text-slate-800"
                  required
                />
              </div>

              {/* Date & Time Picker */}
              <div className="grid grid-cols-2 gap-3.5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-sky-400" />
                    Pickup Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl border border-slate-200/80 focus:border-sky-300 focus:outline-hidden text-xs font-semibold text-slate-800 cursor-pointer"
                    required
                  />
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-sky-400" />
                    Pickup Time
                  </label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl border border-slate-200/80 focus:border-sky-300 focus:outline-hidden text-xs font-semibold text-slate-800 cursor-pointer"
                    required
                  />
                </div>
              </div>

              {/* Passengers select */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Number of Passengers</label>
                <select
                  value={passengers}
                  onChange={(e) => setPassengers(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200/80 focus:border-sky-300 focus:outline-hidden text-xs font-semibold text-slate-800 cursor-pointer"
                >
                  <option value="1">1 Passenger</option>
                  <option value="2">2 Passengers</option>
                  <option value="4">3-4 Passengers</option>
                  <option value="7">5-7 Passengers</option>
                  <option value="10">8-10 Passengers</option>
                  <option value="15">10+ Group</option>
                </select>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-linear-to-r from-sky-400 to-ocean-blue hover:from-ocean-blue hover:to-sky-500 text-white font-extrabold py-4 px-6 rounded-xl transition-all shadow-lg hover:shadow-xl btn-glow-blue mt-2"
              >
                <PhoneCall className="w-4.5 h-4.5" />
                <span>Submit Quote on WhatsApp</span>
              </button>

            </form>

            {/* Quick Guarantees */}
            <div className="flex flex-col gap-2.5 mt-5.5 pt-4 border-t border-slate-100 text-[10px] font-semibold text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>No cancellation fees up to 48 hours</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Professional English-fluent drivers</span>
              </div>
            </div>

          </motion.div>
        </div>

      </div>

    </div>
  );
}
