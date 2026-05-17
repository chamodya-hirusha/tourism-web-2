'use client';

import { motion } from 'framer-motion';
import { Eye, Camera } from 'lucide-react';
import Link from 'next/link';
import SectionHeading from '../ui/SectionHeading';

const previewImages = [
  {
    src: 'https://images.unsplash.com/photo-1545161296-d9c2c241f2ad?auto=format&fit=crop&w=800&q=80',
    title: 'Ella Tea Estates',
    size: 'md:col-span-8',
  },
  {
    src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    title: 'Southern Palm Beaches',
    size: 'md:col-span-4',
  },
  {
    src: 'https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=800&q=80',
    title: 'Yala Elephant Herds',
    size: 'md:col-span-12',
  },
];

export default function GalleryPreview() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Dynamic Header */}
      <SectionHeading
        badge="Moments Capture"
        title="Visualizing Paradise"
        subtitle="Sneak peek into breathtaking vistas, dramatic safaris, and luxury vehicle stops across the teardrop island."
      />

      {/* Masonry Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {previewImages.map((img, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className={`group relative h-72 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 ${img.size}`}
          >
            {/* Background Graphic */}
            <img
              src={img.src}
              alt={img.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
            
            {/* Text Overlay */}
            <div className="absolute bottom-4 left-6 flex items-center gap-2 text-white">
              <Camera className="w-4 h-4 text-sky-400" />
              <span className="font-heading font-extrabold text-sm tracking-wide">{img.title}</span>
            </div>

            {/* Micro Hover Glass Button */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10 backdrop-blur-3xs">
              <Link
                href="/gallery"
                className="bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full text-xs font-bold text-navy-text flex items-center gap-1.5 shadow-lg border border-slate-200"
              >
                <Eye className="w-4.5 h-4.5 text-sky-500" />
                <span>Open Lightbox</span>
              </Link>
            </div>

          </motion.div>
        ))}
      </div>

      {/* Footer Nav Link */}
      <div className="mt-12 text-center">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 text-sm font-bold text-ocean-blue hover:text-sky-500 transition-colors group"
        >
          <span>Explore Drone & High-Res Gallery</span>
          <Eye className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

    </section>
  );
}
