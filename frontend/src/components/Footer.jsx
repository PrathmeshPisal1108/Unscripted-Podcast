import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MessageSquare, ArrowUpRight, Radio, MapPin, Sparkles } from 'lucide-react';
import YouTubeIcon from './common/YouTubeIcon';

const Footer = () => {
  return (
    <footer className="border-t border-black/10 bg-[#EAEED7] text-[#3B4056] pt-16 pb-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-black/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-5">
            <Link to="/" className="flex items-center gap-3.5 mb-5 group">
              <div className="w-12 h-12 rounded-full overflow-hidden p-0.5 bg-gradient-to-tr from-purple-600 via-offrecord-lime to-sky-400 shadow-sm transition-transform duration-300 group-hover:scale-105">
                <img
                  src="/assets/logo.jpg"
                  alt="Unscripted by Lalit Logo"
                  className="w-full h-full object-cover rounded-full"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://yt3.googleusercontent.com/CndpU8u3uYZeZsJOGvQVfxngcuXzB2OdzxXg9fg2EdxvkCSe4Cy9XGFZrEraFPMH4CHWNdhrJw=s900-c-k-c0x00ffffff-no-rj';
                  }}
                />
              </div>
              <div>
                <span className="font-sans font-black text-xl tracking-tight text-[#0C1126] group-hover:text-purple-700 transition-colors">
                  UNSCRIPTED
                </span>
                <span className="block text-[11px] tracking-[0.25em] font-bold text-purple-700 uppercase">
                  BY LALIT PARGHI
                </span>
              </div>
            </Link>

            <p className="text-sm text-[#4E5161] leading-relaxed mb-6 max-w-sm">
              Helping people discover real stories, real emotions, and real conversations through impactful podcasts.
            </p>

            <p className="font-hindi text-base font-bold text-[#0C1126] mb-6">
              "जहाँ कलाकार अपनी असली कहानी बताते हैं।"
            </p>

            {/* Social Icons with Official YouTube Badge */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.youtube.com/@lalitcrock7203"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Channel"
                className="w-10 h-10 rounded-full bg-white border border-black/10 flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
                title="Unscripted YouTube Channel"
              >
                <YouTubeIcon className="w-4 h-4" variant="colored" />
              </a>

              <a
                href="https://www.instagram.com/unscripted_by_lalit/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Show Page"
                className="w-10 h-10 rounded-full bg-white border border-black/10 flex items-center justify-center text-pink-600 hover:bg-pink-600 hover:text-white transition-all shadow-sm"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href="https://www.instagram.com/lalitparghi95/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lalit Parghi Personal Instagram"
                className="w-10 h-10 rounded-full bg-white border border-black/10 flex items-center justify-center text-purple-700 hover:bg-purple-700 hover:text-white transition-all shadow-sm"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href="https://wa.me/918141112088"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Chat"
                className="w-10 h-10 rounded-full bg-white border border-black/10 flex items-center justify-center text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
              </a>

              <a
                href="mailto:unscriptedlalit@gmail.com?subject=Inquiry%20-%20Unscripted%20Podcast"
                aria-label="Email Host"
                className="w-10 h-10 rounded-full bg-white border border-black/10 flex items-center justify-center text-[#0C1126] hover:bg-[#0C1126] hover:text-white transition-all shadow-sm"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation to Full Pages */}
          <div className="lg:col-span-2">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-[#0C1126] mb-5">
              Explore Pages
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              <li>
                <Link to="/" className="hover:text-purple-700 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-purple-700 transition-colors">About Host & Show</Link>
              </li>
              <li>
                <Link to="/episodes" className="hover:text-purple-700 transition-colors">Episodes Archive</Link>
              </li>
              <li>
                <Link to="/guests" className="hover:text-purple-700 transition-colors">Guest Lineup</Link>
              </li>
              <li>
                <Link to="/sponsors" className="hover:text-purple-700 transition-colors">Brand Collaborations</Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-purple-700 transition-colors">FAQ</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-purple-700 transition-colors">Contact & Studio</Link>
              </li>
            </ul>
          </div>

          {/* Recent Episodes Direct Links */}
          <div className="lg:col-span-2">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-[#0C1126] mb-5">
              Top Episodes
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              <li>
                <a href="https://www.youtube.com/watch?v=_JG6yoo2hH8" target="_blank" rel="noopener noreferrer" className="hover:text-purple-700 transition-colors flex items-center gap-1">
                  <span>Greeva Kansara</span>
                  <ArrowUpRight className="w-3 h-3 text-purple-700" />
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/watch?v=CZ1V86-23hs" target="_blank" rel="noopener noreferrer" className="hover:text-purple-700 transition-colors flex items-center gap-1">
                  <span>Sudaksh Darji</span>
                  <ArrowUpRight className="w-3 h-3 text-purple-700" />
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/watch?v=cLjRwBZ_uus" target="_blank" rel="noopener noreferrer" className="hover:text-purple-700 transition-colors flex items-center gap-1">
                  <span>Kairavi Buch</span>
                  <ArrowUpRight className="w-3 h-3 text-purple-700" />
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/watch?v=zyOibWT51fs" target="_blank" rel="noopener noreferrer" className="hover:text-purple-700 transition-colors flex items-center gap-1">
                  <span>Chetan Salunkhe</span>
                  <ArrowUpRight className="w-3 h-3 text-purple-700" />
                </a>
              </li>
            </ul>
          </div>

          {/* Official Brand Collaborations Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-[#0C1126] mb-5">
              Official Partners
            </h4>
            <p className="text-xs text-[#4E5161] leading-relaxed mb-3">
              Proudly collaborating with Nach Gujarat, GentlemMen, Black Bagiraa, PCR TVS, and The Aura.
            </p>
            <Link
              to="/sponsors"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 hover:text-purple-900 group"
            >
              <span>View Brand Collaborations</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-[#4E5161]">
          <p>© {new Date().getFullYear()} Unscripted by Lalit. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-purple-700" /> Vadodara, Gujarat
            </span>
            <span>•</span>
            <span className="text-purple-700 font-bold">Host & Creator: Lalit Parghi</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
