import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Globe, Cpu, ShoppingBag, UserCheck, Search } from 'lucide-react';
import {
  MASCOT_HERO_IMAGE,
  SERVICES_DATA,
  ServiceItem,
  VALENCE_INSTAGRAM_DM_URL,
} from '../data/valenceData';
import { calculateCardTilt } from '../utils/validation';
import { useInteractive3D } from '../utils/useInteractive3D';
import { Cube3D, Ring3D, MiniBrowser3D } from './Floating3DDecor';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onSelectServiceDetail: (service: ServiceItem) => void;
}

const HERO_LEAD_WORDS =
  'Take your business online with a website that makes people stop and explore.'.split(' ');
const HERO_DESC_WORDS =
  'VALENCE LAB helps businesses and individuals establish a professional online presence through modern website development, customised ERP systems, e-commerce platforms, personal portfolio websites and SEO services.'.split(
    ' '
  );

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onSelectServiceDetail,
}) => {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [imgError, setImgError] = useState(false);
  const { enablePointer3D, prefersReducedMotion } = useInteractive3D();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enablePointer3D) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setTilt(calculateCardTilt(e.clientX, e.clientY, rect, 5));
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const getIcon = (iconName: ServiceItem['iconName']) => {
    switch (iconName) {
      case 'globe':
        return <Globe className="w-4 h-4 text-[#1557F5] shrink-0" />;
      case 'cpu':
        return <Cpu className="w-4 h-4 text-[#1557F5] shrink-0" />;
      case 'shopping-bag':
        return <ShoppingBag className="w-4 h-4 text-[#1557F5] shrink-0" />;
      case 'user-check':
        return <UserCheck className="w-4 h-4 text-[#1557F5] shrink-0" />;
      case 'search':
        return <Search className="w-4 h-4 text-[#1557F5] shrink-0" />;
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24 border-b border-[#EAEAEA]"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Main 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Poster-Inspired Oversized Typography & CTAs with Word-by-Word Reveal */}
          <div className="lg:col-span-7 space-y-8">
            {/* Mask-based Clip Reveal on Studio Eyebrow */}
            <div className="overflow-hidden">
              <motion.div
                initial={prefersReducedMotion ? false : { y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs font-semibold tracking-wider text-[#1557F5] uppercase"
              >
                VALENCE LAB · Digital Solutions Studio
              </motion.div>
            </div>

            {/* Mask-based Clip Reveal on Main Heading with Word-by-Word Reveal */}
            <h1 className="font-display font-extrabold tracking-tight text-[#111111] leading-[1.06] text-4xl sm:text-6xl lg:text-[4.25rem]">
              <span className="block overflow-hidden">
                <span className="inline-block overflow-hidden mr-[0.25em]">
                  <motion.span
                    className="inline-block"
                    initial={prefersReducedMotion ? false : { y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.52, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  >
                    NO
                  </motion.span>
                </span>
                <span className="inline-block overflow-hidden">
                  <motion.span
                    className="inline-block"
                    initial={prefersReducedMotion ? false : { y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.52, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  >
                    WEBSITE?
                  </motion.span>
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="inline-block overflow-hidden mt-2.5">
                  <motion.span
                    initial={prefersReducedMotion ? false : { y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.54, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block px-5 py-2 bg-[#1557F5] text-white rounded-2xl shadow-sm"
                  >
                    NO WAY!
                  </motion.span>
                </span>
              </span>
            </h1>

            {/* Word-by-Word Reveal with Smooth Upward Movement */}
            <p className="text-lg sm:text-xl text-[#111111]/80 max-w-xl leading-relaxed font-normal">
              {HERO_LEAD_WORDS.map((word, idx) => (
                <span key={idx} className="inline-block overflow-hidden mr-[0.26em]">
                  <motion.span
                    className="inline-block"
                    initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.38,
                      delay: prefersReducedMotion ? 0 : 0.28 + idx * 0.022,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </p>

            {/* Supporting Paragraph with Word-by-Word Upward Movement */}
            <p className="text-sm sm:text-base text-[#111111]/65 max-w-xl leading-relaxed">
              {HERO_DESC_WORDS.map((word, idx) => (
                <span key={idx} className="inline-block overflow-hidden mr-[0.24em]">
                  <motion.span
                    className="inline-block"
                    initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.34,
                      delay: prefersReducedMotion ? 0 : 0.48 + idx * 0.014,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </p>

            {/* Primary & Secondary CTA Buttons with Staggered Entrance */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.42,
                delay: prefersReducedMotion ? 0 : 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2.5 px-7 py-4 text-sm font-bold tracking-wide text-white bg-[#1557F5] rounded-xl hover:bg-[#111111] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557F5]"
              >
                <span>EXPLORE OUR SERVICES</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.a
                href={VALENCE_INSTAGRAM_DM_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2.5 px-7 py-4 text-sm font-bold tracking-wide text-[#111111] bg-white border-2 border-[#111111] rounded-xl hover:border-[#1557F5] hover:text-[#1557F5] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557F5]"
              >
                <span>START YOUR PROJECT</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.a>
            </motion.div>
          </div>

          {/* Right Column: 3D Orange Thinking Cat Mascot with Subtle 3D Geometric Objects */}
          <div className="lg:col-span-5 flex justify-center">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              data-testid="hero-mascot-card"
              className="relative w-full max-w-md perspective-container"
            >
              {/* Floating Blue 3D Geometric Objects around the Mascot (Desktop/Tablet) */}
              <Cube3D
                size={32}
                variant="blue"
                className="hidden sm:block absolute -top-7 right-12 z-20"
              />
              <Ring3D
                size={74}
                variant="blue"
                className="hidden sm:block absolute -bottom-8 -right-6 z-0"
              />
              <MiniBrowser3D
                label="live.site"
                className="hidden lg:block absolute top-1/2 -left-16 -translate-y-1/2 z-20"
              />

              {/* Subtle Electric-Blue Decorative Question-Mark Elements */}
              <div
                aria-hidden="true"
                className="animate-mark-float absolute -top-5 -left-4 z-20 w-12 h-12 rounded-2xl bg-[#1557F5] text-white flex items-center justify-center font-display font-extrabold text-2xl shadow-md select-none"
              >
                ?
              </div>

              <div
                aria-hidden="true"
                className="animate-mark-float-delayed absolute top-10 -right-4 z-20 w-10 h-10 rounded-xl bg-white border-2 border-[#1557F5] text-[#1557F5] flex items-center justify-center font-display font-extrabold text-lg shadow-sm select-none"
              >
                ?
              </div>

              <svg
                aria-hidden="true"
                viewBox="0 0 64 64"
                className="animate-mark-float pointer-events-none absolute -bottom-7 -left-7 z-20 w-11 h-11 text-[#1557F5]"
                fill="none"
              >
                <path
                  d="M14 48C22 34 34 22 50 16M50 16L36 14M50 16L46 30"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Interactive 3D Mascot Frame */}
              <div
                style={{
                  transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                  transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="preserve-3d relative z-10 rounded-3xl bg-white border-2 border-[#EAEAEA] p-5 shadow-[0_24px_48px_-20px_rgba(17,17,17,0.14)] hover:border-[#1557F5] transition-colors duration-200"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#FAF9F8] flex items-center justify-center perspective-container">
                  {/* Natural Ground Shadow for Mascot Depth */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 w-3/5 h-5 rounded-full bg-[#111111]/12 blur-md"
                  />

                  <div
                    className="animate-mascot-float w-full h-full preserve-3d"
                    style={{ transform: 'translateZ(18px)' }}
                  >
                    <div className="animate-mascot-look w-full h-full">
                      {!imgError ? (
                        <img
                          src={MASCOT_HERO_IMAGE}
                          alt="VALENCE LAB 3D orange thinking cat mascot wearing yellow glasses and studio headphones"
                          referrerPolicy="no-referrer"
                          onError={() => setImgError(true)}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center p-8 text-center h-full">
                          <div className="w-20 h-20 rounded-2xl bg-[#1557F5]/10 text-[#1557F5] flex items-center justify-center font-display font-extrabold text-3xl mb-3">
                            ?
                          </div>
                          <p className="font-display font-bold text-[#111111] text-base">
                            VALENCE LAB Creative Mascot
                          </p>
                          <p className="text-xs text-[#111111]/60 mt-1">
                            Thinking up your next digital experience
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Bottom Caption Bar inside Mascot Stage */}
                <div
                  className="mt-4 flex items-center justify-between gap-4 pt-2 border-t border-[#EAEAEA]"
                  style={{ transform: 'translateZ(10px)' }}
                >
                  <div>
                    <p className="font-display text-sm font-bold text-[#111111]">
                      Still offline or outgrown your site?
                    </p>
                    <p className="text-xs text-[#111111]/65">
                      We turn curious visitors into loyal customers.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="px-3.5 py-2 rounded-lg bg-[#FAF9F8] border border-[#EAEAEA] text-xs font-bold text-[#1557F5] hover:bg-[#1557F5] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Why Valence
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* First-Screen Capability Strip: Immediately communicates the 5 pillars VALENCE LAB builds */}
        <div className="mt-14 pt-8 border-t border-[#EAEAEA]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <p className="text-xs font-bold tracking-wider uppercase text-[#111111]/60">
              WHAT VALENCE LAB BUILDS
            </p>
            <p className="text-xs text-[#111111]/60">
              Select any capability to inspect full deliverables
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SERVICES_DATA.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectServiceDetail(service)}
                className="group text-left p-4 rounded-2xl bg-white border border-[#EAEAEA] hover:border-[#1557F5] hover:-translate-y-0.5 transition-all duration-200 flex items-start justify-between gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557F5]"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-num text-xs font-bold text-[#1557F5]">
                      {service.number}.
                    </span>
                    <span className="font-display text-sm font-bold text-[#111111] group-hover:text-[#1557F5] transition-colors">
                      {service.title}
                    </span>
                  </div>
                  <p className="text-xs text-[#111111]/65 line-clamp-1">
                    {service.deliverables[0]} &amp; more
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-[#FAF9F8] group-hover:bg-[#1557F5]/10 transition-colors">
                  {getIcon(service.iconName)}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
