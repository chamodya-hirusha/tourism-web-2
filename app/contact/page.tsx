'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, MessageSquareText, Compass, Sparkles, Star, ThumbsUp } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Tour Packages');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Auto WhatsApp text build
    const text = `Hi CeylonPremium Support, I'd like to submit an inquiry:
    
👤 Name: ${name}
✉️ Email: ${email}
📞 Phone: ${phone}
🧭 Interest: ${interest}
💬 Message: ${message}`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/94771234567?text=${encoded}`, '_blank');
    setSubmitted(true);

    // Reset fields
    setName('');
    setEmail('');
    setPhone('');
    setInterest('Tour Packages');
    setMessage('');
  };

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col gap-20">
      
      {/* Intro Heading */}
      <SectionHeading
        badge="Contact Concierge"
        title="We Are Always Available"
        subtitle="Need custom itineraries, corporate transfers, or luxury weddings rentals? Drop us a line below or secure instant answers on WhatsApp."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* LEFT COLUMN: Contact details, metrics, and Google Maps mockup - 5 cols */}
        <div className="lg:col-span-5 flex flex-col gap-8 justify-between">
          
          {/* Quick info list */}
          <div className="flex flex-col gap-6">
            <h3 className="font-heading font-extrabold text-xl text-navy-text flex items-center gap-2">
              <Compass className="w-5.5 h-5.5 text-sky-400 animate-spin-slow" />
              Office Headquarters
            </h3>
            
            <div className="flex flex-col gap-4.5 text-sm font-semibold text-slate-500">
              <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-2xs">
                <MapPin className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <span>No 45, Galle Road, Colombo 03, Sri Lanka</span>
              </div>

              <div className="flex items-center gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-2xs">
                <Phone className="w-5 h-5 text-sky-400 shrink-0" />
                <a href="tel:+94771234567" className="hover:text-sky-500 transition-colors">
                  +94 77 123 4567
                </a>
              </div>

              <div className="flex items-center gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-2xs">
                <Mail className="w-5 h-5 text-sky-400 shrink-0" />
                <a href="mailto:info@ceylonpremium.com" className="hover:text-sky-500 transition-colors">
                  info@ceylonpremium.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid mockup */}
          <div className="bg-sky-50/50 border border-sky-100 rounded-3xl p-6.5 flex flex-col gap-4.5">
            <h4 className="font-heading font-extrabold text-sm text-navy-text">Direct WhatsApp Live Support</h4>
            <p className="text-slate-500 text-xs font-semibold leading-relaxed">
              Skip email back-and-forth. Our local team is active 24/7 on WhatsApp, dispatching itinerary drafts and locking ride spots.
            </p>
            <a
              href="https://wa.me/94771234567?text=Hi%20CeylonPremium,%20I'm%20chatting%20from%20your%20contact%20page."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs py-3.5 px-6 rounded-xl transition-all shadow-md hover:shadow-lg btn-glow-blue cursor-pointer"
            >
              <MessageSquareText className="w-4.5 h-4.5" />
              <span>Launch Live WhatsApp Chat</span>
            </a>
          </div>

          {/* Google Maps Mockup Embed (Custom Iframe visual representation) */}
          <div className="relative h-56 rounded-3xl overflow-hidden border border-slate-200/80 shadow-md">
            {/* Real responsive Google Maps iframe pointing to Sri Lanka/Colombo */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126743.58585966336!2d79.78616375088219!3d6.927078601676648!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2593cf65a1e9d%3A0xe13db7caf74d1eb4!2sColombo!5e0!3m2!1sen!2slk!4v1700000000000!5m2!1sen!2slk"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale group-hover:grayscale-0 transition-all"
            />
            {/* Floating marker overlay */}
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-xs border border-slate-200 pointer-events-none flex items-center gap-1.5 text-[9px] font-extrabold text-slate-800">
              <MapPin className="w-3.5 h-3.5 text-sky-500 animate-bounce" />
              <span>Colombo 03 Office</span>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Glassmorphic Contact Form - 7 cols */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white glass-card rounded-3xl p-7 sm:p-9 border border-slate-100 shadow-xl flex flex-col gap-6"
          >
            <div className="flex items-center gap-3">
              <span className="h-9 w-9 bg-sky-100 flex items-center justify-center rounded-xl text-sky-500 border border-sky-200/30">
                <Sparkles className="w-4.5 h-4.5 animate-spin-slow" />
              </span>
              <div>
                <h3 className="font-heading font-bold text-base text-navy-text leading-none">Drop Us An Inquiry</h3>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5 block">Response guaranteed under 2 hours</span>
              </div>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6.5 text-center flex flex-col items-center gap-4.5"
              >
                <span className="h-12 w-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-xs">
                  <ThumbsUp className="w-5.5 h-5.5" />
                </span>
                <div>
                  <h4 className="font-heading font-extrabold text-lg text-slate-800">Inquiry Dispatched Successfully!</h4>
                  <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">
                    Thank you. We have also opened your WhatsApp console with the compiled parameters. Our destination architects will review it and reply instantly.
                  </p>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 bg-white border border-slate-200 hover:border-sky-300 rounded-xl text-xs font-bold text-slate-700 transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">Your Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Jane Smith"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200/80 focus:border-sky-300 focus:outline-hidden text-xs font-semibold text-slate-800 bg-slate-50/30"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">Email Address</label>
                    <input
                      type="email"
                      placeholder="e.g., jane@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200/80 focus:border-sky-300 focus:outline-hidden text-xs font-semibold text-slate-800 bg-slate-50/30"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">Phone Number (WhatsApp)</label>
                    <input
                      type="tel"
                      placeholder="e.g., +44 77123 4567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200/80 focus:border-sky-300 focus:outline-hidden text-xs font-semibold text-slate-800 bg-slate-50/30"
                      required
                    />
                  </div>
                </div>

                {/* Interest select */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">Areas of Interest</label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200/80 focus:border-sky-300 focus:outline-hidden text-xs font-semibold text-slate-850 cursor-pointer bg-slate-50/30"
                  >
                    <option value="Tour Packages">Luxury Tour Packages (Chauffeur guided)</option>
                    <option value="Vehicle Rental Only">Private Vehicle Rental (Self-drive or Chauffeur)</option>
                    <option value="Safari Bookings">Safari Jeeps & Campsites (Yala/Wilpattu)</option>
                    <option value="Corporate/Weddings">Corporate events or Luxury Weddings VIP transport</option>
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">Share Your Travel Intent</label>
                  <textarea
                    rows={4}
                    placeholder="Describe your tour details: arrival dates, party size, custom hotel tier, and vehicles choice..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200/80 focus:border-sky-300 focus:outline-hidden text-xs font-semibold text-slate-800 bg-slate-50/30 resize-none"
                    required
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-linear-to-r from-sky-400 to-ocean-blue hover:from-ocean-blue hover:to-sky-500 text-white font-extrabold py-4 px-6 rounded-xl transition-all shadow-lg hover:shadow-xl btn-glow-blue cursor-pointer"
                >
                  <Send className="w-4.5 h-4.5" />
                  <span>Send Inquiry to WhatsApp Support</span>
                </button>

              </form>
            )}

          </motion.div>
        </div>

      </div>

    </div>
  );
}
