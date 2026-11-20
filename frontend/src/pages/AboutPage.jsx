import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Mic, Heart, Compass, Award, ArrowUpRight, Instagram, CheckCircle2, Video, Volume2, ShieldCheck, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import YouTubeIcon from '../components/common/YouTubeIcon';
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

const stats = [
  { value: '9M+', label: 'Monthly Social Reach', sub: 'Across YouTube & Instagram' },
  { value: '50+', label: 'Hours of Raw Talk', sub: 'Zero editorial cuts or scripts' },
  { value: '25+', label: 'Cultural Changemakers', sub: 'Actors, dancers, DJs, founders' },
  { value: '100%', label: 'Grassroots Authenticity', sub: 'Proudly rooted in Gujarat' }
];

const studioPerks = [
  'Multi-angle 4K cinematic studio setup in Vadodara',
  'Broadcast-grade Shure SM7B dynamic microphones',
  'Relaxed, living-room atmosphere for genuine comfort',
  'No pre-approved question lists or rehearsed PR lines',
  'High-conversion short-form viral clip distribution',
  'Bilingual organic flow (Gujarati, Hindi, English)'
];

const AboutPage = () => {
  return (
    <div className="relative min-h-screen bg-[#F5F7EC] text-[#0C1126]">
      <Navbar />

      <main className="pt-24 sm:pt-28 md:pt-32 pb-20 overflow-x-hidden">
        
        {/* Page Hero Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-700 mb-4">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-[#4E5161]">About Unscripted</span>
          </div>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#0C1126] bg-white border border-black/10 shadow-sm mb-6">
              <Sparkles className="w-3.5 h-3.5 text-purple-700" />
              <span>The Voice of Unfiltered Culture</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#0C1126] leading-[1.08] mb-6">
              Not every story makes the headlines.{' '}
              <span className="italic-accent font-serif font-normal text-purple-700 block sm:inline">
                Some need to be spoken raw.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-[#3B4056] leading-relaxed max-w-3xl">
              "I'm Lalit, the founder and host of Unscripted Podcast. Through honest and unscripted conversations, I explore the real-life journeys of artists, creators, entrepreneurs, and changemakers. My mission is to inspire people by sharing authentic stories, struggles, and successes that often remain unheard."
            </p>
          </div>
        </section>

        {/* Dual Portrait & Host Story Showcase */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Host Dual Photos Composition - Fully Positioned & Responsive */}
            <div className="lg:col-span-5 order-1 lg:order-1">
              <div className="relative mx-auto max-w-md lg:max-w-none pt-4 pb-6 pr-4 sm:pr-6">
                {/* Glow Backdrop */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-purple-500/20 via-offrecord-lime/30 to-sky-400/20 rounded-3xl blur-2xl -z-10" />

                {/* Status Badge Top Left */}
                <div className="absolute -top-1 left-2 z-20 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-black/10 shadow-md flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                  <span className="text-[11px] font-black uppercase tracking-wider text-[#0C1126]">100% Unscripted</span>
                </div>

                {/* Primary Showcase Card: Lalit on mic */}
                <div className="relative rounded-3xl overflow-hidden p-2.5 sm:p-3 bg-white border border-black/10 shadow-2xl card-3d">
                  <div className="aspect-[4/5] rounded-2xl overflow-hidden relative bg-slate-900 shadow-inner group">
                    <img
                      src={profile}
                      alt="Lalit Parghi Hosting Unscripted Podcast"
                      className="w-full h-full object-cover object-top transform transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                    
                    {/* Primary Badge Content */}
                    <div className="absolute bottom-3 left-3 right-16 sm:right-20 p-3 sm:p-4 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-white">
                      <p className="text-[10px] sm:text-[11px] uppercase tracking-widest text-offrecord-lime font-bold">Founder & Host</p>
                      <h3 className="text-lg sm:text-xl font-black text-white leading-tight">Lalit Parghi</h3>
                      <p className="text-[11px] text-gray-300 mt-0.5 truncate">Vadodara, Gujarat • Unscripted</p>
                    </div>
                  </div>
                </div>

                {/* Secondary Inset Card: Studio Portrait Overlap */}
                <div className="absolute -bottom-2 -right-1 sm:-bottom-4 sm:-right-3 w-32 sm:w-44 md:w-48 aspect-[3/4] rounded-2xl overflow-hidden border-4 border-white shadow-2xl z-20 group card-3d bg-slate-900">
                  <img
                    src={profile1}
                    alt="Lalit Parghi Studio Portrait"
                    className="w-full h-full object-cover object-top transform transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2 left-2 right-2 px-2 py-1 rounded-lg bg-black/75 backdrop-blur-sm text-center border border-white/10">
                    <p className="text-[9px] sm:text-[10px] font-bold text-white tracking-wide uppercase truncate">Studio Session</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Host Biography & Mission */}
            <div className="lg:col-span-7 order-2 lg:order-2 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 border border-purple-200">
                <span>The Man Behind The Mic</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0C1126] leading-tight">
                From Gujarat’s B-Boying Scene to the State's Most Honest Podcast Studio
              </h2>

              {/* Founder Statement Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-black/10 shadow-md card-3d">
                <p className="text-base sm:text-lg text-[#0C1126] font-medium leading-relaxed mb-4">
                  "I'm Lalit, the founder and host of Unscripted Podcast. Through honest and unscripted conversations, I explore the real-life journeys of artists, creators, entrepreneurs, and changemakers. My mission is to inspire people by sharing authentic stories, struggles, and successes that often remain unheard."
                </p>
                <p className="text-sm sm:text-base text-[#3B4056] leading-relaxed mb-4">
                  "With a passion for storytelling, I create a space where people can share their experiences without filters. Every episode uncovers valuable life lessons, emotions, and inspiring moments that connect, motivate, and leave a lasting impact."
                </p>
                <div className="pt-3 border-t border-black/10 flex items-center justify-between text-xs font-bold text-purple-700">
                  <span>— Lalit Parghi, Founder & Host</span>
                  <span className="text-[#4E5161]">Vadodara, Gujarat</span>
                </div>
              </div>

              <p className="text-base sm:text-lg text-[#3B4056] leading-relaxed">
                Before launching Unscripted, <strong className="text-[#0C1126]">Lalit Parghi</strong> was immersed in the grassroots hip-hop and street dance movements of Gujarat. Spending years competing, collaborating, and witnessing brilliant artists struggle in silence, Lalit recognized a glaring void: mainstream media only covered polished success stories, never the gritty doubts, emotional breakdowns, and raw realities that precede triumph.
              </p>

              <p className="text-base sm:text-lg text-[#3B4056] leading-relaxed">
                Unscripted was created to dismantle that facade. When artists and founders walk into our Vadodara studio, they don't receive a scripted teleprompter or a PR handler's checklist. Instead, they find a safe, open space where laughter is unfiltered, tears are authentic, and every story carries the weight of lived experience.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-black/10 shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-purple-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-[#0C1126]">Zero Pre-Screened Filters</h4>
                    <p className="text-xs text-[#4E5161] mt-1">Guests say what they genuinely feel without fear of censorship or PR spin.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-black/10 shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-purple-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-[#0C1126]">Cultural Resonance</h4>
                    <p className="text-xs text-[#4E5161] mt-1">Celebrating Gujarati creators who are breaking barriers on national stages.</p>
                  </div>
                </div>
              </div>

              {/* Host Socials & Direct Links */}
              <div className="flex flex-wrap items-center gap-3 pt-4">
                <a
                  href="https://www.youtube.com/@lalitcrock7203"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold bg-[#0C1126] text-white hover:bg-black transition-colors shadow-sm"
                >
                  <YouTubeIcon className="w-4 h-4" variant="white" />
                  <span>Watch on YouTube</span>
                </a>

                <a
                  href="https://www.instagram.com/unscripted_by_lalit/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold bg-white text-pink-600 border border-black/10 hover:bg-pink-50 transition-colors shadow-sm"
                >
                  <Instagram className="w-4 h-4" />
                  <span>@unscripted_by_lalit</span>
                </a>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold bg-offrecord-lime text-black border border-black/10 hover:bg-offrecord-limeHover transition-colors btn-3d-lime"
                >
                  <span>Connect with Lalit</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>
          </div>
        </section>

        {/* 4 Pillars Section */}
        <section className="py-16 sm:py-24 bg-white/60 border-y border-black/5 mb-20 sm:mb-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-purple-700 mb-2 block">Our Core Pillars</span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0C1126]">
                What Defines the Unscripted Experience
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.num}
                    className="p-6 sm:p-7 rounded-3xl bg-white border border-black/10 shadow-sm card-3d flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-2xl font-black text-purple-700 tracking-tight">{pillar.num}</span>
                        <div className="w-10 h-10 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-700 border border-purple-100">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-[#0C1126] mb-3 leading-snug">
                        {pillar.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#4E5161] leading-relaxed mb-6">
                        {pillar.desc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-black/5 flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#4E5161]">{pillar.tag}</span>
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${pillar.accentColor}`}>
                        {pillar.metric}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-28">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((s) => (
              <div
                key={s.label}
                className="p-6 sm:p-8 rounded-3xl bg-white border border-black/10 shadow-sm card-3d text-center"
              >
                <span className="block text-3xl sm:text-5xl font-black text-[#0C1126] tracking-tight mb-2">
                  {s.value}
                </span>
                <span className="block text-sm sm:text-base font-bold text-purple-700 mb-1">
                  {s.label}
                </span>
                <span className="text-xs text-[#4E5161]">
                  {s.sub}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Studio & Production Philosophy */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-24">
          <div className="rounded-3xl bg-gradient-to-br from-[#0C1126] to-[#1a1f3d] text-white p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-offrecord-lime/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-offrecord-lime mb-4">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Vadodara Studio Operations</span>
                </div>

                <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-6 leading-tight">
                  State-of-the-Art Production, Grounded Atmosphere
                </h2>

                <p className="text-base text-gray-300 leading-relaxed mb-6">
                  Great conversations cannot happen under clinical fluorescent lighting or aggressive studio clocks. Our Vadodara recording studio is engineered like a warm, private lounge where guests can kick back, sip chai, and open their hearts without pressure.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {studioPerks.map((perk, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-200">
                      <div className="w-2 h-2 rounded-full bg-offrecord-lime flex-shrink-0" />
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime"
                  >
                    <span>Visit the Studio</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>

                  <Link
                    to="/episodes"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
                  >
                    <span>Explore Episodes</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 text-center">
                <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                  <p className="font-hindi text-2xl font-bold text-offrecord-lime mb-4">
                    "जहाँ कलाकार अपनी असली कहानी बताते हैं।"
                  </p>
                  <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">
                    The Unscripted Credo
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
