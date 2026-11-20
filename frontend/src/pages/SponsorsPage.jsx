import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Check, ArrowRight, ShieldCheck, TrendingUp, Users, Award, Star, MessageSquare } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import InquiryForm from '../components/InquiryForm';
import YouTubeIcon from '../components/common/YouTubeIcon';

const partnerBrands = [
  {
    name: 'Nach Gujarat',
    category: 'Cultural & Event Showcase',
    logo: '/assets/brands/nach-gujarat.jpeg',
    tagline: "Gujarat's Premier Cultural & Dance Showcase",
    highlight: 'Co-Branded Mega Events',
    imgClass: 'max-h-20 sm:max-h-24 md:max-h-28 w-auto max-w-[85%]',
  },
  {
    name: 'GentlemMen',
    category: "Men's Grooming & Lifestyle",
    logo: '/assets/brands/gentlemmen.jpeg',
    tagline: 'Premium Modern Grooming & Salon Brand',
    highlight: 'Host Styling & Studio Integrations',
    imgClass: 'max-h-10 sm:max-h-12 md:max-h-16 w-auto max-w-[90%]',
  },
  {
    name: 'Black Bagiraa',
    category: 'The King of Energy',
    logo: '/assets/brands/black-bagiraa.jpeg',
    tagline: 'High-Octane Energy Drink Placement',
    highlight: 'Official Refreshment Partner',
    imgClass: 'max-h-24 sm:max-h-28 md:max-h-32 w-auto max-w-[85%]',
  },
  {
    name: 'PCR TVS',
    category: 'Automotive Dealership',
    logo: '/assets/brands/pcr-tvs.jpeg',
    tagline: 'Leading Authorized TVS Mobility Partner',
    highlight: 'Youth Mobility Reach',
    imgClass: 'max-h-10 sm:max-h-12 md:max-h-16 w-auto max-w-[90%]',
  },
  {
    name: 'The Aura',
    category: 'Hair & Beauty Studio',
    logo: '/assets/brands/the-aura.jpeg',
    tagline: 'Luxury Hair, Skin & Aesthetics Studio',
    highlight: 'Guest Prep & Event Partner',
    imgClass: 'max-h-24 sm:max-h-28 md:max-h-32 w-auto max-w-[85%]',
  }
];

const packages = [
  {
    id: 'starter',
    name: 'Shoutout & Segment Sponsor',
    price: '₹15,000',
    billing: 'Per Episode',
    tag: 'Quick Impact',
    featured: false,
    color: 'bg-white',
    desc: 'Ideal for emerging regional startups and local businesses seeking direct verbal brand endorsement.',
    features: [
      '60-second host-read mid-roll placement in 1 episode',
      'Pinned comment & video description backlink',
      'Dedicated Instagram Story with swipe-up/sticker link',
      'Logo on episode preview card'
    ]
  },
  {
    id: 'creator-referral',
    name: 'Creator Referral Special Offer',
    price: '₹30,000',
    billing: '2 Full Episodes Package',
    tag: 'Most Popular Value',
    featured: true,
    color: 'bg-white',
    desc: 'High-conversion dual-episode integration designed to maximize brand recall across both YouTube and Instagram.',
    features: [
      '2 Dedicated Episode Integrations (60s Mid-roll each)',
      'Product placement on studio recording table',
      '3 High-engagement Instagram Collab Reels (100K+ reach guaranteed)',
      'Permanent description link and logo placement',
      'Dedicated social graphic mention',
      'Detailed impression analytics report'
    ]
  },
  {
    id: 'title-sponsor',
    name: 'Title Brand Partnership',
    price: '₹75,000',
    billing: 'Monthly Season (4 Episodes)',
    tag: 'Maximum Dominance',
    featured: false,
    color: 'bg-white',
    desc: 'Exclusive "Brought to You By" category leadership across 4 high-profile uncut episodes and all social channels.',
    features: [
      'Exclusive Title Sponsor: "Unscripted, Powered by [Your Brand]"',
      'Pre-roll 15s visual bumper + 60s host endorsement in 4 episodes',
      'Prominent 3D logo fixture on the studio set',
      '6 Dedicated Collab Reels on Instagram',
      'Category exclusivity (No competitor sponsors allowed)',
      'Custom podcast episode featuring your founder/executive'
    ]
  }
];

