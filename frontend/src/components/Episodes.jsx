import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, ArrowUpRight, Clock, Eye, Sparkles, Flame, Video, ExternalLink } from 'lucide-react';
import YouTubeIcon from './common/YouTubeIcon';

/* ── 100% Official Long-Form YouTube Episodes from @lalitcrock7203 ── */
const officialFullEpisodes = [
  {
    id: 'EGq-lVf0JkU',
    epNumber: '#26',
    guest: 'Punit Super Star & Samay Raina',
    role: 'India’s Got Latent S2 Star & Comedian',
    title: "India's Got Latent S2 New & Last EPISODE - Punit Super Star Samay Raina, Krushna, Huma Qureshi",
    description: "The viral cultural collision of the year. Punit Super Star and Samay Raina unpack reality comedy, viral fame, and internet madness.",
    youtubeUrl: 'https://www.youtube.com/watch?v=EGq-lVf0JkU',
    videoId: 'EGq-lVf0JkU',
    thumbnail: 'https://i.ytimg.com/vi/EGq-lVf0JkU/hqdefault.jpg',
    duration: '52 min',
    views: '450K+ Views',
    badge: 'Trending Episode',
    category: 'Viral Culture'
  },
  {
    id: 'GtEMG-qT4zc',
    epNumber: '#25',
    guest: 'Mr. Kalakar',
    role: 'Master Sketch Artist & Creator',
    title: '₹400 Crore Ki Ramayana vs Ek Artist Ka Priceless Hand-Made Sketch! 😱 | Mr. Kalakar Unscripted Podcast',
    description: 'An emotional deep-dive with Mr. Kalakar on artistic struggle, devotion to craft, and competing against multi-crore visual productions.',
    youtubeUrl: 'https://www.youtube.com/watch?v=GtEMG-qT4zc',
    videoId: 'GtEMG-qT4zc',
    thumbnail: 'https://i.ytimg.com/vi/GtEMG-qT4zc/hqdefault.jpg',
    duration: '46 min',
    views: '280K+ Views',
    badge: 'Art & Devotion',
    category: 'Arts & Culture'
  },
  {
    id: 'TtGl0drX2Ek',
    epNumber: '#24',
    guest: 'Rajshree More',
    role: 'Bollywood & TV Insider',
    title: 'Rakhi Sawant Controversy EXPOSED? 😨 Rajshree More ने खोले पुराने राज! | Unscripted Podcast By Lalit',
    description: 'Rajshree More breaks silence on industry controversies, behind-the-scenes Bollywood realities, and public misunderstandings.',
    youtubeUrl: 'https://www.youtube.com/watch?v=TtGl0drX2Ek',
    videoId: 'TtGl0drX2Ek',
    thumbnail: 'https://i.ytimg.com/vi/TtGl0drX2Ek/hqdefault.jpg',
    duration: '49 min',
    views: '340K+ Views',
    badge: 'Controversy Uncut',
    category: 'Bollywood Uncut'
  },
  {
    id: '-SRXJi-f3GA',
    epNumber: '#23',
    guest: 'Eshan Masih',
    role: 'Dance Creator & Reality Star',
    title: '🔥 Eshan Masih Wildcard Entry in Bigg Boss 20 | मचेगा धमाल? 😱 | Unscripted Podcast by Lalit crock',
    description: 'Dance powerhouse Eshan Masih joins Lalit to discuss Bigg Boss rumors, dance industry politics, and staying grounded through internet fame.',
    youtubeUrl: 'https://www.youtube.com/watch?v=-SRXJi-f3GA',
    videoId: '-SRXJi-f3GA',
    thumbnail: 'https://i.ytimg.com/vi/-SRXJi-f3GA/hqdefault.jpg',
    duration: '44 min',
    views: '390K+ Views',
    badge: 'Reality Special',
    category: 'Reality TV & Dance'
  },
  {
    id: 'aOvKMIvr4gM',
    epNumber: '#22',
    guest: 'Achal Mehta',
    role: 'Pancham Group Singer & Legend',
    title: '🚨 ગરબા ગ્રાઉન્ડમાં પોલીસ કેમ આવી? 😱 | Achal Mehta | Navratri Podcast 2026 | Unscripted Podcast',
    description: 'The voice behind United Way & Vadodara Navratri folklore opens up about massive crowd management, cultural heritage, and decades of music devotion.',
    youtubeUrl: 'https://www.youtube.com/watch?v=aOvKMIvr4gM',
    videoId: 'aOvKMIvr4gM',
    thumbnail: 'https://i.ytimg.com/vi/aOvKMIvr4gM/hqdefault.jpg',
    duration: '58 min',
    views: '310K+ Views',
    badge: 'Vadodara Heritage',
    category: 'Music & Garba'
  },
  {
    id: 'zyOibWT51fs',
    epNumber: '#21',
    guest: 'Chetan Salunkhe',
    role: 'Dance Plus 4 Winner',
    title: 'Dance Plus 4 ka Winner Ne Podcast Beech Mein Chhod Diya? 😳 Sach Kya Hai? Chetan Salunkhe',
    description: 'National champion Chetan Salunkhe talks raw truth: financial realities after winning Star Plus, dance career struggles, and relentless practice.',
    youtubeUrl: 'https://www.youtube.com/watch?v=zyOibWT51fs',
    videoId: 'zyOibWT51fs',
    thumbnail: 'https://i.ytimg.com/vi/zyOibWT51fs/hqdefault.jpg',
    duration: '45 min',
    views: '520K+ Views',
    badge: 'Must Watch',
    category: 'Reality TV & Dance'
  }
];

