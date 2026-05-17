'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, HeartHandshake, Sparkles, Award, Star, ThumbsUp } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const features = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-sky-500" />,
    title: 'Certified VIP Drivers',
    desc: 'All chauffeurs hold advanced tourism certifications, possess impeccable driving records, and speak fluent English.',
  },
  {
    icon: <HeartHandshake className="w-6 h-6 text-sky-500" />,
    title: 'Bespoke Curated Travel',
    desc: 'We tailor every tour around your interest — beach, active safari, tea hills, cultural landmarks, or luxury honeymoon privacy.',
  },
  {
    icon: <Sparkles className="w-6 h-6 text-sky-500" />,
    title: 'Elite Luxury Fleet',
    desc: 'Uncompromising standard of vehicle quality. Daily premium maintenance, dual AC, complimentary mineral water, and onboard WiFi.',
  },
  {
    icon: <Award className="w-6 h-6 text-sky-500" />,
    title: '24/7 Roadside Concierge',
    desc: 'Peace of mind with around-the-clock support. In rare breakdowns, we immediately dispatch equivalent premium replacement cars.',
  },
];

const stats = [
  { value: '12K+', label: 'Happy Travelers', icon: <ThumbsUp className="w-4 h-4 text-sky-500" /> },
  { value: '150+', label: 'Curated Tours', icon: <Sparkles className="w-4 h-4 text-sky-500" /> },
  { value: '45+', label: 'Luxury Vehicles', icon: <Award className="w-4 h-4 text-sky-500" /> },
  { value: '4.95', label: 'Star Rating', icon: <Star className="w-4 h-4 text-amber-500 fill-current" /> },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Dynamic Header */}
      <SectionHeading
        badge="Uncompromising Service"
        title="Why Travel With Us?"
        subtitle="We blend professional vehicle standards with warm Sri Lankan hospitality to deliver seamless private travel experiences."
      />

      {/* Split Layout: Left Features, Right Stats Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Features Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-5.5 rounded-2xl border border-slate-100 hover:border-sky-100 shadow-2xs hover:shadow-xl transition-all duration-300 bg-white/60"
            >
              <div className="h-11 w-11 rounded-xl bg-sky-50 flex items-center justify-center mb-4 border border-sky-100">
                {feature.icon}
              </div>
              <h3 className="font-heading font-bold text-base text-navy-text mb-2">
                {feature.title}
              </h3>
              <p className="text-slate-500 text-xs font-semibold leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Right Side: Showcase Stats Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 relative bg-linear-to-tr from-sky-400 to-ocean-blue text-white rounded-3xl p-8 sm:p-10 shadow-2xl overflow-hidden flex flex-col gap-6"
        >
          {/* Decorative radial glows */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-sky-300/20 rounded-full blur-2xl" />

          <h3 className="font-heading font-extrabold text-2xl sm:text-3xl leading-tight">
            Redefining Travel In Paradise
          </h3>
          
          <p className="text-white/80 text-xs sm:text-sm font-medium leading-relaxed mb-4">
            We are more than just a car rental or holiday agent. We are a family of passionate tour designers, guides, and safe drivers dedicated to showcasing the authentic magic of Sri Lanka.
          </p>

          <hr className="border-white/15" />

          {/* Stats Display grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md px-2.5 py-1 rounded-full w-max">
                  {stat.icon}
                  <span className="text-[10px] font-bold text-white uppercase tracking-wider">{stat.label}</span>
                </div>
                <span className="font-heading font-extrabold text-2xl sm:text-3xl tracking-tight mt-1">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>

        </motion.div>

      </div>

    </section>
  );
}