const SponsorsPage = () => {
  const [selectedPackage, setSelectedPackage] = useState('Creator Referral Special Offer (₹30,000)');

  const handlePackageClick = (pkgName) => {
    setSelectedPackage(pkgName);
    const formElement = document.getElementById('booking-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F5F7EC] text-[#0C1126]">
      <Navbar />

      <main className="pt-24 sm:pt-28 md:pt-32 pb-20 overflow-x-hidden">
        
        {/* Page Hero Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-700 mb-4">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-[#4E5161]">Sponsorship & Brand Collaborations</span>
          </div>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#0C1126] bg-white border border-black/10 shadow-sm mb-6">
              <Sparkles className="w-3.5 h-3.5 text-purple-700" />
              <span>Reach 9,000,000+ Engaged Viewers</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#0C1126] leading-[1.08] mb-6">
              Partner with Gujarat's{' '}
              <span className="italic-accent font-serif font-normal text-purple-700">
                #1 Unfiltered Cultural Platform
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-[#3B4056] leading-relaxed max-w-3xl">
              Connect your brand with an affluent, highly engaged demographic of youth, creators, and entrepreneurs who trust Lalit Parghi’s honest recommendations.
            </p>
          </div>
        </section>

        {/* Official Brand Collaborations Showcase — The 5 Official Logos */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-28">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#0C1126] bg-white border border-black/10 shadow-sm mb-3">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>Official Partners</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#0C1126]">
              Brands That Trust Unscripted
            </h2>
            <p className="text-sm text-[#4E5161] mt-2">
              From regional giants to lifestyle innovators, our partners experience genuine engagement and high ROI.
            </p>
          </div>

          {/* 5-Brand Staggered Layout Matching the Client Reference */}
          <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
            
            {/* Top Row: 2 Brands */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {partnerBrands.slice(0, 2).map((b) => (
                <div
                  key={b.name}
                  className="rounded-3xl bg-white border border-black/10 shadow-sm card-3d overflow-hidden flex flex-col justify-between"
                >
                  <div className="h-36 sm:h-44 flex items-center justify-center p-6 bg-white">
                    <img
                      src={b.logo}
                      alt={b.name}
                      className={`${b.imgClass} object-contain transition-transform duration-300 hover:scale-105`}
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4 bg-slate-50/60 border-t border-black/5 text-center">
                    <h3 className="font-bold text-sm text-[#0C1126]">{b.name}</h3>
                    <p className="text-[11px] text-[#4E5161]">{b.category}</p>
                    <span className="inline-block mt-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700">
                      {b.highlight}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Center Row: 1 Brand (Black Bagiraa - The King of Energy) */}
            <div className="max-w-md mx-auto">
              <div className="rounded-3xl bg-white border border-black/10 shadow-md card-3d overflow-hidden flex flex-col justify-between">
                <div className="h-44 sm:h-52 flex items-center justify-center p-6 bg-white">
                  <img
                    src={partnerBrands[2].logo}
                    alt={partnerBrands[2].name}
                    className={`${partnerBrands[2].imgClass} object-contain transition-transform duration-300 hover:scale-105`}
                    loading="lazy"
                  />
                </div>
                <div className="p-4 bg-slate-50/60 border-t border-black/5 text-center">
                  <h3 className="font-bold text-base text-[#0C1126]">{partnerBrands[2].name}</h3>
                  <p className="text-xs text-[#4E5161]">{partnerBrands[2].category}</p>
                  <span className="inline-block mt-2 text-[10px] font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                    {partnerBrands[2].highlight}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Row: 2 Brands (PCR TVS, The Aura) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {partnerBrands.slice(3, 5).map((b) => (
                <div
                  key={b.name}
                  className="rounded-3xl bg-white border border-black/10 shadow-sm card-3d overflow-hidden flex flex-col justify-between"
                >
                  <div className="h-36 sm:h-44 flex items-center justify-center p-6 bg-white">
                    <img
                      src={b.logo}
                      alt={b.name}
                      className={`${b.imgClass} object-contain transition-transform duration-300 hover:scale-105`}
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4 bg-slate-50/60 border-t border-black/5 text-center">
                    <h3 className="font-bold text-sm text-[#0C1126]">{b.name}</h3>
                    <p className="text-[11px] text-[#4E5161]">{b.category}</p>
                    <span className="inline-block mt-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700">
                      {b.highlight}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Sponsorship Packages Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-28">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-purple-700 mb-2 block">
              Transparent Pricing & Packages
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0C1126]">
              Choose Your Partnership Tier
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-3xl p-8 border flex flex-col justify-between card-3d relative ${
                  pkg.featured
                    ? 'border-2 border-purple-600 bg-white shadow-xl ring-4 ring-purple-100'
                    : 'border-black/10 bg-white shadow-sm'
                }`}
              >
                {pkg.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-offrecord-lime text-black border border-black/10 shadow-sm">
                      {pkg.tag}
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-black text-[#0C1126]">{pkg.name}</h3>
                  </div>

                  <p className="text-xs text-[#4E5161] leading-relaxed mb-6">
                    {pkg.desc}
                  </p>

                  <div className="mb-6 pb-6 border-b border-black/10">
                    <span className="text-3xl sm:text-4xl font-black text-[#0C1126] tracking-tight">
                      {pkg.price}
                    </span>
                    <span className="text-xs font-bold text-gray-500 block mt-1">
                      {pkg.billing}
                    </span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-[#3B4056]">
                        <Check className="w-4 h-4 text-purple-700 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handlePackageClick(`${pkg.name} (${pkg.price})`)}
                  className={`w-full py-3.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                    pkg.featured
                      ? 'bg-offrecord-lime text-black hover:bg-offrecord-limeHover btn-3d-lime border border-black/10'
                      : 'bg-[#0C1126] text-white hover:bg-black btn-3d'
                  }`}
                >
                  Select This Package
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Live Booking Form Section (Connected to MongoDB Backend) */}
        <section id="booking-form" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <InquiryForm preselectedPackage={selectedPackage} />
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default SponsorsPage;
