'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Vehicles', path: '/vehicles' },
  { label: 'Packages', path: '/packages' },
  { label: 'Destinations', path: '/destinations' },
  { label: 'About Us', path: '/about' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile nav on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav py-3 shadow-sm'
          : 'bg-white/40 backdrop-blur-md border-b border-slate-200/20 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="h-10 w-10 flex items-center justify-center rounded-xl bg-linear-to-tr from-sky-400 to-ocean-blue text-white font-bold text-lg shadow-md group-hover:scale-105 transition-transform duration-300">
              SL
            </span>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-navy-text tracking-tight text-lg leading-none">
                CeylonPremium
              </span>
              <span className="text-[10px] text-sky-500 font-semibold tracking-widest uppercase">
                Luxury Travel
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`relative px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${
                    isActive
                      ? 'text-ocean-blue font-bold'
                      : 'text-slate-600 hover:text-ocean-blue hover:bg-sky-50/50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-sky-100/50 rounded-full -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Call to Action Button */}
          <div className="hidden lg:flex items-center">
            <a
              href="https://wa.me/94771234567?text=Hi%20CeylonPremium,%20I%20would%20like%20to%20book%20a%20tour/vehicle."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-linear-to-r from-sky-400 to-ocean-blue hover:from-ocean-blue hover:to-sky-500 text-white font-bold text-sm px-5 py-2.5 rounded-full transition-all duration-300 btn-glow-blue shadow-lg active:scale-95"
            >
              <PhoneCall className="w-4 h-4 animate-bounce" />
              <span>Book on WhatsApp</span>
            </a>
          </div>

          {/* Hamburger / Menu toggle for mobile */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl bg-slate-100/80 hover:bg-slate-200/80 transition-colors text-slate-800"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 top-[72px] bg-slate-900/40 z-40 lg:hidden"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', bounce: 0.1, duration: 0.4 }}
              className="fixed right-0 top-[72px] bottom-0 w-4/5 max-w-sm bg-white/95 backdrop-blur-xl border-l border-slate-200/50 p-6 shadow-2xl z-50 flex flex-col gap-6 lg:hidden"
            >
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-sky-500 tracking-widest uppercase">Navigation</span>
                <hr className="border-slate-100" />
              </div>
              
              <nav className="flex flex-col gap-1.5 overflow-y-auto max-h-[60vh] pr-2">
                {navItems.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      href={item.path}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-bold transition-all ${
                        isActive
                          ? 'bg-sky-50 text-ocean-blue'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-ocean-blue'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-2 w-2 rounded-full bg-sky-400" />}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-auto pt-6 border-t border-slate-100">
                <a
                  href="https://wa.me/94771234567?text=Hi%20CeylonPremium,%20I%20would%20like%20to%20book%20a%20tour/vehicle."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-linear-to-r from-sky-400 to-ocean-blue text-white font-bold py-3.5 px-6 rounded-xl btn-glow-blue shadow-lg text-center"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Book via WhatsApp</span>
                </a>
                <p className="text-[10px] text-center text-slate-400 mt-3 font-medium">
                  Available 24/7 for booking inquiries & support
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
