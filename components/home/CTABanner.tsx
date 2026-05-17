'use client';

import { motion } from 'framer-motion';
import { PhoneCall, Sparkles, MessageSquareText } from 'lucide-react';
import Link from 'next/link';

export default function CTABanner() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative bg-linear-to-tr from-sky-100 via-sky-50 to-indigo-100/60 rounded-3xl p-8 sm:p-14 border border-sky-200/50 shadow-xl overflow-hidden flex flex-col items-center text-center gap-6"
      >
        {/* Floating Background Effects */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-sky-300/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-indigo-200/20 rounded-full blur-3xl" />

        <span className="px-3.5 py-1 rounded-full text-[10px] font-extrabold bg-white text-ocean-blue tracking-wider uppercase border border-sky-100 shadow-2xs">
          Instant Concierge
        </span>

        <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-navy-text max-w-3xl leading-tight">
          Ready to Craft Your Perfect Sri Lankan Journey?
        </h2>

        <p className="text-sm sm:text-base text-slate-500 font-semibold max-w-2xl leading-relaxed">
          Skip complex booking forms. Chat directly with our local destination specialists to customize routes, select premium vehicles, and secure your travel slot in under 5 minutes.
        </p>

        {/* Action Panel */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-2.5">
          <a
            href="https://wa.me/94771234567?text=Hi%20CeylonPremium,%20I'm%20planning%20a%20trip%20to%20Sri%20Lanka%20and%20would%20like%20to%20discuss%20an%20itinerary."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4.5 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold rounded-full shadow-lg hover:shadow-xl btn-glow-blue transition-all active:scale-95"
          >
            <MessageSquareText className="w-5 h-5 animate-pulse" />
            <span>Chat via WhatsApp</span>
          </a>

          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4.5 bg-white text-navy-text border border-slate-200 hover:border-sky-300 font-extrabold rounded-full shadow-xs hover:shadow-md transition-all active:scale-95"
          >
            <span>Custom Enquiry Form</span>
            <Sparkles className="w-4 h-4 text-sky-400" />
          </Link>
        </div>

        <div className="flex items-center gap-6 text-[10px] sm:text-xs font-bold text-slate-400 mt-4 tracking-wide">
          <span>✔️ Guaranteed Response &lt; 15 Mins</span>
          <span>•</span>
          <span>✔️ Free Itinerary Drafts</span>
        </div>

      </motion.div>
    </section>
  );
}
