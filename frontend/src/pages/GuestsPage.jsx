import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Instagram, ArrowUpRight, Play, UserPlus, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import YouTubeIcon from '../components/common/YouTubeIcon';

const guestProfiles = [
  {
    id: 'greeva-kansara',
    name: 'Greeva Kansara',
    role: 'Actress, Comedian & Content Creator',
    category: 'Film & Comedy',
    avatar: 'https://i.ytimg.com/vi/_JG6yoo2hH8/maxresdefault.jpg',
    instagram: 'https://www.instagram.com/greevakansaraofficial/',
    episodeId: '_JG6yoo2hH8',
    episodeNumber: '#22',
    episodeTitle: 'Gujarati Film Industry Ka Dark Truth | Dollywood Exposed',
    quote: 'People only see the laughs on screen; nobody sees the years of fighting for dignity and real roles in Dollywood.',
    bio: 'Pioneer Gujarati comedian and film actress known for her viral comedy characters, fearless stance against regional stereotyping, and unmatched stage presence.',
    views: '120K+ Views',
    badge: 'Trending Episode'
  },
  {
    id: 'sudaksh-darji',
    name: 'Sudaksh Darji',
    role: 'Digital Creator & DJ',
    category: 'Viral Culture',
    avatar: 'https://i.ytimg.com/vi/CZ1V86-23hs/maxresdefault.jpg',
    instagram: 'https://www.instagram.com/sudaksh_dj/',
    episodeId: 'CZ1V86-23hs',
    episodeNumber: '#21',
    episodeTitle: 'Real Baatein, Real Power | No Filter Talks',
    quote: 'If you want respect as a creator in Gujarat, you cannot be fake. The public here spots a mask in ten seconds.',
    bio: 'Surat-based digital influencer and DJ celebrated for hilarious, raw social commentary, independent mindset, and turning personal adversity into creator triumphs.',
    views: '240K+ Views',
    badge: 'Fan Favorite'
  },
  {
    id: 'kairavi-buch',
    name: 'Kairavi Buch',
    role: 'Folk & Garba Vocalist',
    category: 'Music & Arts',
    avatar: 'https://i.ytimg.com/vi/hVHcBVSD66Y/maxresdefault.jpg',
    instagram: 'https://www.instagram.com/kairavibuch/',
    episodeId: 'hVHcBVSD66Y',
    youtubeUrl: 'https://youtu.be/hVHcBVSD66Y?si=Fvyb3BLUfOWAoSuh',
    episodeNumber: '#20',
    episodeTitle: 'Musical Journey, Garba Stardom & Raw Conversations',
    quote: 'Singing continuous 5-hour Navratri sets requires spiritual devotion, not just physical endurance.',
    bio: 'Renowned Garba and folk sensation performing across global diaspora arenas, modernizing Gujarati traditional melodies while honoring classical roots.',
    views: '185K+ Views',
    badge: 'Musical Special'
  },
  {
    id: 'chetan-salunkhe',
    name: 'Chetan Salunkhe',
    role: 'Dance Plus 4 Champion',
    category: 'Dance & Culture',
    avatar: 'https://i.ytimg.com/vi/zyOibWT51fs/maxresdefault.jpg',
    instagram: 'https://www.instagram.com/chetan_salunkhe_3931/',
    episodeId: 'zyOibWT51fs',
    episodeNumber: '#19',
    episodeTitle: 'Dance Plus 4 Winner Ne Podcast Beech Mein Chhod Diya? Sach Kya Hai?',
    quote: 'Trophy haath mein aane se life set nahi hoti. The battle to remain relevant starts the day after winning.',
    bio: 'National dance champion who electrified India on Star Plus with popping and animation dance style, breaking through humble economic roots.',
    views: '310K+ Views',
    badge: 'Viral Special'
  }
];

const categories = ['All', 'Film & Comedy', 'Viral Culture', 'Music & Arts', 'Dance & Culture'];

