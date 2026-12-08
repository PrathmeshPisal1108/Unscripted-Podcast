import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Play, Clock, Eye, Sparkles, ArrowUpRight, Flame, Video, ExternalLink } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import YouTubeIcon from '../components/common/YouTubeIcon';

/* ── 100% Official Full Episodes from YouTube Channel @lalitcrock7203 ── */
const officialFullEpisodes = [
  {
    id: 'EGq-lVf0JkU',
    epNumber: '#26',
    guest: 'Punit Super Star & Samay Raina',
    role: "India's Got Latent S2 Star & Comedian",
    title: "India's Got Latent S2 New & Last EPISODE - Punit Super Star Samay Raina, Krushna, Huma Qureshi",
    description: "The viral cultural collision of the year. Punit Super Star and Samay Raina unpack reality comedy, viral fame, and internet madness.",
    youtubeUrl: 'https://www.youtube.com/watch?v=EGq-lVf0JkU',
    videoId: 'EGq-lVf0JkU',
    thumbnail: 'https://i.ytimg.com/vi/EGq-lVf0JkU/hqdefault.jpg',
    duration: '52 min',
    views: '450K+ Views',
    badge: 'Trending Episode',
    category: 'Viral Culture',
    tags: ['SamayRaina', 'PuneetSuperstar', 'Comedy']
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
    category: 'Arts & Culture',
    tags: ['Sketch', 'Ramayana', 'Artistry']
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
    category: 'Bollywood Uncut',
    tags: ['Bollywood', 'Controversy', 'Truth']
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
    category: 'Reality TV & Dance',
    tags: ['BiggBoss', 'Dance', 'Wildcard']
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
    category: 'Garba & Music',
    tags: ['Navratri', 'Garba', 'Vadodara']
  },
  {
    id: 'CP7kfMR6vc0',
    epNumber: '#21',
    guest: 'Manmohan Ganpati Mandal',
    role: 'Vadodara Cultural Organizers',
    title: '₹1 CRORE FUNDING! 😱 Vadodara Na Maharaja 🙏 Manmohan Ganpati 2026 | Special Podcast 1CR FOND',
    description: 'Exclusive backstage story of how Vadodara na Maharaja built one of India’s most monumental Ganesh Mahotsav celebrations.',
    youtubeUrl: 'https://www.youtube.com/watch?v=CP7kfMR6vc0',
    videoId: 'CP7kfMR6vc0',
    thumbnail: 'https://i.ytimg.com/vi/CP7kfMR6vc0/hqdefault.jpg',
    duration: '51 min',
    views: '260K+ Views',
    badge: 'Cultural Special',
    category: 'Arts & Culture',
    tags: ['Ganpati', 'Vadodara', 'Festival']
  },
  {
    id: 'zyOibWT51fs',
    epNumber: '#20',
    guest: 'Chetan Salunkhe',
    role: 'Dance Plus 4 Champion',
    title: 'Dance Plus 4 ka Winner Ne Podcast Beech Mein Chhod Diya? 😳 Sach Kya Hai? Chetan Salunkhe',
    description: 'National reality sensation Chetan Salunkhe opens up about life post Dance Plus 4 victory, financial realities, rumors, and unstoppable dedication.',
    youtubeUrl: 'https://www.youtube.com/watch?v=zyOibWT51fs',
    videoId: 'zyOibWT51fs',
    thumbnail: 'https://i.ytimg.com/vi/zyOibWT51fs/hqdefault.jpg',
    duration: '45 min',
    views: '520K+ Views',
    badge: 'Fan Favorite',
    category: 'Reality TV & Dance',
    tags: ['DancePlus', 'Popping', 'Champion']
  },
  {
    id: 'CZ1V86-23hs',
    epNumber: '#19',
    guest: 'Sudaksh Darji',
    role: 'Digital Creator & DJ',
    title: 'Sudaksh Podcast – Real Baatein, Real Power | No Filter | Unscripted Talks | Vadodara',
    description: 'Surat’s viral creator sensation Sudaksh breaks down viral memes, handling online trolls, personal hardships, and self-made independence.',
    youtubeUrl: 'https://www.youtube.com/watch?v=CZ1V86-23hs',
    videoId: 'CZ1V86-23hs',
    thumbnail: 'https://i.ytimg.com/vi/CZ1V86-23hs/hqdefault.jpg',
    duration: '54 min',
    views: '240K+ Views',
    badge: 'Uncut Talk',
    category: 'Viral Culture',
    tags: ['Surat', 'Creator', 'DJ']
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
    category: 'Viral Culture',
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
    category: 'Viral Culture',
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
    category: 'Bollywood Uncut',
    badge: 'Viral Clip',
    duration: '0:38'
  },
  {
    id: 'y14EkQXLsiU',
    title: 'CarryMinati ka come back ? #carryminati #puneetsuperstar',
    guest: 'Creator Scene',
    views: '730K+ Views',
    youtubeUrl: 'https://www.youtube.com/shorts/y14EkQXLsiU',
    thumbnail: 'https://i.ytimg.com/vi/y14EkQXLsiU/hqdefault.jpg',
    category: 'Viral Culture',
    badge: 'YouTube Scene',
    duration: '0:52'
  },
  {
    id: 'mghig0ntZxo',
    title: 'Zam Zam Brother ?? #zamzam #Brother #zamzambrother',
    guest: 'Zam Zam Brother',
    views: '430K+ Views',
    youtubeUrl: 'https://www.youtube.com/shorts/mghig0ntZxo',
    thumbnail: 'https://i.ytimg.com/vi/mghig0ntZxo/hqdefault.jpg',
    category: 'Arts & Culture',
    badge: 'Street Culture',
    duration: '0:42'
  },
  {
    id: 'E2j9ajwrhNo',
    title: 'Personal favourite Sketch konsa hai? | Mr. Kalakar',
    guest: 'Mr. Kalakar',
    views: '510K+ Views',
    youtubeUrl: 'https://www.youtube.com/shorts/E2j9ajwrhNo',
    thumbnail: 'https://i.ytimg.com/vi/E2j9ajwrhNo/hqdefault.jpg',
    category: 'Arts & Culture',
    badge: 'Art Sketch',
    duration: '0:40'
  },
  {
    id: 'BfjtYIvbOxk',
    title: 'Sushila kinner #sushila #kinner #sushilakinnar',
    guest: 'Sushila Kinner',
    views: '670K+ Views',
    youtubeUrl: 'https://www.youtube.com/shorts/BfjtYIvbOxk',
    thumbnail: 'https://i.ytimg.com/vi/BfjtYIvbOxk/hqdefault.jpg',
    category: 'Arts & Culture',
    badge: 'Real Story',
    duration: '0:48'
  },
  {
    id: 'zwix-cmTr_s',
    title: 'Aapki Shaadi ho Chuki hai? Uncut Studio Banter',
    guest: 'Lalit & Guests',
    views: '380K+ Views',
    youtubeUrl: 'https://www.youtube.com/shorts/zwix-cmTr_s',
    thumbnail: 'https://i.ytimg.com/vi/zwix-cmTr_s/hqdefault.jpg',
    category: 'Viral Culture',
    badge: 'Fun Banter',
    duration: '0:35'
  }
];

