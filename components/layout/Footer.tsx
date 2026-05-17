import Link from 'next/link';
import { Phone, Mail, MapPin, Compass, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-slate-200/60 bg-linear-to-b from-white to-sky-50/60 text-navy-text">
      {/* Decorative top wave/gradient */}
      <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-sky-300 via-sky-400 to-ocean-blue" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand Col */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 group w-max">
              <span className="h-10 w-10 flex items-center justify-center rounded-xl bg-linear-to-tr from-sky-400 to-ocean-blue text-white font-bold text-lg">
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
            <p className="text-sm text-slate-500 font-medium leading-relaxed">
              Premium cinematic travel experiences and luxury vehicle rentals designed to make your journey across Sri Lanka unforgettable.
            </p>
            <div className="flex items-center gap-3.5 mt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-sky-500 hover:border-sky-300 transition-colors shadow-xs"
              >
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051C.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-sky-500 hover:border-sky-300 transition-colors shadow-xs"
              >
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="font-heading font-bold text-base text-navy-text flex items-center gap-1.5">
              <Compass className="w-4.5 h-4.5 text-sky-400" />
              Quick Nav
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-sm text-slate-500 font-semibold">
              <li>
                <Link href="/" className="hover:text-sky-500 transition-colors flex items-center gap-1">
                  <ArrowRight className="w-3 h-3 text-sky-400" /> Home
                </Link>
              </li>
              <li>
                <Link href="/vehicles" className="hover:text-sky-500 transition-colors flex items-center gap-1">
                  <ArrowRight className="w-3 h-3 text-sky-400" /> Vehicles
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-sky-500 transition-colors flex items-center gap-1">
                  <ArrowRight className="w-3 h-3 text-sky-400" /> Packages
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-sky-500 transition-colors flex items-center gap-1">
                  <ArrowRight className="w-3 h-3 text-sky-400" /> Destinations
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-sky-500 transition-colors flex items-center gap-1">
                  <ArrowRight className="w-3 h-3 text-sky-400" /> About
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-sky-500 transition-colors flex items-center gap-1">
                  <ArrowRight className="w-3 h-3 text-sky-400" /> Gallery
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-sky-500 transition-colors flex items-center gap-1">
                  <ArrowRight className="w-3 h-3 text-sky-400" /> FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-sky-500 transition-colors flex items-center gap-1">
                  <ArrowRight className="w-3 h-3 text-sky-400" /> Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Featured Locations */}
          <div className="flex flex-col gap-4">
            <h3 className="font-heading font-bold text-base text-navy-text">Top Destinations</h3>
            <ul className="flex flex-col gap-2.5 text-sm text-slate-500 font-semibold">
              <li>
                <Link href="/destinations#ella" className="hover:text-sky-500 transition-colors">
                  Ella Misty Peaks
                </Link>
              </li>
              <li>
                <Link href="/destinations#sigiriya" className="hover:text-sky-500 transition-colors">
                  Sigiriya Lion Rock
                </Link>
              </li>
              <li>
                <Link href="/destinations#mirissa" className="hover:text-sky-500 transition-colors">
                  Mirissa Beach & Whale Watching
                </Link>
              </li>
              <li>
                <Link href="/destinations#galle" className="hover:text-sky-500 transition-colors">
                  Historic Galle Dutch Fort
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-4">
            <h3 className="font-heading font-bold text-base text-navy-text">Direct Contact</h3>
            <ul className="flex flex-col gap-3.5 text-sm text-slate-500 font-semibold">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <span>No 45, Galle Road, Colombo 03, Sri Lanka</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-sky-400 shrink-0" />
                <a href="tel:+94771234567" className="hover:text-sky-500 transition-colors">
                  +94 77 123 4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-sky-400 shrink-0" />
                <a href="mailto:info@ceylonpremium.com" className="hover:text-sky-500 transition-colors">
                  info@ceylonpremium.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        <hr className="my-10 border-slate-200/50" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-400">
          <p>© {new Date().getFullYear()} CeylonPremium Tours. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/faq" className="hover:text-slate-500 transition-colors">Terms of Service</Link>
            <Link href="/faq" className="hover:text-slate-500 transition-colors">Privacy Policy</Link>
            <Link href="/admin" className="hover:text-slate-600 transition-colors text-sky-400/80 font-bold">Admin Panel</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
