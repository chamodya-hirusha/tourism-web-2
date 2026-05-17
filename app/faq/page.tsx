'use client';

import { useState } from 'react';
import { faqs, FAQItem } from '@/data/faqs';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, Compass, Search, PhoneCall } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const categories = ['All', 'Booking', 'Refund', 'Vehicles', 'Payment', 'Custom'];

export default function FAQPage() {
  const [activeCat, setActiveCat] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Filter & Search Logic
  const filteredFaqs = faqs.filter((faq) => {
    const matchesCat = activeCat === 'All' || faq.category === activeCat;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto flex flex-col gap-12">
      
      {/* Intro Header */}
      <SectionHeading
        badge="Inquiry Hub"
        title="Frequently Asked Questions"
        subtitle="Unveil detailed answers on airport chauffeur pickups, damage liabilities, deposit refunds, and custom tours."
      />

      {/* Search Input Box */}
      <div className="relative w-full">
        <input
          type="text"
          placeholder="Search FAQs: e.g. self-drive, deposits, refund..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-5 py-4 pl-12 rounded-2xl border border-slate-200/80 focus:border-sky-300 focus:outline-hidden text-sm font-semibold text-slate-800 bg-white shadow-xs"
        />
        <Search className="w-5 h-5 text-slate-400 absolute left-4.5 top-1/2 -translate-y-1/2" />
      </div>

      {/* Categories Tabs Filter Bar */}
      <div className="flex flex-wrap gap-2.5 pb-2 border-b border-slate-100">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`px-4.5 py-2 rounded-full text-xs font-bold transition-all duration-300 border ${
              activeCat === cat
                ? 'bg-linear-to-r from-sky-400 to-ocean-blue text-white border-sky-400 shadow-md scale-102'
                : 'bg-white text-slate-500 hover:text-sky-500 hover:border-sky-200/50 border-slate-200/60 shadow-2xs'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordion List Panel */}
      <div className="flex flex-col gap-4">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq) => {
            const isExpanded = expandedId === faq.id;
            
            return (
              <div
                key={faq.id}
                className="bg-white glass-card rounded-2xl border border-slate-100 hover:border-sky-200/30 overflow-hidden shadow-2xs transition-all duration-300"
              >
                {/* Accordion Trigger Header Button */}
                <button
                  onClick={() => toggleExpand(faq.id)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 font-heading font-bold text-sm sm:text-base text-navy-text hover:text-ocean-blue transition-colors focus:outline-hidden"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-8.5 w-8.5 rounded-lg bg-sky-50 flex items-center justify-center text-sky-500 shrink-0 border border-sky-100/50 group-hover:scale-105 transition-transform">
                      <HelpCircle className="w-4.5 h-4.5" />
                    </span>
                    <span>{faq.question}</span>
                  </div>
                  
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isExpanded ? 'rotate-180 text-ocean-blue' : ''
                    }`}
                  />
                </button>

                {/* Animated expandable content container */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-5 pt-1 text-slate-500 text-xs sm:text-sm font-semibold leading-relaxed border-t border-slate-100/50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        ) : (
          <div className="bg-sky-50/50 border border-sky-100/60 rounded-2xl p-8 text-center text-slate-400 font-semibold text-sm">
            No matching FAQs found. Try searching different keywords!
          </div>
        )}
      </div>

      {/* Custom Questions CTA */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 bg-linear-to-tr from-sky-50 to-indigo-50/40 rounded-3xl p-6.5 border border-sky-100/60 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6"
      >
        <div className="flex flex-col gap-1 text-center sm:text-left">
          <h4 className="font-heading font-extrabold text-navy-text text-sm sm:text-base">Still have questions?</h4>
          <p className="text-slate-400 text-xs font-semibold">Drop a line to our live support team directly.</p>
        </div>
        
        <a
          href="https://wa.me/94771234567?text=Hi%20CeylonPremium,%20I'm%20having%20some%20queries%20about%20your%20vehicles/tours."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-linear-to-r from-sky-400 to-ocean-blue hover:from-ocean-blue hover:to-sky-500 text-white font-extrabold text-xs px-6 py-3 rounded-xl transition-all shadow-md hover:shadow-lg btn-glow-blue w-full sm:w-auto text-center justify-center cursor-pointer"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Ask on WhatsApp</span>
        </a>
      </motion.div>

    </div>
  );
}