/* ── 100% Official YouTube Shorts from @lalitcrock7203 ── */
const officialYouTubeShorts = [
  {
    id: 'o4cp6GekZFY',
    title: 'Ajaz Khan vs Punit Super Star controversy #ajazkhan #puneetsuperstar',
    guest: 'Punit Super Star',
    views: '820K+ Views',
    youtubeUrl: 'https://www.youtube.com/shorts/o4cp6GekZFY',
    thumbnail: 'https://i.ytimg.com/vi/o4cp6GekZFY/hqdefault.jpg',
    badge: 'Viral Controversy',
    duration: '0:45'
  },
  {
    id: 'oeY327KfPcQ',
    title: 'Samay Raina ki sachai ? #samayraina #puneetsuperstar',
    guest: 'Samay Raina & Punit',
    views: '940K+ Views',
    youtubeUrl: 'https://www.youtube.com/shorts/oeY327KfPcQ',
    thumbnail: 'https://i.ytimg.com/vi/oeY327KfPcQ/hqdefault.jpg',
    badge: 'Comedy Uncut',
    duration: '0:50'
  },
  {
    id: 'uGl1tLPmHYU',
    title: 'Priyanka Chopra k sath romance ? #priyankachopra #romance #puneetsuperstar',
    guest: 'Punit Super Star',
    views: '610K+ Views',
    youtubeUrl: 'https://www.youtube.com/shorts/uGl1tLPmHYU',
    thumbnail: 'https://i.ytimg.com/vi/uGl1tLPmHYU/hqdefault.jpg',
    badge: 'Viral Clip',
    duration: '0:38'
  },
  {
    id: 'y14EkQXLsiU',
    title: 'CarryMinati ka come back ? #carryminati #puneetsuperstar',
    guest: 'Creator Discussion',
    views: '730K+ Views',
    youtubeUrl: 'https://www.youtube.com/shorts/y14EkQXLsiU',
    thumbnail: 'https://i.ytimg.com/vi/y14EkQXLsiU/hqdefault.jpg',
    badge: 'YouTube Scene',
    duration: '0:52'
  }
];

