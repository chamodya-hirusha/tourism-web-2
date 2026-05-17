'use client';

import { motion } from 'framer-motion';
import { MessageSquareText } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center justify-center">
      {/* Outer Pulse Circles */}
      <div className="absolute w-16 h-16 rounded-full bg-emerald-400/20 animate-ping" />
      <div className="absolute w-20 h-20 rounded-full bg-emerald-400/10 animate-pulse" />

      {/* Actual Button */}
      <motion.a
        href="https://wa.me/94771234567?text=Hi%20CeylonPremium,%20I'm%20interested%20in%20customizing%20a%20luxury%20tour%20package."
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, y: -4 }}
        whileTap={{ scale: 0.95 }}
        className="relative h-14 w-14 rounded-full bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center text-white shadow-2xl transition-colors duration-300"
        title="Chat on WhatsApp"
      >
        <MessageSquareText className="w-7 h-7" />
        
        {/* Unread dot notification */}
        <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-sky-400 border-2 border-white flex items-center justify-center">
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
        </span>
      </motion.a>
    </div>
  );
}
