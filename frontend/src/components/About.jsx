import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, ArrowUpRight, Sparkles, Heart, Mic, Compass, Award } from 'lucide-react';
import YouTubeIcon from './common/YouTubeIcon';
import profile from '../assets/profile.jpg';
import profile1 from '../assets/profile1.jpg';

const pillars = [
  {
    num: '01',
    icon: Mic,
    title: 'Real Conversations, Real Insights',
    desc: 'No rehearsed PR scripts, no superficial banter — just candid, deep conversations with artists, creators, and entrepreneurs speaking their truth.',
    tag: 'Authenticity',
    metric: '100% Uncut',
    accentColor: 'bg-[#D3DE5C] text-[#0C1126]'
  },
  {
    num: '02',
    icon: Heart,
    title: 'Raw & Unfiltered Talk',
    desc: 'Like an intimate late-night chat where vulnerability is welcomed. Every episode pulls back the curtain on controversies, failures, and breakthroughs.',
    tag: 'Unfiltered',
    metric: 'Weekly Release',
    accentColor: 'bg-[#E7CCEF] text-[#0C1126]'
  },
  {
    num: '03',
    icon: Compass,
    title: 'Stories That Resonate & Inspire',
    desc: 'Hear from prominent figures who navigated the same doubts you face — leaving you enlightened, grounded, and deeply inspired to pursue your dreams.',
    tag: 'Empathy',
    metric: 'Soulful Dialogue',
    accentColor: 'bg-[#7BE8BE] text-[#0C1126]'
  },
  {
    num: '04',
    icon: Award,
    title: 'Leading Cultural Podcast Reach',
    desc: 'Powering over 9,000,000+ monthly impressions across Gujarat, pan-India, and global diaspora audiences through viral narrative storytelling.',
    tag: 'Impact',
    metric: '9M+ Monthly Reach',
    accentColor: 'bg-[#FFCB66] text-[#0C1126]'
  }
];

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#F5F7EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Off Record Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#0C1126] bg-white border border-black/10 shadow-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-700" /> About The Show
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0C1126] leading-tight mb-4">
            Not every story{' '}
            <span className="italic-accent text-purple-700 font-serif italic font-normal">
              makes the headlines
            </span>
            . We find the ones that{' '}
            <span className="italic-accent text-purple-700 font-serif italic font-normal">
              should
            </span>{' '}
            and give them a voice.
          </h2>
          <p className="text-base sm:text-lg text-[#4E5161]">
            Behind every public achievement, there&apos;s a raw personal truth. A conversation platform built on emotional resonance, mutual respect, and deep curiosity.
          </p>
        </div>

        {/* Host Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Host Visuals Card with 3D Depth & Adjusted Framing */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md perspective-1000 pt-2 pb-4 pr-3 sm:pr-4">
              {/* Glow Backdrop */}
              <div className="absolute -inset-3 bg-gradient-to-tr from-purple-500/20 via-offrecord-lime/30 to-sky-400/20 rounded-3xl blur-2xl -z-10" />

              {/* Status Badge Top Left */}
              <div className="absolute -top-2 left-2 z-20 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-black/10 shadow-md flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                <span className="text-[11px] font-black uppercase tracking-wider text-[#0C1126]">100% Unscripted</span>
              </div>

              {/* Main Portrait Card */}
              <div className="relative rounded-3xl overflow-hidden p-3 bg-white border border-black/10 shadow-offrecord-card card-3d-hover">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden relative bg-slate-900 shadow-inner group">
                  <img
                    src={profile}
                    alt="Lalit Parghi - Founder & Host of Unscripted by Lalit"
                    className="w-full h-full object-cover object-top transform transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/assets/profile.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  
                  {/* Floating Host Badge */}
                  <div className="absolute bottom-3 left-3 right-16 sm:right-20 p-3.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-white">
                    <p className="text-[10px] sm:text-[11px] uppercase tracking-widest text-offrecord-lime font-bold">Founder & Host</p>
                    <h3 className="text-lg sm:text-xl font-black text-white leading-tight">Lalit Parghi</h3>
                    <p className="text-[11px] text-gray-300 mt-0.5 truncate">Interviewer • Cultural Storyteller</p>
                  </div>
                </div>
              </div>

              {/* Studio Inset Overlap Card */}
              <div className="absolute -bottom-2 -right-1 sm:-bottom-3 sm:-right-2 w-28 sm:w-36 aspect-[3/4] rounded-2xl overflow-hidden border-4 border-white shadow-2xl z-20 group card-3d bg-slate-900">
                <img
                  src={profile1}
                  alt="Lalit Parghi Studio"
                  className="w-full h-full object-cover object-top transform transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-1.5 left-1.5 right-1.5 px-1.5 py-0.5 rounded-md bg-black/75 backdrop-blur-sm text-center border border-white/10">
                  <p className="text-[8px] sm:text-[9px] font-bold text-white tracking-wide uppercase truncate">Studio Session</p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Host Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <h3 className="text-2xl sm:text-3xl font-black text-[#0C1126] mb-6 leading-tight">
              Honest Conversations. Meaningful Questions.{' '}
              <span className="italic-accent text-purple-700 font-serif italic font-normal">
                Unfiltered Experiences.
              </span>
            </h3>

            <div className="p-6 rounded-3xl bg-[#EAEED7]/70 border border-black/10 shadow-sm mb-6">
              <p className="text-base sm:text-lg text-[#0C1126] font-medium leading-relaxed mb-3">
                "I'm Lalit, the founder and host of Unscripted Podcast. Through honest and unscripted conversations, I explore the real-life journeys of artists, creators, entrepreneurs, and changemakers."
              </p>
              <p className="text-sm sm:text-base text-[#3B4056] leading-relaxed mb-3">
                My mission is to inspire people by sharing authentic stories, struggles, and successes that often remain unheard. With a passion for storytelling, I create a space where people can share their experiences without filters.
              </p>
              <p className="text-sm sm:text-base text-[#3B4056] leading-relaxed font-semibold text-purple-900">
                Every episode uncovers valuable life lessons, emotions, and inspiring moments that connect, motivate, and leave a lasting impact.
              </p>
            </div>

            {/* Social Profile Links with 3D Buttons & Authentic YouTube Icon */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime border border-black/10"
              >
                <span>Read Full Host Story</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              <a
                href="https://www.youtube.com/@lalitcrock7203"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 btn-3d"
              >
                <YouTubeIcon className="w-4 h-4" variant="colored" />
                <span>YouTube Channel</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>

              <a
                href="https://www.instagram.com/lalitparghi95/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 shadow-sm transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>Host Instagram (@lalitparghi95)</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>

              <a
                href="https://www.instagram.com/unscripted_by_lalit/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#0C1126] bg-white hover:bg-slate-50 border border-black/15 shadow-sm transition-all duration-200"
              >
                <Instagram className="w-3.5 h-3.5 text-pink-600" />
                <span>Show Instagram</span>
              </a>
            </div>
          </motion.div>

        </div>

        {/* 4 Pillars Grid with 3D Depth (Lines 6 to 31 rendered with 3D effects) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1000">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 rounded-3xl bg-white border border-black/10 shadow-offrecord card-3d-hover flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-sans font-black text-xs tracking-widest text-[#0C1126]/40 uppercase">
                      {p.num}
                    </span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${p.accentColor} border border-black/10`}>
                      {p.tag}
                    </span>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-[#EAEED7] border border-black/5 flex items-center justify-center text-[#0C1126] mb-4">
                    <Icon className="w-5 h-5 text-purple-700" />
                  </div>

                  <h4 className="font-sans font-bold text-lg text-[#0C1126] mb-2 leading-snug">
                    {p.title}
                  </h4>
                  <p className="text-xs text-[#4E5161] leading-relaxed mb-4">
                    {p.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-black/5 flex items-center justify-between text-[11px] font-bold text-purple-700">
                  <span>{p.metric}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default About;
