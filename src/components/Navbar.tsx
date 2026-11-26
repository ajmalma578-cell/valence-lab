import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { VALENCE_INSTAGRAM_DM_URL } from '../data/valenceData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollYRef = useRef<number>(0);
  const tickingRef = useRef<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    lastScrollYRef.current = window.scrollY;

    const updateNavbarVisibility = () => {
      const currentY = Math.max(0, window.scrollY);
      const prevY = lastScrollYRef.current;
      const delta = currentY - prevY;

      if (mobileMenuOpen || currentY <= 48) {
        setIsHidden(false);
        lastScrollYRef.current = currentY;
      } else if (delta > 6) {
        setIsHidden(true);
        lastScrollYRef.current = currentY;
      } else if (delta < -6) {
        setIsHidden(false);
        lastScrollYRef.current = currentY;
      }

      tickingRef.current = false;
    };

    const handleScroll = () => {
      if (!tickingRef.current) {
        tickingRef.current = true;
        window.requestAnimationFrame(updateNavbarVisibility);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setIsHidden(false);
    onNavigate(id);
  };

  const shouldHide = isHidden && !mobileMenuOpen;

  return (
    <header
      data-nav-hidden={shouldHide ? 'true' : 'false'}
      onFocus={() => setIsHidden(false)}
      className={`sticky top-0 z-50 w-full bg-[#FAF9F8]/95 backdrop-blur-md border-b border-[#EAEAEA] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        shouldHide ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Official VALENCE LAB logo brandmark & wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-[#111111] hover:text-[#1557F5] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1557F5] group"
        >
          <img
            src="/assets/aistudio/image_b1fd9c43.png"
            alt="VALENCE LAB Logo"
            className="w-8 h-8 rounded-lg object-contain bg-black shadow-xs transition-transform duration-200 group-hover:scale-105"
          />
          <span>VALENCE LAB</span>
        </a>

        {/* Zone 2: 5 clean single-line text navigation links with animated electric-blue underline */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#111111]/80"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 hover:text-[#1557F5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1557F5] ${
                  isActive ? 'text-[#1557F5] font-semibold' : 'text-[#111111]/80'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    className="absolute left-0 bottom-0 h-[2px] w-full bg-[#1557F5]"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (+ mobile menu toggle on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={VALENCE_INSTAGRAM_DM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-wider text-white bg-[#1557F5] rounded-none hover:bg-[#111111] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557F5]"
          >
            LET&apos;S TALK
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center w-11 h-11 rounded-none border border-[#EAEAEA] bg-white text-[#111111] hover:border-[#1557F5] hover:text-[#1557F5] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#EAEAEA] bg-white px-6 py-5 space-y-3"
        >
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`px-3 py-2.5 rounded-none text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1557F5]/10 text-[#1557F5] font-semibold'
                      : 'text-[#111111] hover:bg-[#FAF9F8]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
          <div className="pt-2 border-t border-[#EAEAEA]">
            <a
              href={VALENCE_INSTAGRAM_DM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-bold tracking-wider text-white bg-[#1557F5] rounded-none hover:bg-[#111111] transition-colors"
            >
              LET&apos;S TALK
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
