import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, ArrowRight, ArrowUpRight } from 'lucide-react';

const faqs = [
  {
    q: 'How often do you release new episodes?',
    a: 'We release brand-new episodes every single week without fail. Each episode is published on our official YouTube channel (@lalitcrock7203), accompanied by viral highlights on Instagram (@unscripted_by_lalit).'
  },
  {
    q: 'Where can I watch or listen to Unscripted by Lalit?',
    a: 'All full-length video episodes are available exclusively on YouTube. You can also catch short-form reels, behind-the-scenes moments, and guest previews on our official Instagram profiles.'
  },
  {
    q: 'Can my brand sponsor or advertise on the podcast?',
    a: 'Yes! We offer three structured placement packages: Single Ad Placement (₹15,000), 5 Ads Package (₹75,000), and our popular Creator Referral Special Offer (₹30,000). Fill out the sponsorship form to lock your slot.'
  },
  {
    q: 'What are the payment terms for the Creator Referral Special Offer?',
    a: 'For our Creator Referral Special Offer (₹30,000), we provide transparent structured terms: an advance payment of ₹20,000 upon slot confirmation and script alignment, with the remaining final payment of ₹10,000 due once the episode goes live.'
  },
  {
    q: 'How can I suggest a guest or collaborate as a creator?',
    a: 'We love discovering remarkable stories! Head over to our contact section below or reach out directly via WhatsApp (+91 81411 12088) with the guest bio and links. Our production team reviews every inquiry.'
  }
];

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState(0);

  const toggle = (i) => {
    setOpenIdx(openIdx === i ? null : i);
  };

  return (
    <section id="faq" className="py-20 sm:py-24 relative overflow-hidden bg-[#F5F7EC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#0C1126] bg-white border border-black/10 shadow-sm mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-purple-700" /> Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0C1126] leading-tight mb-4">
            Got questions?{' '}
            <span className="italic-accent text-purple-700 font-serif italic font-normal">
              We have answers.
            </span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#4E5161] mb-6">
            Can’t find the answer you’re looking for? We’re always here to help you.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-800 hover:underline"
          >
            <span>Get in Touch Directly</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Accordion List with 3D Depth */}
        <div className="space-y-3.5 sm:space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden bg-white ${
                  isOpen
                    ? 'border-2 border-black shadow-offrecord-card'
                    : 'border-black/10 hover:border-black/30 shadow-offrecord'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full py-4 sm:py-5 px-5 sm:px-8 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-sans font-bold text-sm sm:text-base md:text-lg text-[#0C1126]">
                    {faq.q}
                  </span>
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 border border-black/10 ${
                      isOpen
                        ? 'bg-offrecord-lime text-black rotate-180'
                        : 'bg-[#EAEED7] text-[#0C1126]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 sm:px-8 pb-5 sm:pb-6 pt-1 text-xs sm:text-sm text-[#4E5161] leading-relaxed border-t border-black/10">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* View All FAQs CTA */}
        <div className="mt-10 text-center">
          <Link
            to="/faq"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime border border-black/10"
          >
            <span>View All Frequently Asked Questions</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FAQ;
