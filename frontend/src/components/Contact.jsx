import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageSquare, Instagram, MapPin, ArrowUpRight, Clock, Sparkles, Copy, Check, ExternalLink } from 'lucide-react';
import YouTubeIcon from './common/YouTubeIcon';

const channels = [
  {
    id: 'phone',
    icon: Phone,
    title: 'Phone Consultation',
    value: '+91 81411 12088',
    href: 'tel:+918141112088',
    ctaText: 'Call Studio'
  },
  {
    id: 'whatsapp',
    icon: MessageSquare,
    title: 'WhatsApp Business',
    value: '+91 81411 12088',
    href: 'https://wa.me/918141112088?text=Hi%20Lalit,%20I%20am%20reaching%20out%20via%20the%20Unscripted%20Podcast%20website',
    ctaText: 'Chat on WhatsApp'
  },
  {
    id: 'email',
    icon: Mail,
    title: 'Direct Email',
    value: 'unscriptedlalit@gmail.com',
    mailtoHref: 'mailto:unscriptedlalit@gmail.com?subject=Inquiry%20-%20Unscripted%20Podcast',
    gmailHref: 'https://mail.google.com/mail/?view=cm&fs=1&to=unscriptedlalit@gmail.com&su=Inquiry%20-%20Unscripted%20Podcast',
    ctaText: 'Open in Gmail'
  },
  {
    id: 'instagram-show',
    icon: Instagram,
    title: 'Show Instagram',
    value: '@unscripted_by_lalit',
    href: 'https://www.instagram.com/unscripted_by_lalit/',
    ctaText: 'Visit Profile'
  },
  {
    id: 'instagram-host',
    icon: Instagram,
    title: 'Host Instagram',
    value: '@lalitparghi95',
    href: 'https://www.instagram.com/lalitparghi95/',
    ctaText: 'Follow Lalit'
  },
  {
    id: 'youtube',
    customIcon: YouTubeIcon,
    title: 'Official YouTube',
    value: '@lalitcrock7203',
    href: 'https://www.youtube.com/@lalitcrock7203',
    ctaText: 'Subscribe & Watch'
  }
];

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText('unscriptedlalit@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleOpenEmail = (e) => {
    // Open Gmail web compose in a new tab which works 100% on any browser
    window.open('https://mail.google.com/mail/?view=cm&fs=1&to=unscriptedlalit@gmail.com&su=Inquiry%20-%20Unscripted%20Podcast', '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#F5F7EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#0C1126] bg-white border border-black/10 shadow-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-700" /> Reach Out Directly
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0C1126] leading-tight mb-4">
            Let's create something{' '}
            <span className="italic-accent text-purple-700 font-serif italic font-normal">
              unforgettable
            </span>
            .
          </h2>
          <p className="text-base sm:text-lg text-[#4E5161]">
            Whether you want to sponsor an upcoming episode, pitch a guest, or discuss media partnerships, our team is always ready to talk.
          </p>
        </div>

        {/* Contact Channels Grid with 3D Depth */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 perspective-1000">
          {channels.map((ch, idx) => {
            const Icon = ch.icon;
            const CustomIcon = ch.customIcon;

            // Dedicated Interactive Card for Direct Email
            if (ch.id === 'email') {
              return (
                <motion.div
                  key={ch.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  <div className="group relative p-6 rounded-3xl bg-white border border-black/10 shadow-offrecord card-3d-hover h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#EAEED7] border border-black/5 flex items-center justify-center text-[#0C1126] group-hover:scale-110 transition-transform">
                          <Mail className="w-5 h-5 text-purple-700" />
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          title="Copy Email Address"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 hover:bg-purple-100 text-[#0C1126] transition-colors border border-black/5"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" />
                              <span className="text-emerald-700 font-bold">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 text-purple-700" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      <p className="text-[11px] font-bold uppercase tracking-widest text-purple-700 mb-1">
                        {ch.title}
                      </p>
                      <h3 className="font-sans font-bold text-base sm:text-lg text-[#0C1126] group-hover:text-purple-700 transition-colors mb-2 break-all">
                        {ch.value}
                      </h3>
                      <p className="text-xs text-[#4E5161] mb-4">
                        Direct official inbox for brand deals, guest recommendations, and bookings.
                      </p>
                    </div>

                    <div className="pt-3 border-t border-black/5 flex items-center gap-2 flex-wrap">
                      <a
                        href={ch.gmailHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover transition-colors border border-black/10 btn-3d-lime"
                      >
                        <span>Open in Gmail</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                      <a
                        href={ch.mailtoHref}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold text-[#4E5161] hover:text-[#0C1126] hover:bg-slate-100 transition-colors"
                      >
                        <span>Default Mail</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            }

            // Standard Channels (Phone, WhatsApp, Instagram, YouTube)
            return (
              <motion.div
                key={ch.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <a
                  href={ch.href}
                  target={ch.href.startsWith('http') ? '_blank' : '_self'}
                  rel={ch.href.startsWith('http') ? 'noopener noreferrer' : ''}
                  className="group block p-6 rounded-3xl bg-white border border-black/10 shadow-offrecord card-3d-hover h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#EAEED7] border border-black/5 flex items-center justify-center text-[#0C1126] group-hover:scale-110 transition-transform">
                        {CustomIcon ? (
                          <CustomIcon className="w-6 h-6" variant="colored" />
                        ) : (
                          <Icon className="w-5 h-5 text-purple-700" />
                        )}
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-purple-700 transition-colors group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>

                    <p className="text-[11px] font-bold uppercase tracking-widest text-purple-700 mb-1">
                      {ch.title}
                    </p>
                    <h3 className="font-sans font-bold text-base sm:text-lg text-[#0C1126] group-hover:text-purple-700 transition-colors mb-4 break-words">
                      {ch.value}
                    </h3>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0C1126] pt-3 border-t border-black/5">
                    <span>{ch.ctaText}</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Studio Location Strip with 3D Card Depth */}
        <div className="rounded-3xl p-8 bg-white border border-black/10 shadow-offrecord-card flex flex-col md:flex-row items-center justify-between gap-6 card-3d-hover">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-14 h-14 rounded-2xl bg-[#EAEED7] border border-black/5 flex items-center justify-center text-[#0C1126] shrink-0">
              <MapPin className="w-6 h-6 text-purple-700" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-purple-700">Podcast Headquarters</p>
              <h4 className="font-sans font-black text-xl text-[#0C1126]">Vadodara, Gujarat, India</h4>
              <p className="text-xs text-[#4E5161] mt-0.5">Recording studio, creator residency & production facility</p>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#EAEED7] border border-black/5 text-xs font-bold text-[#0C1126]">
            <Clock className="w-4 h-4 text-purple-700" />
            <span>Response Time: Within 24 Hours</span>
          </div>
        </div>

        {/* Dedicated Contact Page Button */}
        <div className="mt-10 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime border border-black/10"
          >
            <span>Full Contact Details & Studio Booking Form</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Contact;
