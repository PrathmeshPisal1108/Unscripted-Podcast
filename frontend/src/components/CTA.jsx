import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Radio, ArrowUpRight, Sparkles, Headphones, Award, Star } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-20 sm:py-24 relative overflow-hidden bg-[#F5F7EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Off Record Editorial CTA Banner Card with 3D Depth */}
        <div className="relative rounded-3xl p-6 sm:p-12 lg:p-16 border border-black/10 bg-gradient-to-br from-[#EAEED7] via-[#F3F6E7] to-[#DFE5C9] text-[#0C1126] text-center shadow-offrecord-card card-3d overflow-hidden">
          
          {/* Subtle Ambient Decorative Circles */}
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-purple-200/40 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#D3DE5C]/40 blur-3xl pointer-events-none" />

          {/* Decorative Corner Watermark */}
          <div className="absolute top-6 right-8 hidden md:flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#4E5161]/60">
            <Headphones className="w-3.5 h-3.5 text-purple-700" />
            <span>Unscripted Audio & Video</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-3xl mx-auto"
          >
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#0C1126] bg-white border border-black/10 shadow-sm mb-5 sm:mb-6">
              <Sparkles className="w-3.5 h-3.5 text-purple-700" />
              <span>Start Exploring Today</span>
            </div>

            {/* Hindi Brand Line */}
            <p className="font-hindi text-base sm:text-lg font-bold text-purple-900/80 mb-3 tracking-wide">
              "जहाँ कलाकार अपनी असली कहानी बताते हैं।"
            </p>

            {/* Main Headline */}
            <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#0C1126] leading-[1.1] mb-5 sm:mb-6">
              Your next{' '}
              <span className="italic-accent text-purple-700 font-serif italic font-normal">
                favorite
              </span>{' '}
              conversation awaits.
            </h2>

            {/* Supporting Description */}
            <p className="text-sm sm:text-base md:text-lg text-[#4E5161] leading-relaxed mb-8 max-w-2xl mx-auto">
              Join over <strong className="text-[#0C1126] font-bold">26,000+</strong> Instagram followers and{' '}
              <strong className="text-[#0C1126] font-bold">9,000,000+</strong> monthly viewers tuning in for unfiltered conversations that actually inspire.
            </p>

            {/* Action Buttons with Multi-Page Routing */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mb-8">
              <Link
                to="/episodes"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#0C1126] hover:bg-black btn-3d"
              >
                <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                <span>Start Listening Now</span>
              </Link>

              <Link
                to="/sponsors"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-[#0C1126] bg-white hover:bg-[#F5F7EC] border border-black/15 shadow-sm btn-3d"
              >
                <Radio className="w-3.5 h-3.5 text-purple-700 animate-pulse" />
                <span>Book Sponsorship Slot</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#0C1126]" />
              </Link>
            </div>

            {/* Trust & Channel Footnote */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 pt-6 border-t border-black/10 text-xs font-medium text-[#4E5161]">
              <span className="inline-flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <strong className="text-[#0C1126]">4.9/5</strong> Listener Rating
              </span>
              <span className="w-1 h-1 rounded-full bg-black/20 hidden sm:inline-block" />
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-purple-700" />
                Leading Gujarati Podcast Platform
              </span>
              <span className="w-1 h-1 rounded-full bg-black/20 hidden sm:inline-block" />
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Free on YouTube & Spotify
              </span>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default CTA;
