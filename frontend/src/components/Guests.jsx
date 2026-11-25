import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, ArrowUpRight, Sparkles } from 'lucide-react';
import YouTubeIcon from './common/YouTubeIcon';

const guests = [
  {
    id: 'greeva-kansara',
    name: 'Greeva Kansara',
    designation: 'Actress & Comedian',
    bio: 'Widely beloved comedy sensation known for character portrayals like "Mangu". On Unscripted, she uncovers the real truths of Gujarati cinema and comedy fame.',
    image: 'https://i.ytimg.com/vi/_JG6yoo2hH8/hqdefault.jpg',
    videoId: '_JG6yoo2hH8',
    instagram: 'https://www.instagram.com/greevakansaraofficial/',
    instagramHandle: '@greevakansaraofficial',
    youtubeUrl: 'https://www.youtube.com/watch?v=_JG6yoo2hH8',
    specialty: 'Cinema & Comedy'
  },
  {
    id: 'sudaksh-darji',
    name: 'Sudaksh Darji',
    designation: 'Digital Creator & DJ',
    bio: 'Surat-based digital influencer, DJ, and creator with immense viral traction. Known for raw humor, authentic dialogue delivery, and relatable cultural content.',
    image: 'https://i.ytimg.com/vi/CZ1V86-23hs/hqdefault.jpg',
    videoId: 'CZ1V86-23hs',
    instagram: 'https://www.instagram.com/sudaksh_dj/',
    instagramHandle: '@sudaksh_dj',
    youtubeUrl: 'https://www.youtube.com/watch?v=CZ1V86-23hs',
    specialty: 'Viral Content'
  },
  {
    id: 'kairavi-buch',
    name: 'Kairavi Buch',
    designation: 'Folk & Garba Singer',
    bio: 'Iconic vocalist whose vibrant performances headline global Garba festivals. She speaks candidly with Lalit about vocal discipline, stage pressure, and heritage music.',
    image: 'https://i.ytimg.com/vi/hVHcBVSD66Y/maxresdefault.jpg',
    videoId: 'hVHcBVSD66Y',
    instagram: 'https://www.instagram.com/kairavibuch/',
    instagramHandle: '@kairavibuch',
    youtubeUrl: 'https://youtu.be/hVHcBVSD66Y?si=Fvyb3BLUfOWAoSuh',
    specialty: 'Folk & Devotional'
  },
  {
    id: 'chetan-salunkhe',
    name: 'Chetan Salunkhe',
    designation: 'Dance Plus 4 Champion',
    bio: 'Winner of Star Plus Dance Plus Season 4 under mentor Punit Pathak. A self-taught popping prodigy from Pune who defied poverty to conquer national television.',
    image: 'https://i.ytimg.com/vi/zyOibWT51fs/hqdefault.jpg',
    videoId: 'zyOibWT51fs',
    instagram: 'https://www.instagram.com/chetan_salunkhe_3931/',
    instagramHandle: '@chetan_salunkhe_3931',
    youtubeUrl: 'https://www.youtube.com/watch?v=zyOibWT51fs',
    specialty: 'Dance & Reality TV'
  }
];

const Guests = () => {
  return (
    <section id="guests" className="py-24 relative overflow-hidden bg-[#F5F7EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#0C1126] bg-white border border-black/10 shadow-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-700" /> Guest Lineup
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0C1126] leading-tight mb-4">
            The voices{' '}
            <span className="italic-accent text-purple-700 font-serif italic font-normal">
              behind
            </span>{' '}
            the stories.
          </h2>
          <p className="text-base sm:text-lg text-[#4E5161]">
            Visionaries, performers, and viral leaders who sat down with Lalit Parghi for unfiltered, unscripted discussions.
          </p>
        </div>

        {/* Guests Grid with 3D Depth */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 perspective-1000">
          {guests.map((g, idx) => (
            <motion.div
              key={g.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="group"
            >
              <div className="h-full flex flex-col rounded-3xl overflow-hidden bg-white border border-black/10 p-3.5 shadow-offrecord card-3d-hover">
                {/* Photo & Thumbnail Container with 16:9 Aspect Ratio (No CORS blocking) */}
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950 mb-4 shadow-inner group/thumb">
                  <img
                    src={g.image}
                    alt={g.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = `https://i.ytimg.com/vi/${g.videoId}/hqdefault.jpg`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-offrecord-lime text-black border border-black/10 shadow-sm">
                      {g.specialty}
                    </span>
                  </div>

                  {/* Watch Episode Quick Overlay with Official YouTube Icon */}
                  <a
                    href={g.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-full bg-black/80 hover:bg-red-600 text-white backdrop-blur-md shadow-md transition-all duration-300 flex items-center gap-1.5 text-[11px] font-bold"
                    title="Watch episode on YouTube"
                  >
                    <YouTubeIcon className="w-3.5 h-3.5" variant="white" />
                    <span>Watch</span>
                  </a>
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between px-2 pb-2">
                  <div>
                    <h3 className="font-sans font-bold text-lg text-[#0C1126] group-hover:text-purple-700 transition-colors mb-0.5 leading-snug">
                      {g.name}
                    </h3>
                    <p className="text-xs font-semibold text-purple-700 mb-2">
                      {g.designation}
                    </p>
                    <p className="text-xs text-[#4E5161] line-clamp-3 leading-relaxed mb-4">
                      {g.bio}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-black/5 flex items-center justify-between text-xs">
                    <a
                      href={g.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-pink-600 font-bold hover:underline"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      <span>{g.instagramHandle}</span>
                    </a>
                    <a
                      href={g.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0C1126] font-bold inline-flex items-center gap-1 hover:text-purple-700"
                    >
                      <span>Episode</span>
                      <ArrowUpRight className="w-3 h-3 text-purple-700" />
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Guests CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/guests"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime border border-black/10"
          >
            <span>Meet All Featured Guests</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Guests;
