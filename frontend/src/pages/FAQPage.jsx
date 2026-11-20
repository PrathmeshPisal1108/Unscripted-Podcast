import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ChevronDown, MessageSquare, ArrowUpRight, HelpCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const faqCategories = ['All Questions', 'For Listeners', 'For Potential Guests', 'For Brand Sponsors', 'Studio & Recording'];

const faqs = [
  {
    q: 'What is Unscripted by Lalit?',
    a: 'Unscripted by Lalit is Gujarat’s premier uncut video podcast hosted by Lalit Parghi. We feature deep, authentic, and unfiltered conversations with artists, dancers, comedians, creators, and entrepreneurs without rehearsed PR scripts or censorship.',
    category: 'For Listeners'
  },
  {
    q: 'Where can I watch and listen to episodes?',
    a: 'All full-length video episodes are available exclusively on our official YouTube channel (@lalitcrock7203). We also publish bite-sized viral reels and backstage stories on Instagram (@unscripted_by_lalit).',
    category: 'For Listeners'
  },
  {
    q: 'How often are new episodes released?',
    a: 'We release new comprehensive uncut episodes weekly, typically every weekend. Special event coverage and viral shorts are published throughout the week.',
    category: 'For Listeners'
  },
  {
    q: 'How can I apply or nominate someone to be a guest?',
    a: 'We welcome story pitches from artists, creators, and innovators. You can submit a nomination through our Contact page or message us directly on WhatsApp with the guest’s profile, achievements, and unique story angles.',
    category: 'For Potential Guests'
  },
  {
    q: 'Do guests need to pay to appear on Unscripted?',
    a: 'No. Editorial guest selections are 100% merit-based and curated by Lalit Parghi and our research team. We never charge artists or creators for organic story features.',
    category: 'For Potential Guests'
  },
  {
    q: 'How do brand sponsorships work on the show?',
    a: 'We partner with selective brands for verbal host-read endorsements, studio table product placement, co-branded Instagram reels, and episode title sponsorships. Every integration is presented organically to retain viewer trust.',
    category: 'For Brand Sponsors'
  },
  {
    q: 'What is the Creator Referral Special Offer?',
    a: 'Our Creator Referral package is priced at ₹30,000 for a 2-episode integrated partnership. It includes 60-second mid-roll host endorsements, 3 dedicated Instagram Collab Reels, permanent description links, and detailed post-campaign impression analytics.',
    category: 'For Brand Sponsors'
  },
  {
    q: 'Where is the Unscripted Studio located?',
    a: 'Our private multi-camera production studio is situated in Vadodara, Gujarat. Studio visits are by appointment only for scheduled guests and prospective brand partners.',
    category: 'Studio & Recording'
  },
  {
    q: 'Can other podcasters or creators rent your studio setup?',
    a: 'We occasionally offer studio access, audio-visual engineering, and multi-cam podcast recording services for select high-standard creator projects. Inquire via our Contact page.',
    category: 'Studio & Recording'
  }
];

const FAQPage = () => {
  const [selectedCat, setSelectedCat] = useState('All Questions');
  const [openIndex, setOpenIndex] = useState(null);

  const filteredFaqs = selectedCat === 'All Questions'
    ? faqs
    : faqs.filter(f => f.category === selectedCat);

  const toggleAccordion = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="relative min-h-screen bg-[#F5F7EC] text-[#0C1126]">
      <Navbar />

      <main className="pt-24 sm:pt-28 md:pt-32 pb-20 overflow-x-hidden">
        
        {/* Page Hero Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14 sm:mb-20">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-700 mb-4">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-[#4E5161]">Frequently Asked Questions</span>
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#0C1126] bg-white border border-black/10 shadow-sm mb-4">
              <Sparkles className="w-3.5 h-3.5 text-purple-700" />
              <span>Clear Answers, No BS</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#0C1126] leading-tight mb-4">
              Frequently Asked{' '}
              <span className="italic-accent font-serif font-normal text-purple-700">
                Questions
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#3B4056] leading-relaxed">
              Find everything you need to know about watching the show, appearing as a guest, booking a brand partnership, or visiting our Vadodara studio.
            </p>
          </div>
        </section>

        {/* Categories Bar */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {faqCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setSelectedCat(cat); setOpenIndex(null); }}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCat === cat
                    ? 'bg-[#0C1126] text-white shadow-sm'
                    : 'bg-white text-[#3B4056] border border-black/10 hover:bg-black/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Accordion List */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="space-y-4">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-3xl bg-white border border-black/10 shadow-sm overflow-hidden transition-all duration-200"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="font-bold text-base sm:text-lg text-[#0C1126]">
                      {faq.q}
                    </span>
                    <div className={`w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-purple-100 text-purple-700' : 'text-gray-500'}`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="px-6 pb-6 text-sm text-[#4E5161] leading-relaxed border-t border-black/5 pt-4"
                      >
                        <p>{faq.a}</p>
                        <span className="inline-block mt-3 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-purple-700">
                          {faq.category}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* Still Have Questions CTA */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="p-8 sm:p-10 rounded-3xl bg-white border border-black/10 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div>
              <h3 className="text-xl font-black text-[#0C1126] mb-1">Still have questions?</h3>
              <p className="text-xs text-[#4E5161]">We’re happy to chat directly about guests, partnerships, or studio visits.</p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/918141112088?text=Hi%20Lalit,%20I%20have%20a%20question%20about%20Unscripted%20Podcast"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime border border-black/10 whitespace-nowrap"
              >
                Chat on WhatsApp
              </a>

              <Link
                to="/contact"
                className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-[#0C1126] bg-slate-100 hover:bg-slate-200 border border-black/10 whitespace-nowrap"
              >
                Contact Form
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default FAQPage;
