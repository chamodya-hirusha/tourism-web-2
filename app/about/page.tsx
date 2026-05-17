'use client';

import { motion } from 'framer-motion';
import { Compass, Users, Heart, Target, Sparkles, Trophy, ShieldCheck, CheckCircle } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const coreValues = [
  {
    icon: <Target className="w-5 h-5 text-sky-500" />,
    title: 'Bespoke Precision',
    desc: 'Every client is unique. We tailor each itinerary down to the hotel wing preference, vehicle suspension needs, and gourmet choices.',
  },
  {
    icon: <Heart className="w-5 h-5 text-sky-500" />,
    title: 'Hospitality Heart',
    desc: 'Sri Lankan warmth is legendary. We fuse that authentic care with Swiss levels of operational standard, timing, and luxury.',
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-sky-500" />,
    title: 'Safety First',
    desc: 'All vehicles have comprehensive commercial tourism insurance. Chauffeurs pass advanced defensive driving exams and medical audits.',
  },
];

const team = [
  {
    name: 'Dilhan Wickramasinghe',
    role: 'Founder & Travel Director',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    bio: 'Dilhan holds 15+ years in international luxury hotel chains and founded CeylonPremium to bridge the gap in high-end transport.',
  },
  {
    name: 'Anila Perera',
    role: 'Head of Destination Design',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    bio: 'Anila spent a decade mapping out hidden trails, boutique resort sites, and secret beach spots around the island.',
  },
  {
    name: 'Captain Suresh Silva',
    role: 'Lead Chauffeur & Trainer',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    bio: 'A certified military veteran chauffeur. Suresh leads driver onboarding, verifying navigation precision and customer service standards.',
  },
];

const milestones = [
  { year: '2016', title: 'The Genesis', desc: 'CeylonPremium started with just two luxury sedans in Colombo, serving premium executive hotels.' },
  { year: '2019', title: 'Safari Launch', desc: 'Acquired customized off-road open-canopy Land Rover Defenders to serve Yala and Udawalawe national parks.' },
  { year: '2022', title: 'AI Integration', desc: 'Introduced high-end digital concierge systems, matching WhatsApp bookings with real-time support.' },
  { year: '2025', title: 'Carbon Neutrality', desc: 'Fully offset 100% of our fleet emissions by planting mangrove saplings along the Southern shoreline.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col gap-24">
      
      {/* 1. BRAND STORY HERO SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Story Content */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-sky-100/60 text-ocean-blue tracking-wider uppercase border border-sky-200/40 w-max shadow-2xs">
            Our Story
          </span>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-navy-text tracking-tight leading-tight">
            Pioneering Luxury Travel <br />
            In The Teardrop Isle
          </h1>
          <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
            CeylonPremium was born out of a simple dream: to showcase Sri Lanka in its ultimate grandeur. We felt standard tourism options either lacked premium reliability or missed the genuine local soul of the country.
          </p>
          <p className="text-slate-500 text-xs sm:text-sm font-medium leading-relaxed">
            Today, we are the premium provider of luxury vehicle rentals and private chauffeur-guided tours. We operate a meticulously managed private fleet, working with high-end boutiques, five-star resorts, and global travelers who value safety, precision, and luxury.
          </p>

          <div className="flex items-center gap-6 mt-2 flex-wrap">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
              <span className="text-xs font-bold text-slate-700">100% Owned Fleet</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
              <span className="text-xs font-bold text-slate-700">ISO 9001 Certified Standards</span>
            </div>
          </div>
        </div>

        {/* Right Graphic Collage */}
        <div className="lg:col-span-5 relative h-96 sm:h-[480px] rounded-3xl overflow-hidden shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=800&q=80"
            alt="Sri Lanka Kandy Hills"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-sky-950/40 via-transparent to-transparent" />
          
          {/* Floating UI Card inside Image */}
          <div className="absolute bottom-6 inset-x-6 bg-white/90 backdrop-blur-md rounded-2xl p-4.5 border border-white/60 shadow-xl flex items-center gap-3.5">
            <span className="h-10 w-10 bg-sky-100 flex items-center justify-center rounded-xl text-sky-500 shrink-0">
              <Trophy className="w-5 h-5" />
            </span>
            <div>
              <h4 className="text-xs font-bold text-navy-text">Best Premium Operator</h4>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Sri Lanka Tourism Awards 2025</p>
            </div>
          </div>
        </div>

      </section>

      {/* 2. CORE VALUES GRID */}
      <section className="bg-linear-to-tr from-sky-50/50 via-white to-transparent rounded-3xl p-8 sm:p-12 border border-sky-100/60 shadow-xs">
        <SectionHeading
          badge="Mission & Vision"
          title="What Defines CeylonPremium"
          subtitle="Our principles shape how we inspect our cars, vet our drivers, and secure every single itinerary."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coreValues.map((val, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-6.5 border border-slate-100/80 shadow-2xs hover:shadow-lg transition-all duration-300"
            >
              <div className="h-10 w-10 bg-sky-50 rounded-xl flex items-center justify-center text-sky-500 mb-4.5 border border-sky-100">
                {val.icon}
              </div>
              <h3 className="font-heading font-bold text-base text-navy-text mb-2">{val.title}</h3>
              <p className="text-slate-500 text-xs font-semibold leading-relaxed">{val.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. TEAM SHOWCASE */}
      <section>
        <SectionHeading
          badge="Expert Family"
          title="Meet Our Tour Architects"
          subtitle="A harmonious blend of hospitality executives, logistics coordinators, and certified mountain guide drivers."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="group bg-white glass-card rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-500 flex flex-col h-full border border-slate-100 hover:border-sky-200/40"
            >
              <div className="relative h-64 w-full overflow-hidden bg-slate-50">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5.5 flex flex-col flex-grow gap-2.5">
                <div>
                  <h3 className="font-heading font-extrabold text-base text-navy-text leading-tight">{member.name}</h3>
                  <span className="text-[10px] text-sky-500 font-extrabold uppercase tracking-widest mt-0.5 block">{member.role}</span>
                </div>
                <p className="text-slate-500 text-xs font-semibold leading-relaxed mt-1">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. STORY TIMELINE */}
      <section className="max-w-4xl mx-auto w-full">
        <SectionHeading
          badge="Legacy Track"
          title="Our Historic Landmarks"
          subtitle="Mapping out the key milestones of CeylonPremium's growth."
        />

        <div className="relative border-l-2 border-sky-100 pl-6 sm:pl-10 ml-4 flex flex-col gap-10">
          {milestones.map((mil, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative flex flex-col gap-1.5 group"
            >
              {/* Timeline marker */}
              <span className="absolute -left-[41px] sm:-left-[57px] top-1 bg-white border-2 border-sky-400 h-6 w-6 rounded-full flex items-center justify-center shadow-xs text-[10px] font-bold text-sky-600 group-hover:scale-110 group-hover:border-ocean-blue transition-transform">
                {idx + 1}
              </span>

              <div className="flex items-center gap-3">
                <span className="font-heading font-extrabold text-sky-500 text-sm">{mil.year}</span>
                <span className="text-slate-300">|</span>
                <h3 className="font-heading font-extrabold text-sm sm:text-base text-navy-text group-hover:text-ocean-blue transition-colors">
                  {mil.title}
                </h3>
              </div>

              <p className="text-slate-500 text-xs font-semibold leading-relaxed max-w-xl">
                {mil.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
}
