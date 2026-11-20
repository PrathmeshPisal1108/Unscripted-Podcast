import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Instagram, MessageCircle, ArrowRight, Mic, Eye, Users, Video, Flame } from 'lucide-react';
import YouTubeIcon from './common/YouTubeIcon';
import profile1 from '../assets/profile1.jpg';

const stats = [
  { label: 'Instagram Followers', value: '26.9K+', icon: Users, sub: '@unscripted_by_lalit' },
  { label: 'Monthly IG Views', value: '9M+', icon: Eye, sub: 'Viral Reach' },
  { label: 'YouTube Subscribers', value: '8.6K+', icon: Flame, sub: '@lalitcrock7203' },
  { label: 'YouTube Views', value: '2.8M+', icon: Video, sub: 'Total Views' },
  { label: 'Podcast Episodes', value: '20+', icon: Mic, sub: 'Uncut Stories' },
];

const Hero = () => {
  return (
    <section id="home" className="relative pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 lg:pb-28 overflow-hidden bg-[#F5F7EC]">
      {/* Decorative ambient 3D lighting accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] lg:w-[800px] h-[300px] sm:h-[500px] bg-[#EAEED7] opacity-60 blur-3xl pointer-events-none -z-10 rounded-full" />
      <div className="absolute top-1/3 right-4 sm:right-10 w-[250px] sm:w-[450px] h-[250px] sm:h-[450px] bg-offrecord-lime/20 opacity-50 blur-3xl pointer-events-none -z-10 rounded-full" />

      {/* Subtle Dot Grid */}
      <div className="absolute inset-0 pointer-events-none -z-20 opacity-15 bg-[radial-gradient(#0C1126_1px,transparent_1px)] [background-size:28px_28px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Release Tag with 3D Pill Depth */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center lg:justify-start mb-6 sm:mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full border border-black/10 bg-white/95 shadow-sm backdrop-blur-md">
            <span className="w-2.5 h-2.5 rounded-full bg-offrecord-red animate-ping shrink-0" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#0C1126] text-center">
              New Episode Every Week • Watch on YouTube
            </span>
          </div>
        </motion.div>

        {/* Main Grid: Typography & Media Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Typography */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            {/* Signature Off Record mixed serif italic & sans title */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl xl:text-7xl tracking-tight leading-[1.1] mb-4 sm:mb-5">
              <span className="block font-sans font-black text-[#0C1126]">
                Stories your{' '}
                <span className="italic-accent text-purple-700 font-serif italic font-normal">
                  heart
                </span>
              </span>
              <span className="block font-sans font-black text-[#0C1126]">
                truly{' '}
                <span className="italic-accent text-purple-700 font-serif italic font-normal">
                  deserves
                </span>
              </span>
              <span className="block font-sans font-extrabold text-xl sm:text-2xl md:text-3xl text-purple-800 tracking-wider uppercase mt-2 sm:mt-3">
                UNSCRIPTED BY LALIT
              </span>
            </h1>

            {/* Hindi Headline */}
            <div className="mb-5 sm:mb-6">
              <p className="font-hindi text-lg sm:text-2xl md:text-3xl font-bold tracking-wide text-[#0C1126] drop-shadow-sm">
                "जहाँ कलाकार अपनी असली कहानी बताते हैं।"
              </p>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base md:text-lg text-[#4E5161] max-w-2xl mb-8 leading-relaxed mx-auto lg:mx-0">
              Raw, honest, and unfiltered — real conversations with the artists, digital creators, entrepreneurs, and inspiring personalities shaping Indian culture.
            </p>

            {/* Responsive 3D Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-4 mb-10">
              <Link
                to="/about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 sm:py-4 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime border border-black/10 group"
              >
                <div className="w-7 h-7 rounded-full overflow-hidden border border-black/20 flex-shrink-0 bg-white shadow-sm">
                  <img
                    src={profile1}
                    alt="Lalit Parghi"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/assets/profile1.jpg';
                    }}
                  />
                </div>
                <span>Meet Lalit Parghi</span>
              </Link>

              <Link
                to="/sponsors"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:py-4 rounded-full text-xs font-bold uppercase tracking-wider text-[#0C1126] bg-white hover:bg-slate-50 btn-3d border border-black/15 shadow-sm"
              >
                <span>Partner With Us</span>
                <ArrowRight className="w-4 h-4 text-purple-700" />
              </Link>
            </div>

            {/* Off Record "Listen on:" Strip with Authentic YouTube Icon */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 text-xs">
              <span className="font-bold uppercase tracking-widest text-[#4E5161]">
                Listen & Watch on :
              </span>
              <div className="flex items-center flex-wrap justify-center gap-2">
                <a
                  href="https://www.youtube.com/@lalitcrock7203"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-[#0C1126] hover:bg-red-50 border border-black/10 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                >
                  <YouTubeIcon className="w-4 h-4" variant="colored" />
                  <span>YouTube</span>
                </a>
                <a
                  href="https://www.instagram.com/unscripted_by_lalit/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-pink-600 hover:bg-pink-50 border border-black/10 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://wa.me/918141112088"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-emerald-600 hover:bg-emerald-50 border border-black/10 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Off Record Hero Media Card with 3D Depth */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center perspective-1000"
          >
            <div className="relative w-full max-w-sm sm:max-w-md">
              <div className="relative rounded-3xl overflow-hidden p-3 sm:p-3.5 bg-white border border-black/10 shadow-offrecord-card card-3d">
                
                {/* Visual Banner using profile1.jpg */}
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-900 shadow-inner">
                  <img
                    src={profile1}
                    alt="Lalit Parghi Hosting Unscripted Podcast"
                    className="w-full h-full object-cover object-top transform transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/assets/profile1.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[10px] sm:text-xs font-bold text-white">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>LALIT PARGHI • HOST</span>
                  </div>

                  <a
                    href="https://www.youtube.com/@lalitcrock7203"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-3 sm:top-4 right-3 sm:right-4 p-2 sm:p-2.5 rounded-full bg-white border border-black/10 shadow-md hover:scale-110 transition-transform flex items-center justify-center"
                    title="Watch on YouTube"
                  >
                    <YouTubeIcon className="w-4 h-4" variant="colored" />
                  </a>

                  {/* Center Play Button Overlay linking to YouTube */}
                  <a
                    href="https://www.youtube.com/@lalitcrock7203"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 flex items-center justify-center group"
                    title="Watch on YouTube"
                  >
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-offrecord-lime text-black flex items-center justify-center shadow-glow-lime backdrop-blur-md transform transition-all duration-300 group-hover:scale-115">
                      <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-black ml-1" />
                    </div>
                  </a>

                  {/* Bottom Host Tag */}
                  <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 p-3.5 sm:p-4 rounded-2xl bg-black/80 backdrop-blur-md border border-white/10 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-offrecord-lime font-bold">Host & Founder</p>
                        <h4 className="text-base sm:text-lg font-extrabold text-white">Lalit Parghi</h4>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] sm:text-[11px] text-gray-300 uppercase tracking-wider">Studio Base</p>
                        <p className="text-xs font-bold text-white">Vadodara, Gujarat</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

        </div>

        {/* Fully Responsive Statistics Bar across Mobile, Tablet, and Desktop */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 sm:mt-16 md:mt-20 perspective-1000"
        >
          <div className="rounded-3xl p-5 sm:p-6 md:p-8 bg-white border border-black/10 shadow-offrecord-card card-3d">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6">
              {stats.map((s, idx) => {
                const Icon = s.icon;
                return (
                  <div
                    key={idx}
                    className={`flex flex-col items-center text-center p-2.5 sm:p-3 rounded-2xl transition-transform hover:-translate-y-1 ${
                      idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                    }`}
                  >
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#EAEED7] border border-black/5 flex items-center justify-center text-[#0C1126] mb-2 sm:mb-2.5">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-purple-700" />
                    </div>
                    <span className="font-sans font-black text-xl sm:text-2xl md:text-3xl lg:text-4xl tracking-tight text-[#0C1126] mb-0.5 sm:mb-1">
                      {s.value}
                    </span>
                    <span className="text-[11px] sm:text-xs md:text-sm font-bold text-purple-700 mb-0.5">
                      {s.label}
                    </span>
                    <span className="text-[10px] sm:text-[11px] text-[#4E5161]">
                      {s.sub}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
