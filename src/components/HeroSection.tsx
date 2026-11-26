import React, { useState, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  MASCOT_HERO_IMAGE,
  ServiceItem,
  VALENCE_INSTAGRAM_DM_URL,
} from '../data/valenceData';
import { calculateCardTilt } from '../utils/validation';
import { useInteractive3D } from '../utils/useInteractive3D';
import { Cube3D, Ring3D, MiniBrowser3D } from './Floating3DDecor';
import { HeroContourBackground } from './HeroContourBackground';
import { HeroGlassEnvironment } from './HeroGlassEnvironment';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onSelectServiceDetail?: (service: ServiceItem) => void;
  revealReady?: boolean;
}

const HERO_LEAD_WORDS =
  'Websites, software and digital solutions designed around your business.'.split(' ');

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  revealReady = true,
}) => {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [imageError, setImageError] = useState(false);
  const [hasRevealed, setHasRevealed] = useState(false);
  const heroRootRef = useRef<HTMLElement | null>(null);
  const { enablePointer3D, prefersReducedMotion } = useInteractive3D();

  // Choreographed GSAP staggered reveal synchronized cleanly with WebsiteEntryIntro completion
  useLayoutEffect(() => {
    const root = heroRootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const eyebrow = root.querySelector('[data-hero-eyebrow]');
      const headlineWords = root.querySelectorAll('[data-hero-headline-word]');
      const headlineHighlight = root.querySelector('[data-hero-headline-highlight]');
      const subheadlineWords = root.querySelectorAll('[data-hero-sub-word]');
      const ctaItems = root.querySelectorAll('[data-hero-cta]');
      const mascotStage = root.querySelector('[data-hero-mascot-stage]');

      if (prefersReducedMotion) {
        gsap.set(
          [eyebrow, headlineWords, headlineHighlight, subheadlineWords, ctaItems, mascotStage],
          { clearProps: 'all', opacity: 1, y: 0, yPercent: 0, scale: 1, rotate: 0 }
        );
        setHasRevealed(true);
        return;
      }

      // Hold elements poised cleanly inside clip masks while the entry intro plays
      if (!revealReady) {
        gsap.set(eyebrow, { yPercent: 115, opacity: 0 });
        gsap.set(headlineWords, { yPercent: 115, rotate: 1.4, opacity: 0 });
        gsap.set(headlineHighlight, { yPercent: 115, scale: 0.96, opacity: 0 });
        gsap.set(subheadlineWords, { yPercent: 112, opacity: 0 });
        gsap.set(ctaItems, { y: 18, opacity: 0 });
        gsap.set(mascotStage, { y: 20, scale: 0.975, opacity: 0 });
        setHasRevealed(false);
        return;
      }

      // Trigger premium staggered GSAP timeline the instant WebsiteEntryIntro dissolves/skips
      const tl = gsap.timeline({
        defaults: { overwrite: 'auto' },
        onComplete: () => {
          setHasRevealed(true);
        },
      });

      tl.fromTo(
        eyebrow,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.56,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0
      )
        .fromTo(
          headlineWords,
          { yPercent: 115, rotate: 1.4, opacity: 0 },
          {
            yPercent: 0,
            rotate: 0,
            opacity: 1,
            duration: 0.74,
            stagger: 0.085,
            ease: 'power4.out',
            clearProps: 'transform',
          },
          0.06
        )
        .fromTo(
          headlineHighlight,
          { yPercent: 115, scale: 0.96, opacity: 0 },
          {
            yPercent: 0,
            scale: 1,
            opacity: 1,
            duration: 0.7,
            ease: 'power4.out',
            clearProps: 'transform',
          },
          0.28
        )
        .fromTo(
          subheadlineWords,
          { yPercent: 112, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.56,
            stagger: 0.032,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.38
        )
        .fromTo(
          ctaItems,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.52,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.54
        )
        .fromTo(
          mascotStage,
          { y: 20, scale: 0.975, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.78,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.2
        );
    }, heroRootRef);

    return () => ctx.revert();
  }, [revealReady, prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enablePointer3D) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setTilt(calculateCardTilt(e.clientX, e.clientY, rect, 5));
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section
      id="home"
      ref={heroRootRef}
      data-hero-reveal-ready={revealReady ? 'true' : 'false'}
      data-hero-revealed={hasRevealed ? 'true' : 'false'}
      className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24"
    >
      <HeroContourBackground />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Main 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Poster-Inspired Oversized Typography & CTAs with GSAP Staggered Reveal */}
          <div className="lg:col-span-7 space-y-8">
            {/* Mask-based Clip Reveal on Studio Eyebrow */}
            <div className="overflow-hidden">
              <div
                data-hero-eyebrow
                className="text-xs font-semibold tracking-wider text-[#1557F5] uppercase will-change-transform"
              >
                VALENCE LAB · Digital Solutions Studio
              </div>
            </div>

            {/* Mask-based Clip Reveal on Main Heading with GSAP Word-by-Word Stagger */}
            <h1 className="font-display font-extrabold tracking-tight text-[#111111] leading-[1.06] text-4xl sm:text-6xl lg:text-[4.25rem]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="inline-block overflow-hidden align-top">
                  <span
                    data-hero-headline-word
                    className="inline-block will-change-transform"
                  >
                    IDEAS
                  </span>
                </span>{' '}
                <span className="inline-block overflow-hidden align-top">
                  <span
                    data-hero-headline-word
                    className="inline-block will-change-transform"
                  >
                    INTO
                  </span>
                </span>
              </span>
              <span className="block overflow-hidden mt-1 pb-[0.06em]">
                <span className="inline-block overflow-hidden align-top">
                  <span
                    data-hero-headline-word
                    className="inline-block will-change-transform"
                  >
                    REALITY.
                  </span>
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="inline-block overflow-hidden mt-2.5 align-top">
                  <span
                    data-hero-headline-highlight
                    className="inline-block px-5 py-2 bg-[#1557F5] text-white rounded-none shadow-sm will-change-transform"
                  >
                    LET&apos;S BUILD.
                  </span>
                </span>
              </span>
            </h1>

            {/* GSAP Staggered Subheadline Word-by-Word Reveal */}
            <p className="text-lg sm:text-xl text-[#111111]/80 max-w-xl leading-relaxed font-normal">
              {HERO_LEAD_WORDS.map((word, idx) => (
                <React.Fragment key={idx}>
                  <span className="inline-block overflow-hidden pb-[0.06em] align-top">
                    <span
                      data-hero-sub-word
                      className="inline-block will-change-transform"
                    >
                      {word}
                    </span>
                  </span>
                  {idx < HERO_LEAD_WORDS.length - 1 ? ' ' : null}
                </React.Fragment>
              ))}
            </p>

            {/* Primary & Secondary CTA Buttons with GSAP Staggered Entrance */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div data-hero-cta className="will-change-transform">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2.5 px-7 py-4 text-sm font-bold tracking-wide text-white bg-[#1557F5] rounded-none hover:bg-[#111111] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557F5]"
                >
                  <span>EXPLORE OUR SERVICES</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>

              <div data-hero-cta className="will-change-transform">
                <motion.a
                  href={VALENCE_INSTAGRAM_DM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center gap-2.5 px-7 py-4 text-sm font-bold tracking-wide text-[#111111] bg-white border-2 border-[#111111] rounded-none hover:border-[#1557F5] hover:text-[#1557F5] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557F5]"
                >
                  <span>START YOUR PROJECT</span>
                  <ArrowUpRight className="w-4 h-4" />
                </motion.a>
              </div>
            </div>
          </div>

          {/* Right Column: Orange Thinking Cat Mascot with Subtle 3D Geometric Objects */}
          <div className="lg:col-span-5 flex justify-center">
            <div
              data-hero-mascot-stage
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              data-testid="hero-mascot-card"
              className="relative w-full max-w-md perspective-container will-change-transform"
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
                className="preserve-3d relative z-10 rounded-none bg-white border-2 border-[#EAEAEA] p-5 shadow-[0_24px_48px_-20px_rgba(17,17,17,0.14)] hover:border-[#1557F5] transition-colors duration-200"
              >
                <div
                  data-testid="hero-cat-showcase-box"
                  className="relative aspect-square w-full overflow-hidden rounded-none bg-[#FAF9F8] flex items-center justify-center perspective-container"
                >
                  <HeroGlassEnvironment />
                  {!imageError ? (
                    <img
                      src={MASCOT_HERO_IMAGE}
                      alt="VALENCE LAB orange thinking cat mascot wearing yellow glasses, striped shirt, and studio headphones"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="relative z-10 w-[85%] h-[85%] -translate-y-2 object-contain mix-blend-multiply select-none transition-transform duration-300"
                    />
                  ) : (
                    <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center p-6 bg-transparent">
                      <span className="font-display text-lg font-extrabold text-[#1557F5]">
                        VALENCE LAB
                      </span>
                      <span className="text-xs text-[#111111]/60 mt-1">
                        Digital Solutions Mascot
                      </span>
                    </div>
                  )}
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
                    className="px-3.5 py-2 rounded-none bg-[#FAF9F8] border border-[#EAEAEA] text-xs font-bold text-[#1557F5] hover:bg-[#1557F5] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Why Valence
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
