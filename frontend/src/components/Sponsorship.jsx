import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, ArrowRight, ShieldCheck, ArrowUpRight } from 'lucide-react';

const packages = [
  {
    id: 'single-ad',
    name: 'Single Ad Placement',
    packageFormValue: 'Single Ad Placement (₹15,000)',
    price: '₹15,000',
    popular: false,
    badge: 'Starter Placement',
    duration: '15–25 seconds',
    highlight: 'Single high-impact podcast mid-roll or pre-roll placement read by Lalit.',
    features: [
      '15–25 seconds host-read dynamic ad placement',
      'Integration in full YouTube episode',
      'Clickable link in YouTube video description',
      'Pinned comment sponsor shoutout',
      'Brand logo watermark display during slot'
    ],
    ctaText: 'Book This Package'
  },
  {
    id: 'creator-referral',
    name: 'Creator Referral Special Offer',
    packageFormValue: 'Creator Referral Special Offer (₹30,000)',
    price: '₹30,000',
    popular: true,
    badge: '★ Special Creator Referral ★',
    duration: 'Multi-Episode Campaign',
    highlight: 'Special tiered payment terms for verified creator referrals.',
    paymentTerms: {
      advance: '₹20,000',
      final: '₹10,000',
      note: '₹20,000 Advance on confirmation + ₹10,000 upon episode live delivery'
    },
    features: [
      'Special discounted rate for referral partners',
      'Dual episode placement & creator spotlight',
      'High-conversion reel / short video integration',
      'Co-branded Instagram reel collaboration tag',
      'Advance Payment: ₹20,000 | Final Payment: ₹10,000'
    ],
    ctaText: 'Claim Special Offer'
  },
  {
    id: '5-ads-package',
    name: '5 Ads Package',
    packageFormValue: '5 Ads Package (₹75,000)',
    price: '₹75,000',
    popular: false,
    badge: 'Brand Authority',
    duration: 'Across 5 Full Episodes',
    highlight: 'Comprehensive sustained presence across 5 major celebrity episodes.',
    features: [
      'Five (5) dedicated podcast advertising placements',
      'Guaranteed rotation across 5 upcoming celebrity episodes',
      'Instagram stories & YouTube community tab mentions',
      'Exclusive category sponsorship lock per episode',
      'Quarterly brand sentiment & conversion tracking summary'
    ],
    ctaText: 'Secure 5-Ad Campaign'
  }
];

const Sponsorship = ({ onSelectPackage }) => {
  const handlePackageClick = (pkg) => {
    if (onSelectPackage) {
      onSelectPackage(pkg.packageFormValue);
    }
    const formElement = document.getElementById('inquiry');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="sponsors" className="py-20 sm:py-24 relative overflow-hidden bg-[#F5F7EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#0C1126] bg-white border border-black/10 shadow-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-700" /> Sponsorship & Pricing
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0C1126] leading-tight mb-4">
            Put your brand{' '}
            <span className="italic-accent text-purple-700 font-serif italic font-normal">
              in the conversation
            </span>
            .
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#4E5161]">
            Connect your brand with an engaged audience through authentic conversations and impactful podcast placements.
          </p>
        </div>

        {/* Pricing Cards Grid — Responsive across Mobile, Tablet, and Desktop with 3D Depth */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch perspective-1000">
          {packages.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className={`relative flex ${idx === 2 ? 'md:col-span-2 lg:col-span-1 max-w-md md:max-w-none mx-auto w-full' : ''}`}
            >
              <div
                className={`w-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden card-3d ${
                  pkg.popular
                    ? 'bg-white border-2 border-black shadow-offrecord-card ring-4 ring-offrecord-lime/20'
                    : 'bg-white border border-black/10 shadow-offrecord'
                }`}
              >
                {/* Popular Ribbon */}
                {pkg.popular && (
                  <div className="absolute top-0 right-0 left-0 py-1.5 bg-offrecord-lime text-center border-b border-black/10 shadow-sm">
                    <span className="text-[10px] sm:text-[11px] font-black tracking-widest uppercase text-black flex items-center justify-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 fill-black" /> {pkg.badge}
                    </span>
                  </div>
                )}

                <div>
                  <div className={`flex items-center justify-between mb-4 ${pkg.popular ? 'mt-4 sm:mt-5' : ''}`}>
                    <span
                      className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                        pkg.popular
                          ? 'bg-offrecord-lime text-black border border-black/10'
                          : 'bg-[#EAEED7] text-[#0C1126]'
                      }`}
                    >
                      {pkg.name}
                    </span>
                    <span className="text-xs text-[#4E5161] font-medium">
                      {pkg.duration}
                    </span>
                  </div>

                  {/* Price Block */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#0C1126]">
                        {pkg.price}
                      </span>
                      <span className="text-xs sm:text-sm text-[#4E5161] font-medium">
                        / all-inclusive
                      </span>
                    </div>

                    {/* Creator Referral Terms Card */}
                    {pkg.paymentTerms && (
                      <div className="mt-3 p-3 sm:p-3.5 rounded-2xl bg-[#EAEED7] border border-black/10 text-xs shadow-inner">
                        <div className="font-bold text-[#0C1126] mb-1.5 flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-purple-700 shrink-0" />
                          <span>Structured Payment Terms:</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-center mt-2">
                          <div className="p-2 rounded-xl bg-white border border-black/10 shadow-sm">
                            <span className="block text-[10px] text-[#4E5161]">Advance</span>
                            <span className="font-bold text-emerald-700 text-sm">{pkg.paymentTerms.advance}</span>
                          </div>
                          <div className="p-2 rounded-xl bg-white border border-black/10 shadow-sm">
                            <span className="block text-[10px] text-[#4E5161]">Final</span>
                            <span className="font-bold text-purple-700 text-sm">{pkg.paymentTerms.final}</span>
                          </div>
                        </div>
                        <p className="text-[10px] sm:text-[11px] text-[#4E5161] mt-2 text-center font-medium">
                          Advance on confirmation + balance on delivery.
                        </p>
                      </div>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-[#4E5161] mb-6 font-medium leading-relaxed">
                    {pkg.highlight}
                  </p>

                  {/* Feature Checklist */}
                  <div className="space-y-3 mb-8">
                    {pkg.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-emerald-700" />
                        </div>
                        <span className="text-xs text-[#3B4056] leading-relaxed">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3D Action Button */}
                <button
                  onClick={() => handlePackageClick(pkg)}
                  className={`w-full py-3.5 px-6 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                    pkg.popular
                      ? 'bg-offrecord-lime text-black hover:bg-offrecord-limeHover btn-3d-lime border border-black/10'
                      : 'bg-[#0C1126] text-white hover:bg-black btn-3d'
                  }`}
                >
                  <span>{pkg.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sponsor Bottom Trust Note & Full Page Button */}
        <div className="mt-14 text-center flex flex-col items-center gap-4">
          <p className="text-xs sm:text-sm text-[#4E5161] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-black/10 shadow-sm">
            <Zap className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />
            <span>Custom multi-episode integrations available upon request. Fast 24-hour turnaround on inquiries.</span>
          </p>

          <Link
            to="/sponsors"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime border border-black/10"
          >
            <span>View Full Sponsorship Page & Booking Form</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Sponsorship;
