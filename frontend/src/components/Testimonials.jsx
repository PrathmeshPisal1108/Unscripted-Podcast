import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, Sparkles } from 'lucide-react';

const testimonials = [
  {
    quote: "Eight years watching digital talk shows and Unscripted by Lalit is the one podcast I always recommend without any hesitation. The interviews are raw, deep, and deeply inspiring.",
    author: "Ketan Trivedi",
    role: "Senior Media Producer, Ahmedabad",
    rating: 5,
    tag: "Audience Review"
  },
  {
    quote: "As a creator, getting interviewed by Lalit was one of the most refreshing experiences. No rehearsed PR fluff — just real questions that let me tell my true story.",
    author: "Sudaksh Darji",
    role: "Featured Guest & Digital Creator",
    rating: 5,
    tag: "Guest Feedback"
  },
  {
    quote: "Partnering with Unscripted gave our brand unprecedented regional engagement. The host-read integration felt completely natural and generated remarkable recall.",
    author: "Devang Patel",
    role: "Marketing Head, Regional Brand Partner",
    rating: 5,
    tag: "Brand Sponsor"
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 sm:py-24 relative overflow-hidden bg-[#F5F7EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#0C1126] bg-white border border-black/10 shadow-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-700" /> What They Say
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0C1126] leading-tight mb-4">
            What our{' '}
            <span className="italic-accent text-purple-700 font-serif italic font-normal">
              listeners & partners
            </span>{' '}
            are saying.
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#4E5161]">
            Real feedback from our growing community of listeners, featured personalities, and corporate sponsors.
          </p>
        </div>

        {/* Testimonials Grid with 3D Depth */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 perspective-1000">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className={`h-full ${idx === 2 ? 'md:col-span-2 lg:col-span-1 max-w-md md:max-w-none mx-auto w-full' : ''}`}
            >
              <div className="h-full p-6 sm:p-8 rounded-3xl bg-white border border-black/10 shadow-offrecord card-3d flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5 sm:mb-6">
                    <div className="w-10 h-10 rounded-2xl bg-[#EAEED7] border border-black/5 flex items-center justify-center text-[#0C1126]">
                      <Quote className="w-4 h-4 fill-current text-purple-700" />
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm md:text-base text-[#0C1126] leading-relaxed mb-6 font-normal italic">
                    "{t.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-black/10 flex items-center justify-between">
                  <div>
                    <h4 className="font-sans font-bold text-xs sm:text-sm text-[#0C1126]">
                      {t.author}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-[#4E5161]">
                      {t.role}
                    </p>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#EAEED7] text-[#0C1126] border border-black/5">
                    {t.tag}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