const GuestsPage = () => {
  const [selectedCat, setSelectedCat] = useState('All');

  const filtered = selectedCat === 'All'
    ? guestProfiles
    : guestProfiles.filter(g => g.category === selectedCat);

  return (
    <div className="relative min-h-screen bg-[#F5F7EC] text-[#0C1126]">
      <Navbar />

      <main className="pt-24 sm:pt-28 md:pt-32 pb-20 overflow-x-hidden">
        
        {/* Page Hero Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14 sm:mb-20">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-700 mb-4">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-[#4E5161]">Guest Lineup</span>
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#0C1126] bg-white border border-black/10 shadow-sm mb-4">
              <Sparkles className="w-3.5 h-3.5 text-purple-700" />
              <span>Cultural Trailblazers</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#0C1126] leading-tight mb-4">
              The Changemakers,{' '}
              <span className="italic-accent font-serif font-normal text-purple-700">
                Artists & Icons
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#3B4056] leading-relaxed">
              Every guest on Unscripted has faced odds, fought creative battles, and built an authentic legacy. Meet the voices who make our podcast unforgettable.
            </p>
          </div>
        </section>

        {/* Filter Pills */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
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

        {/* Guests Showcase Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {filtered.map((guest) => (
              <div
                key={guest.id}
                className="rounded-3xl bg-white border border-black/10 shadow-sm card-3d overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Photo & Video Play Header */}
                  <div className="relative aspect-video bg-black overflow-hidden group">
                    <img
                      src={guest.avatar}
                      alt={guest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://i.ytimg.com/vi/${guest.episodeId}/hqdefault.jpg`;
                      }}
                    />

                    <a
                      href={guest.youtubeUrl || `https://www.youtube.com/watch?v=${guest.episodeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center"
                    >
                      <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                        <YouTubeIcon className="w-6 h-6" variant="colored" />
                      </div>
                    </a>

                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-offrecord-lime text-black border border-black/10 shadow-sm">
                        {guest.badge}
                      </span>
                    </div>

                    <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full text-xs font-bold bg-black/80 text-white backdrop-blur-sm">
                      {guest.views}
                    </div>
                  </div>

                  {/* Bio & Details */}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">
                        {guest.category}
                      </span>
                      <span className="text-xs font-bold text-[#4E5161]">
                        Episode {guest.episodeNumber}
                      </span>
                    </div>

                    <h3 className="text-2xl font-black text-[#0C1126] mb-1">
                      {guest.name}
                    </h3>

                    <p className="text-xs font-semibold text-gray-500 mb-4">
                      {guest.role}
                    </p>

                    {/* Featured Quote */}
                    <div className="p-4 rounded-2xl bg-[#F5F7EC] border border-black/5 mb-5 relative">
                      <p className="font-serif italic text-xs sm:text-sm text-[#0C1126] leading-relaxed">
                        "{guest.quote}"
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-[#4E5161] leading-relaxed">
                      {guest.bio}
                    </p>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t border-black/5 flex items-center justify-between gap-3">
                  <a
                    href={guest.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-600 hover:text-pink-700 bg-pink-50 hover:bg-pink-100 px-3.5 py-2 rounded-full transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </a>

                  <a
                    href={guest.youtubeUrl || `https://www.youtube.com/watch?v=${guest.episodeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime border border-black/10"
                  >
                    <YouTubeIcon className="w-3.5 h-3.5" variant="colored" />
                    <span>Watch Ep {guest.episodeNumber}</span>
                  </a>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* Guest Application / Nomination Card */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="rounded-3xl bg-gradient-to-tr from-[#7C3AED] via-purple-700 to-indigo-900 text-white p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
            <div className="max-w-2xl relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/20 text-offrecord-lime mb-4">
                <UserPlus className="w-3.5 h-3.5" />
                <span>Guest Nominations Open</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4 leading-tight">
                Know Someone with an Unfiltered Story?
              </h2>

              <p className="text-base text-purple-100 leading-relaxed mb-8">
                We are always scouting for inspiring creators, grassroots heroes, artists, and entrepreneurs who aren't afraid to speak without a PR script. Pitch yourself or nominate someone you admire.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime"
                >
                  <span>Nominate a Guest</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <a
                  href="https://wa.me/918141112088?text=Hi%20Lalit,%20I%20want%20to%20nominate%20a%20guest%20for%20Unscripted%20Podcast"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
                >
                  <span>WhatsApp Pitch</span>
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default GuestsPage;
