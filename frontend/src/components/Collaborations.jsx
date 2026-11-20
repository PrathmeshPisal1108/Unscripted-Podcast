import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Sparkles, ArrowUpRight } from 'lucide-react';

/* ── Brand data using the official high-resolution logos in public/assets/brands/ ── */
const brands = [
  {
    name: 'Nach Gujarat',
    category: 'Cultural & Event Platform',
    logo: '/assets/brands/nach-gujarat.jpeg',
    tagline: "Gujarat's Premier Cultural & Dance Showcase",
    imgClass: 'max-h-20 sm:max-h-24 md:max-h-28 w-auto max-w-[85%]',
  },
  {
    name: 'GentlemMen',
    category: "Men's Grooming & Lifestyle",
    logo: '/assets/brands/gentlemmen.jpeg',
    tagline: 'Premium Modern Grooming & Salon Brand',
    imgClass: 'max-h-10 sm:max-h-12 md:max-h-16 w-auto max-w-[90%]',
  },
  {
    name: 'Black Bagiraa',
    category: 'The King of Energy',
    logo: '/assets/brands/black-bagiraa.jpeg',
    tagline: 'High-Octane Energy Drink Placement',
    imgClass: 'max-h-24 sm:max-h-28 md:max-h-32 w-auto max-w-[85%]',
  },
  {
    name: 'PCR TVS',
    category: 'Automotive Dealership',
    logo: '/assets/brands/pcr-tvs.jpeg',
    tagline: 'Leading Authorized TVS Mobility Partner',
    imgClass: 'max-h-10 sm:max-h-12 md:max-h-16 w-auto max-w-[90%]',
  },
  {
    name: 'The Aura',
    category: 'Hair & Beauty Studio',
    logo: '/assets/brands/the-aura.jpeg',
    tagline: 'Luxury Hair, Skin & Aesthetics Studio',
    imgClass: 'max-h-24 sm:max-h-28 md:max-h-32 w-auto max-w-[85%]',
  }
];

const Collaborations = () => {
  /* 2-1-2 Staggered Layout matching the official brand reference */
  const topRow    = [brands[0], brands[1]]; // Nach Gujarat, GentlemMen
  const centerRow = [brands[2]];            // Black Bagiraa
  const bottomRow = [brands[3], brands[4]]; // PCR TVS, The Aura

  const renderCard = (b, idx, delay) => (
    <motion.div
      key={b.name}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group w-full h-full"
    >
      <div className="h-full rounded-2xl sm:rounded-3xl bg-white border border-black/10 shadow-offrecord card-3d overflow-hidden flex flex-col justify-between">
        
        {/* Logo Display Container — centered with pure white surface */}
        <div className="w-full h-32 sm:h-40 md:h-48 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-white overflow-hidden">
          <img
            src={b.logo}
            alt={`${b.name} Official Logo`}
            className={`${b.imgClass} object-contain select-none transition-transform duration-300 group-hover:scale-105 pointer-events-none`}
            loading="lazy"
            draggable={false}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = b.logo.replace('.jpeg', '.svg');
            }}
          />
        </div>

        {/* Brand Meta & Verified Partner Tag */}
        <div className="px-3 sm:px-4 pb-3 sm:pb-4 pt-2.5 sm:pt-3 text-center border-t border-black/5 bg-white">
          <h3 className="font-sans font-bold text-xs sm:text-sm md:text-base text-[#0C1126] group-hover:text-purple-700 transition-colors leading-snug">
            {b.name}
          </h3>
          <p className="text-[10px] sm:text-[11px] font-semibold text-purple-700 mt-0.5">
            {b.category}
          </p>

          <div className="mt-2 sm:mt-2.5 pt-2 border-t border-black/5 flex items-center justify-center gap-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-emerald-600">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Official Partner</span>
          </div>
        </div>

      </div>
    </motion.div>
  );

  return (
    <section id="collaborations" className="py-20 sm:py-24 relative overflow-hidden bg-[#F5F7EC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ── Section Header ── */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#0C1126] bg-white border border-black/10 shadow-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-700" /> Brand Collaboration
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0C1126] leading-tight mb-4">
            Trusted by{' '}
            <span className="italic-accent text-purple-700 font-serif italic font-normal">
              brands
            </span>
            . Powered by stories.
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#4E5161]">
            Consumer brands, regional powerhouses, and lifestyle innovators choose Unscripted by Lalit to engage targeted, passionate audiences.
          </p>
        </div>

        {/* ── 2-1-2 Staggered Brand Layout (Responsive on Mobile, Tablet, and Desktop) ── */}
        <div className="max-w-xl mx-auto perspective-1000">
          {/* Row 1: 2 Cards (Nach Gujarat, GentlemMen) */}
          <div className="grid grid-cols-2 gap-3 sm:gap-6 mb-3 sm:mb-6">
            {topRow.map((b, i) => renderCard(b, i, i * 0.1))}
          </div>

          {/* Row 2: 1 Centered Card (Black Bagiraa) */}
          <div className="flex justify-center mb-3 sm:mb-6">
            <div className="w-full max-w-[calc(50%-0.375rem)] sm:max-w-[calc(50%-0.75rem)]">
              {centerRow.map((b, i) => renderCard(b, i, 0.2))}
            </div>
          </div>

          {/* Row 3: 2 Cards (PCR TVS, The Aura) */}
          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            {bottomRow.map((b, i) => renderCard(b, i, 0.3 + i * 0.1))}
          </div>
        </div>

        {/* ── Impressions & Reach Banner Strip ── */}
        <div className="mt-12 sm:mt-14 text-center flex flex-col items-center gap-4">
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#4E5161] px-4 py-2 rounded-full bg-white border border-black/10 shadow-sm">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
            <span>Over 9,000,000+ monthly impressions generated for our collaborative partners.</span>
          </p>

          <Link
            to="/sponsors"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime border border-black/10"
          >
            <span>Explore Sponsorship Packages</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Collaborations;