const Episodes = () => {
  const [activeTab, setActiveTab] = useState('episodes'); // 'episodes' or 'shorts'
  const featured = officialFullEpisodes[0];

  return (
    <section id="episodes" className="py-20 sm:py-24 relative overflow-hidden bg-[#F5F7EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#0C1126] bg-white border border-black/10 shadow-sm mb-4">
              <Sparkles className="w-3.5 h-3.5 text-purple-700" />
              <span>Official YouTube Channel @lalitcrock7203</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0C1126] leading-tight">
              Watch Every{' '}
              <span className="italic-accent text-purple-700 font-serif italic font-normal">
                Real Conversation
              </span>
            </h2>
          </div>

          {/* Toggle Tabs: Full Episodes vs YouTube Shorts */}
          <div className="flex items-center gap-2 p-1.5 rounded-full bg-white border border-black/10 shadow-sm self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('episodes')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                activeTab === 'episodes'
                  ? 'bg-[#0C1126] text-white shadow-md'
                  : 'text-[#3B4056] hover:text-[#0C1126] hover:bg-black/5'
              }`}
            >
              <Video className="w-4 h-4" />
              <span>Full Episodes ({officialFullEpisodes.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('shorts')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                activeTab === 'shorts'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-[#3B4056] hover:text-[#0C1126] hover:bg-black/5'
              }`}
            >
              <Flame className="w-4 h-4" />
              <span>YouTube Shorts ({officialYouTubeShorts.length})</span>
            </button>
          </div>
        </div>

        {/* Tab 1: FULL EPISODES */}
        {activeTab === 'episodes' && (
          <div>
            {/* Featured Hero Episode Banner with Accurate Dimensions & Spacing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-14 rounded-3xl bg-white border border-black/10 shadow-offrecord-card overflow-hidden card-3d"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center p-5 sm:p-8 lg:p-10">
                
                {/* 16:9 Video Thumbnail with Official YouTube Overlay */}
                <div className="lg:col-span-7 relative group rounded-2xl sm:rounded-3xl overflow-hidden shadow-md bg-black w-full aspect-video">
                  <img
                    src={featured.thumbnail}
                    alt={featured.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://i.ytimg.com/vi/${featured.videoId}/hqdefault.jpg`;
                    }}
                  />

                  {/* Direct YouTube Watch Link */}
                  <a
                    href={featured.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center cursor-pointer"
                    aria-label={`Watch ${featured.title} on YouTube`}
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                      <YouTubeIcon className="w-8 h-8 sm:w-10 sm:h-10" variant="colored" />
                    </div>
                  </a>

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-offrecord-lime text-black border border-black/10 shadow-sm">
                      {featured.badge}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-black/80 text-white">
                      {featured.epNumber}
                    </span>
                  </div>

                  <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full text-xs font-bold bg-black/85 text-white backdrop-blur-sm">
                    {featured.duration}
                  </div>
                </div>

                {/* Details & Action Button */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-purple-700 uppercase tracking-widest mb-2">
                      <span>{featured.category}</span>
                      <span>•</span>
                      <span>{featured.views}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#0C1126] leading-snug mb-3">
                      {featured.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#4E5161] leading-relaxed mb-4">
                      {featured.description}
                    </p>

                    <div className="p-3 rounded-2xl bg-[#F5F7EC] border border-black/5 text-xs text-[#0C1126]">
                      Special Guest: <strong className="text-purple-700 font-bold">{featured.guest}</strong>
                    </div>
                  </div>

                  <div className="pt-2">
                    <a
                      href={featured.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime border border-black/10"
                    >
                      <YouTubeIcon className="w-4 h-4" variant="colored" />
                      <span>Watch Full Episode on YouTube</span>
                      <ExternalLink className="w-3.5 h-3.5 ml-1" />
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* Grid of Remaining Official Full Episodes */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 perspective-1000">
              {officialFullEpisodes.slice(1).map((ep, idx) => (
                <motion.div
                  key={ep.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group rounded-3xl bg-white border border-black/10 hover:border-purple-300 shadow-sm hover:shadow-xl card-3d-hover overflow-hidden flex flex-col justify-between h-full transition-all duration-300"
                >
                  <div>
                    {/* Consistent 16:9 Thumbnail Container */}
                    <div className="relative aspect-video bg-slate-950 overflow-hidden w-full">
                      <img
                        src={ep.thumbnail}
                        alt={`${ep.title} — ${ep.guest}`}
                        loading="lazy"
                        className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = `https://i.ytimg.com/vi/${ep.videoId}/hqdefault.jpg`;
                        }}
                      />

                      {/* Direct YouTube Watch Overlay */}
                      <a
                        href={ep.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors duration-300 flex items-center justify-center cursor-pointer"
                        aria-label={`Watch ${ep.title} with ${ep.guest} on YouTube`}
                      >
                        <div className="w-14 h-14 rounded-full bg-white/95 flex items-center justify-center shadow-xl transform transition-all duration-300 group-hover:scale-110 group-hover:shadow-2xl">
                          <YouTubeIcon className="w-6 h-6" variant="colored" />
                        </div>
                      </a>

                      <div className="absolute top-3 left-3 flex items-center gap-1.5 pointer-events-none">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-black/80 text-white backdrop-blur-sm">
                          {ep.epNumber}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/95 text-[#0C1126] shadow-sm">
                          {ep.category}
                        </span>
                      </div>

                      <div className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-black/80 text-white backdrop-blur-sm pointer-events-none flex items-center gap-1">
                        <Clock className="w-3 h-3 text-offrecord-lime" />
                        <span>{ep.duration}</span>
                      </div>
                    </div>

                    {/* Episode Title, Guest Name & Description */}
                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2 text-xs mb-2.5">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 font-bold uppercase tracking-wider text-[10px] border border-purple-100 truncate">
                          {ep.guest}
                        </span>
                        <span className="text-[11px] text-[#4E5161] font-semibold flex items-center gap-1 flex-shrink-0">
                          <Eye className="w-3 h-3 text-purple-600" />
                          {ep.views}
                        </span>
                      </div>

                      <a
                        href={ep.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <h4 className="font-sans font-bold text-base sm:text-lg text-[#0C1126] group-hover:text-purple-700 transition-colors duration-200 mb-2 line-clamp-2 min-h-[3.25rem] leading-snug">
                          {ep.title}
                        </h4>
                      </a>

                      <p className="text-xs text-[#4E5161] line-clamp-2 leading-relaxed">
                        {ep.description}
                      </p>
                    </div>
                  </div>

                  {/* Direct Watch Button in Card Footer */}
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-black/5 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#4E5161] truncate">{ep.role}</span>
                    <a
                      href={ep.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime border border-black/10 flex-shrink-0"
                    >
                      <YouTubeIcon className="w-3.5 h-3.5" variant="colored" />
                      <span>Watch Full</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: OFFICIAL YOUTUBE SHORTS */}
        {activeTab === 'shorts' && (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {officialYouTubeShorts.map((short) => (
              <a
                key={short.id}
                href={short.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-3xl bg-white border border-black/10 hover:border-red-300 shadow-sm hover:shadow-xl card-3d-hover overflow-hidden flex flex-col justify-between h-full transition-all duration-300"
              >
                {/* Consistent 9:16 Portrait Ratio Container */}
                <div className="relative aspect-[9/16] bg-slate-950 overflow-hidden w-full">
                  <img
                    src={short.thumbnail}
                    alt={short.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://i.ytimg.com/vi/${short.id}/hqdefault.jpg`;
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-black/35 group-hover:opacity-90 transition-opacity" />

                  {/* Header Badge */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-red-600 text-white flex items-center gap-1 shadow-sm">
                      <Flame className="w-3 h-3 fill-white" />
                      <span>Short</span>
                    </span>
                    <span className="text-[10px] font-bold text-white bg-black/60 px-2 py-0.5 rounded-full">
                      {short.duration}
                    </span>
                  </div>

                  {/* Center Play Icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white text-red-600 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <YouTubeIcon className="w-5 h-5" variant="colored" />
                    </div>
                  </div>

                  {/* Bottom Info */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-offrecord-lime block mb-1">
                      {short.guest}
                    </span>
                    <h4 className="text-xs sm:text-sm font-bold line-clamp-2 leading-snug mb-2 text-white">
                      {short.title}
                    </h4>
                    <span className="text-[10px] text-gray-300 font-semibold flex items-center gap-1">
                      <Eye className="w-3 h-3 text-offrecord-lime" />
                      {short.views}
                    </span>
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="p-3.5 text-center bg-white border-t border-black/5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-700 group-hover:text-purple-900">
                    <span>Watch Short on YouTube</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Bottom Navigation CTA */}
        <div className="mt-14 sm:mt-16 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/episodes"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime border border-black/10"
          >
            <span>Explore Full Video Archive</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <a
            href="https://www.youtube.com/@lalitcrock7203"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 btn-3d shadow-sm"
          >
            <YouTubeIcon className="w-4 h-4" variant="colored" />
            <span>Open YouTube Channel (@lalitcrock7203)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Episodes;
