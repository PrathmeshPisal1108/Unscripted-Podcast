import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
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
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Track scroll state and smooth scroll progress indicator
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 20);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open, support Escape key & desktop resize
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  // Logo click: redirect to homepage and smooth scroll to top
  const handleLogoClick = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Nav item click: smooth scroll to top if already on route, or close mobile drawer
  const handleNavClick = (path) => {
    setMobileMenuOpen(false);
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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
            
            {/* Brand Logo & Title — Redirects to Homepage */}
            <Link
              to="/"
              onClick={handleLogoClick}
              className="flex items-center gap-2.5 sm:gap-3.5 group focus:outline-none flex-shrink-0 cursor-pointer"
              aria-label="Go to Unscripted by Lalit Homepage"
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

            {/* Desktop Navigation Links — Animated Active Indicator */}
            <nav
              aria-label="Main Navigation"
              className="hidden lg:flex items-center gap-1 xl:gap-1.5 bg-white/90 backdrop-blur-md px-2.5 xl:px-3 py-1.5 rounded-full border border-indigo-200/60 shadow-md shadow-indigo-500/5"
            >
              {navLinks.map((link) => {
                const isActive =
                  link.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(link.path);

                return (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    end={link.path === '/'}
                    onClick={() => handleNavClick(link.path)}
                    className={`relative px-3.5 xl:px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors duration-200 flex items-center gap-1.5 ${
                      isActive
                        ? 'text-white'
                        : 'text-[#3B4056] hover:text-[#0C1126] hover:bg-black/5'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#0C1126] shadow-sm -z-10"
                      />
                    )}
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-offrecord-lime flex-shrink-0" />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </NavLink>
                );
              })}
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
                onClick={() => handleNavClick('/sponsors')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime border border-black/10"
              >
                <span>Partner</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Toggle Button */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="p-2 sm:p-2.5 rounded-full bg-white/90 border border-indigo-200/60 text-[#0C1126] hover:bg-white transition-all shadow-sm focus:outline-none active:scale-95"
                aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-red-600" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Smooth Scroll Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-indigo-200/30 overflow-hidden pointer-events-none">
          <div
            className="h-full bg-gradient-to-r from-purple-600 via-violet-500 to-offrecord-lime transition-[width] duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* Full-Screen Mobile Drawer with Smooth Slide Animation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 right-0 w-full max-w-xs sm:max-w-sm bg-gradient-to-b from-sky-50 via-violet-50 to-[#F5F7EC] border-l border-indigo-200/50 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Drawer Header */}
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-black/10 mb-6">
                  <Link
                    to="/"
                    onClick={handleLogoClick}
                    className="text-xs font-black uppercase tracking-widest text-purple-700 hover:text-[#0C1126] transition-colors"
                  >
                    Unscripted Podcast
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-full bg-white border border-black/10 text-gray-700 hover:bg-black/5 active:scale-95 transition-transform"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Routed Navigation Links with Active Indicator */}
                <nav className="flex flex-col gap-2" aria-label="Mobile Links">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.name}
                      to={link.path}
                      end={link.path === '/'}
                      onClick={() => handleNavClick(link.path)}
                      className={({ isActive }) =>
                        `px-4 py-3 rounded-2xl text-sm font-bold uppercase tracking-wider flex items-center justify-between transition-all ${
                          isActive
                            ? 'bg-[#0C1126] text-white shadow-md'
                            : 'text-[#3B4056] hover:bg-white hover:text-[#0C1126]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span className="flex items-center gap-2.5">
                            <span
                              className={`w-2 h-2 rounded-full transition-colors ${
                                isActive ? 'bg-offrecord-lime' : 'bg-transparent'
                              }`}
                            />
                            <span>{link.name}</span>
                          </span>
                          <ArrowUpRight className={`w-4 h-4 ${isActive ? 'text-offrecord-lime' : 'opacity-70'}`} />
                        </>
                      )}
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
                  className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold bg-white text-[#0C1126] border border-black/10 shadow-sm hover:bg-red-50 transition-colors"
                >
                  <YouTubeIcon className="w-4 h-4" variant="colored" />
                  <span>Subscribe on YouTube</span>
                </a>

                <Link
                  to="/sponsors"
                  onClick={() => handleNavClick('/sponsors')}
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

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