const categories = ['All', 'Viral Culture', 'Arts & Culture', 'Bollywood Uncut', 'Reality TV & Dance', 'Garba & Music'];

const EpisodesPage = () => {
  const [formatFilter, setFormatFilter] = useState('all'); // 'all', 'episodes', 'shorts'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtered Full Episodes
  const filteredEpisodes = useMemo(() => {
    return officialFullEpisodes.filter((ep) => {
      const matchesCategory = selectedCategory === 'All' || ep.category === selectedCategory;
      const matchesSearch =
        ep.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ep.guest.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ep.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ep.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  // Filtered Shorts
  const filteredShorts = useMemo(() => {
    return officialYouTubeShorts.filter((short) => {
      const matchesCategory = selectedCategory === 'All' || short.category === selectedCategory;
      const matchesSearch =
        short.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        short.guest.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="relative min-h-screen bg-[#F5F7EC] text-[#0C1126]">
      <Navbar />

      <main className="pt-24 sm:pt-28 md:pt-32 pb-20 overflow-x-hidden">
        
        {/* Page Hero Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-700 mb-4">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-[#4E5161]">Episodes & Shorts Archive</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-black/10">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#0C1126] bg-white border border-black/10 shadow-sm mb-4">
                <Sparkles className="w-3.5 h-3.5 text-purple-700" />
                <span>Official YouTube Channel @lalitcrock7203</span>
              </div>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#0C1126] leading-tight">
                Official Episodes &{' '}
                <span className="italic-accent font-serif font-normal text-purple-700">
                  YouTube Shorts
                </span>
              </h1>
            </div>

            <p className="text-sm sm:text-base text-[#4E5161] max-w-md">
              Stream full-length uncut podcasts or binge viral shorts with official thumbnails. Click any video to open and watch on YouTube.
            </p>
          </div>
        </section>

        {/* Toolbar: Format Toggle + Search + Category Pills */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Format Toggle: All / Full Episodes / Shorts */}
            <div className="flex items-center gap-2 p-1.5 rounded-full bg-white border border-black/10 shadow-sm w-full md:w-auto overflow-x-auto">
              <button
                type="button"
                onClick={() => setFormatFilter('all')}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  formatFilter === 'all'
                    ? 'bg-[#0C1126] text-white shadow-sm'
                    : 'text-[#3B4056] hover:text-[#0C1126]'
                }`}
              >
                All Videos ({officialFullEpisodes.length + officialYouTubeShorts.length})
              </button>

              <button
                type="button"
                onClick={() => setFormatFilter('episodes')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  formatFilter === 'episodes'
                    ? 'bg-[#0C1126] text-white shadow-sm'
                    : 'text-[#3B4056] hover:text-[#0C1126]'
                }`}
              >
                <Video className="w-3.5 h-3.5" />
                <span>Full Episodes ({officialFullEpisodes.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setFormatFilter('shorts')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  formatFilter === 'shorts'
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'text-[#3B4056] hover:text-[#0C1126]'
                }`}
              >
                <Flame className="w-3.5 h-3.5 fill-current" />
                <span>YouTube Shorts ({officialYouTubeShorts.length})</span>
              </button>
            </div>

            {/* Live Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4E5161]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search episode, guest, or short..."
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white border border-black/10 text-xs sm:text-sm font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent shadow-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-700 font-bold"
                >
                  Clear
                </button>
              )}
            </div>

          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#0C1126] text-white shadow-sm'
                    : 'bg-white text-[#3B4056] border border-black/10 hover:bg-black/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* SECTION 1: FULL LENGTH YOUTUBE EPISODES */}
        {(formatFilter === 'all' || formatFilter === 'episodes') && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
            <div className="flex items-center justify-between mb-8 pb-3 border-b border-black/10">
              <div className="flex items-center gap-2">
                <Video className="w-5 h-5 text-purple-700" />
                <h2 className="text-xl sm:text-2xl font-black text-[#0C1126]">
                  Full-Length Uncut Episodes
                </h2>
              </div>
              <span className="text-xs font-bold text-gray-500">
                {filteredEpisodes.length} Episodes
              </span>
            </div>

            {filteredEpisodes.length === 0 ? (
              <p className="text-sm text-gray-500 py-8 text-center bg-white rounded-3xl">No full episodes match your search.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 perspective-1000">
                {filteredEpisodes.map((ep, idx) => (
                  <motion.div
                    key={ep.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="group rounded-3xl bg-white border border-black/10 hover:border-purple-300 shadow-sm hover:shadow-xl card-3d-hover overflow-hidden flex flex-col justify-between h-full transition-all duration-300"
                  >
                    <div>
                      {/* Consistent 16:9 Aspect Ratio Video Thumbnail */}
                      <div className="relative overflow-hidden bg-slate-950 aspect-video w-full">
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

                        {/* Direct YouTube Watch Click */}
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

                      {/* Episode Title, Guest Name & Spacing */}
                      <div className="p-5 sm:p-6">
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 font-bold uppercase tracking-wider text-[10px] border border-purple-100 truncate">
                            {ep.guest}
                          </span>
                          <span className="text-[10px] font-semibold text-[#4E5161] flex items-center gap-1 flex-shrink-0">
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
                          <h3 className="font-sans font-bold text-base sm:text-lg text-[#0C1126] group-hover:text-purple-700 transition-colors duration-200 mb-2 line-clamp-2 min-h-[3.25rem] leading-snug">
                            {ep.title}
                          </h3>
                        </a>

                        <p className="text-xs text-[#4E5161] line-clamp-2 leading-relaxed mb-4">
                          {ep.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {ep.tags?.map((t) => (
                            <span key={t} className="text-[9px] px-2 py-0.5 rounded-full bg-slate-100 text-[#3B4056] font-semibold">
                              #{t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer Action Button */}
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-black/5 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-gray-500 truncate">{ep.role}</span>

                      <a
                        href={ep.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime border border-black/10 flex-shrink-0"
                      >
                        <YouTubeIcon className="w-3.5 h-3.5" variant="colored" />
                        <span>Watch on YouTube</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                  </motion.div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* SECTION 2: OFFICIAL YOUTUBE SHORTS */}
        {(formatFilter === 'all' || formatFilter === 'shorts') && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
            <div className="flex items-center justify-between mb-8 pb-3 border-b border-black/10">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-red-600 fill-red-600" />
                <h2 className="text-xl sm:text-2xl font-black text-[#0C1126]">
                  Official YouTube Shorts ({filteredShorts.length})
                </h2>
              </div>
              <a
                href="https://www.youtube.com/@lalitcrock7203/shorts"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1"
              >
                <span>Channel Shorts Tab</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {filteredShorts.length === 0 ? (
              <p className="text-sm text-gray-500 py-8 text-center bg-white rounded-3xl">No shorts match your search.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {filteredShorts.map((short) => (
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

                      {/* Header Badges */}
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

                      {/* Bottom Title & Views */}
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
                        <span>Watch on YouTube</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Subscribe & Channel Links */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#0C1126] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-offrecord-lime mb-2 block">
                Official YouTube Channel
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
                Subscribe to Unscripted by Lalit
              </h2>
              <p className="text-sm text-gray-400 mt-2 max-w-xl">
                Get full uncut weekly episodes, guest podcasts, and exclusive shorts directly in your YouTube feed.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.youtube.com/@lalitcrock7203?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime whitespace-nowrap"
              >
                <YouTubeIcon className="w-5 h-5" variant="colored" />
                <span>Subscribe on YouTube</span>
              </a>

              <a
                href="https://www.youtube.com/@lalitcrock7203"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors whitespace-nowrap"
              >
                <span>Visit Channel Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default EpisodesPage;
