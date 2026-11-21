import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Sparkles, Radio } from 'lucide-react';
import YouTubeIcon from './common/YouTubeIcon';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Episodes', path: '/episodes' },
  { name: 'Guests', path: '/guests' },
  { name: 'Sponsors', path: '/sponsors' },
  { name: 'FAQ', path: '/faq' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const handleLogoClick = () => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-gradient-to-r from-sky-100/95 via-violet-100/95 to-indigo-100/95 backdrop-blur-xl py-2.5 sm:py-3 border-b border-indigo-200/60 shadow-lg shadow-indigo-500/10'
            : 'bg-gradient-to-r from-sky-50/90 via-violet-50/90 to-indigo-50/90 backdrop-blur-md py-3 sm:py-5 border-b border-indigo-100/50 shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 sm:gap-6">
            
            {/* Single Brand Logo & Title with 3D Depth — Direct Render Home Page */}
            <Link
              to="/"
              onClick={handleLogoClick}
              className="flex items-center gap-2.5 sm:gap-3.5 group focus:outline-none flex-shrink-0 cursor-pointer"
              aria-label="Unscripted by Lalit Homepage"
            >
              <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full p-0.5 bg-gradient-to-tr from-purple-600 via-offrecord-lime to-sky-400 shadow-md shadow-purple-500/20 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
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
              
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="font-sans font-black text-base sm:text-lg lg:text-xl tracking-tight text-[#0C1126] group-hover:text-purple-700 transition-colors">
                    UNSCRIPTED
                  </span>
                  <span className="hidden xs:inline-flex text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-offrecord-lime text-black border border-black/10 shadow-sm">
                    PODCAST
                  </span>
                </div>
                <span className="text-[9px] sm:text-[10px] tracking-[0.22em] font-bold text-purple-700 uppercase">
                  BY LALIT PARGHI
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links — 3D Floating Pill Container */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2 bg-white/90 backdrop-blur-md px-3 xl:px-4 py-1.5 rounded-full border border-indigo-200/60 shadow-md shadow-indigo-500/5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `px-3.5 xl:px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                      isActive
                        ? 'bg-[#0C1126] text-white shadow-sm'
                        : 'text-[#3B4056] hover:text-[#0C1126] hover:bg-black/5'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Right Action Group: Desktop YouTube Badge + Sponsorship CTA */}
            <div className="hidden md:flex items-center gap-2.5 sm:gap-3 flex-shrink-0">
              <a
                href="https://www.youtube.com/@lalitcrock7203"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold bg-white text-[#0C1126] hover:bg-red-50 border border-black/10 shadow-sm hover:shadow transition-all duration-200 hover:-translate-y-0.5 group"
                title="Watch Unscripted on YouTube"
              >
                <YouTubeIcon className="w-4 h-4 flex-shrink-0" variant="colored" />
                <span className="hidden xl:inline group-hover:text-red-600 transition-colors">Watch on YouTube</span>
                <span className="xl:hidden group-hover:text-red-600 transition-colors">YouTube</span>
              </a>

              <Link
                to="/sponsors"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime border border-black/10"
              >
                <span>Partner</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Toggle Button (Single clean hamburger menu, no duplicate logos or cluttered badges) */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 sm:p-2.5 rounded-full bg-white/90 border border-indigo-200/60 text-[#0C1126] hover:bg-white transition-all shadow-sm focus:outline-none"
                aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-red-600" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Drawer with High-Quality 3D Animation — No Duplicate Logo */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden transition-opacity duration-300"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="fixed inset-y-0 right-0 w-full max-w-xs sm:max-w-sm bg-gradient-to-b from-sky-50 via-violet-50 to-[#F5F7EC] border-l border-indigo-200/50 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header without duplicate logo */}
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-black/10 mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-purple-700">
                  Menu Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-full bg-white border border-black/10 text-gray-700 hover:bg-black/5"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Routed Navigation Links */}
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    end={link.path === '/'}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={({ isActive }) =>
                      `px-4 py-3 rounded-2xl text-sm font-bold uppercase tracking-wider flex items-center justify-between transition-all ${
                        isActive
                          ? 'bg-[#0C1126] text-white shadow-md'
                          : 'text-[#3B4056] hover:bg-white hover:text-[#0C1126]'
                      }`
                    }
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-70" />
                  </NavLink>
                ))}
              </nav>
            </div>

            {/* Drawer Bottom Actions */}
            <div className="pt-6 border-t border-black/10 flex flex-col gap-3">
              <a
                href="https://www.youtube.com/@lalitcrock7203"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold bg-white text-[#0C1126] border border-black/10 shadow-sm"
              >
                <YouTubeIcon className="w-4 h-4" variant="colored" />
                <span>Subscribe on YouTube</span>
              </a>

              <Link
                to="/sponsors"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime btn-3d-lime border border-black/10 text-center"
              >
                <span>Partner With Us</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <div className="text-center pt-2">
                <span className="text-[10px] text-gray-500 font-medium tracking-wide">
                  Hosted by Lalit Parghi • Vadodara, Gujarat
                </span>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
