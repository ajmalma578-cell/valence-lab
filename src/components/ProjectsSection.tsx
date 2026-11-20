import React, { useState, useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from 'framer-motion';
import { ArrowUpRight, Monitor, Sparkles } from 'lucide-react';
import {
  DEMO_PROJECTS_DATA,
  PROJECT_CATEGORIES,
  ProjectCategoryFilter,
  ProjectDemoItem,
  VALENCE_INSTAGRAM_DM_URL,
} from '../data/valenceData';
import { filterDemoProjects } from '../utils/validation';
import { useInteractive3D } from '../utils/useInteractive3D';

interface ProjectsSectionProps {
  onSelectProjectDemo: (project: ProjectDemoItem) => void;
  onPrefillService: (serviceTitle: string) => void;
}

const DOMAIN_LABELS: Record<string, string> = {
  'demo-business-web': 'corporate.valencelab.demo',
  'demo-erp-console': 'erp-console.valencelab.demo',
  'demo-ecommerce-store': 'storefront.valencelab.demo',
  'demo-personal-portfolio': 'portfolio.valencelab.demo',
};

const headingContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
};

const headingWordVariants = {
  hidden: { opacity: 0, y: 14, filter: 'blur(3px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProjectDemo,
  onPrefillService,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategoryFilter>('All Categories');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { enablePointer3D, prefersReducedMotion } = useInteractive3D();

  const sectionRef = useRef<HTMLElement | null>(null);

  // Parallax scroll tracking hooked to the section container
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax offsets for alternate columns and background elements
  const rawCol1Y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [18, -18]
  );
  const smoothCol1Y = useSpring(rawCol1Y, {
    stiffness: 90,
    damping: 22,
    mass: 0.6,
  });

  const rawCol2Y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-16, 16]
  );
  const smoothCol2Y = useSpring(rawCol2Y, {
    stiffness: 90,
    damping: 22,
    mass: 0.6,
  });

  const rawBgParallaxY1 = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-32, 32]
  );
  const bgParallaxY1 = useSpring(rawBgParallaxY1, {
    stiffness: 70,
    damping: 20,
  });

  const rawBgParallaxY2 = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [32, -32]
  );
  const bgParallaxY2 = useSpring(rawBgParallaxY2, {
    stiffness: 70,
    damping: 20,
  });

  const visibleProjects = filterDemoProjects(DEMO_PROJECTS_DATA, activeCategory);

  const handleImageError = (id: string) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  const headlineWords = 'BUILT TO MAKE AN IMPRESSION.'.split(' ');

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-12 sm:py-16 lg:py-20 border-b border-[#EAEAEA] bg-gradient-to-b from-white via-[#FAF9F8] to-white overflow-hidden scroll-mt-16"
    >
      {/* Decorative Parallax 3D Backdrop Elements */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgParallaxY1 }}
        className="pointer-events-none absolute -top-12 -left-12 w-64 h-64 rounded-full border border-[#1557F5]/10 bg-radial from-[#1557F5]/5 to-transparent blur-xl"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: bgParallaxY2 }}
        className="pointer-events-none absolute top-1/2 -right-16 w-80 h-80 rounded-full border border-[#1557F5]/8 bg-radial from-[#1557F5]/4 to-transparent blur-2xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Compact Header & Category Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <motion.div
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className="max-w-xl space-y-2.5"
          >
            {/* Mask-Based Clip Reveal on Category Label */}
            <div className="overflow-hidden">
              <motion.div
                variants={{
                  hidden: { y: '105%' },
                  visible: {
                    y: '0%',
                    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
                className="text-xs font-bold tracking-wider uppercase text-[#1557F5] flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#1557F5]" />
                <span>04. OUR WORK &amp; DEMONSTRATION CONCEPTS</span>
              </motion.div>
            </div>

            {/* Main Headline with Mask-Based Clip Reveal on Each Word */}
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#111111] headline-balance">
              {headlineWords.map((word, wIdx) => (
                <span key={wIdx} className="inline-block overflow-hidden mr-[0.25em]">
                  <motion.span
                    variants={{
                      hidden: { y: '105%' },
                      visible: {
                        y: '0%',
                        transition: {
                          duration: 0.46,
                          delay: prefersReducedMotion ? 0 : 0.06 + wIdx * 0.05,
                          ease: [0.16, 1, 0.3, 1],
                        },
                      },
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h2>

            {/* Animated Section Description */}
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="text-xs sm:text-sm text-[#111111]/70 leading-relaxed"
            >
              Explore our reference demonstration architectures across business websites,
              customised ERP dashboards, e-commerce platforms, and personal portfolios.
            </motion.p>
          </motion.div>

          {/* Interactive Compact Category Filter Bar with Animated Highlights */}
          <div
            role="group"
            aria-label="Filter demonstration projects by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-white border border-[#EAEAEA] rounded-xl shadow-xs self-start lg:self-auto"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <motion.button
                  key={category}
                  type="button"
                  whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-white' : 'text-[#111111]/75 hover:text-[#111111]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCategoryPill"
                      className="absolute inset-0 bg-[#1557F5] rounded-lg -z-0"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <motion.span className="relative z-10">{category}</motion.span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Parallax-Enabled Sleek Project Preview Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const hasImageError = brokenImages[project.id];
              const isHovered = hoveredId === project.id;
              const isEven = index % 2 === 0;
              const colOffset = isEven ? smoothCol1Y : smoothCol2Y;
              const defaultTiltY = isEven ? -1.8 : 1.8;

              return (
                <motion.article
                  key={project.id}
                  layout
                  style={{ y: prefersReducedMotion ? 0 : colOffset }}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.42,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="group rounded-2xl bg-white border border-[#EAEAEA] hover:border-[#1557F5]/50 shadow-[0_4px_16px_-6px_rgba(17,17,17,0.06)] hover:shadow-[0_20px_40px_-14px_rgba(21,87,245,0.18)] transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {/* Compact 3D Browser-Window Mockup Stage */}
                    <div className="relative bg-[#FAF9F8] border-b border-[#EAEAEA] p-3.5 sm:p-4.5 perspective-container overflow-hidden">
                      <div
                        className="preserve-3d rounded-xl bg-white border border-[#EAEAEA] shadow-[0_10px_24px_-10px_rgba(17,17,17,0.12)] overflow-hidden"
                        style={{
                          transform: enablePointer3D
                            ? isHovered
                              ? 'rotateX(0deg) rotateY(0deg) translateZ(12px) scale(1.015)'
                              : `rotateX(1.5deg) rotateY(${defaultTiltY}deg) translateZ(0px) scale(1)`
                            : undefined,
                          transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      >
                        {/* Browser Window Chrome Bar with Animated Texts */}
                        <div className="flex items-center justify-between gap-2.5 px-3 py-2 bg-white border-b border-[#EAEAEA]">
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            <span className="w-2 h-2 rounded-full bg-[#1557F5]" />
                            <span className="w-2 h-2 rounded-full bg-[#EAEAEA]" />
                            <span className="w-2 h-2 rounded-full bg-[#EAEAEA]" />
                          </div>
                          <motion.span
                            initial={prefersReducedMotion ? false : { opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.35, delay: 0.08 }}
                            className="font-mono-num text-[11px] font-medium text-[#111111]/55 truncate"
                          >
                            {DOMAIN_LABELS[project.id] ?? 'valence.demo'}
                          </motion.span>
                          <motion.span
                            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3 }}
                            className="text-[9px] font-bold text-[#1557F5] bg-[#1557F5]/8 px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0"
                          >
                            DEMO
                          </motion.span>
                        </div>

                        {/* Sleek 16:10 Studio Display Preview Mockup */}
                        <div className="relative aspect-[16/10] w-full bg-[#FAF9F8] overflow-hidden">
                          {!hasImageError ? (
                            <motion.img
                              src={project.imagePath}
                              alt={`${project.title} — ${project.label}`}
                              referrerPolicy="no-referrer"
                              onError={() => handleImageError(project.id)}
                              whileHover={prefersReducedMotion ? undefined : { scale: 1.035 }}
                              transition={{ duration: 0.45, ease: 'easeOut' }}
                              className="w-full h-full object-cover object-top"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                              <Monitor className="w-8 h-8 text-[#1557F5] mb-2" />
                              <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="font-display font-bold text-[#111111] text-sm"
                              >
                                {project.title}
                              </motion.p>
                              <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-xs text-[#111111]/60 mt-0.5"
                              >
                                {project.label}
                              </motion.p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Card Body with Framer Motion Text Animations */}
                    <motion.div
                      initial={prefersReducedMotion ? false : 'hidden'}
                      whileInView="visible"
                      viewport={{ once: true, amount: 'some' }}
                      className="p-5 sm:p-6 space-y-2.5"
                    >
                      {/* Animated Category & Sub-label with Masked Reveal */}
                      <div className="overflow-hidden">
                        <motion.div
                          variants={{
                            hidden: { y: '100%', opacity: 0 },
                            visible: {
                              y: '0%',
                              opacity: 1,
                              transition: { duration: 0.36, delay: 0.06, ease: [0.16, 1, 0.3, 1] },
                            },
                          }}
                          className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#111111]/60"
                        >
                          <span className="text-[#1557F5] font-bold">
                            {project.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.label}</span>
                        </motion.div>
                      </div>

                      {/* Animated Project Title with Masked Reveal */}
                      <div className="overflow-hidden">
                        <motion.h3
                          variants={{
                            hidden: { y: '105%' },
                            visible: {
                              y: '0%',
                              transition: { duration: 0.42, delay: 0.12, ease: [0.16, 1, 0.3, 1] },
                            },
                          }}
                          className="font-display text-lg sm:text-xl font-extrabold text-[#111111] group-hover:text-[#1557F5] transition-colors leading-snug"
                        >
                          {project.title}
                        </motion.h3>
                      </div>

                      {/* Animated Project Summary Text */}
                      <motion.p
                        variants={{
                          hidden: { opacity: 0, y: 8 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            transition: { duration: 0.4, delay: 0.18, ease: [0.16, 1, 0.3, 1] },
                          },
                        }}
                        className="text-xs sm:text-sm text-[#111111]/70 leading-relaxed"
                      >
                        {project.summary}
                      </motion.p>

                      {/* Animated Architecture Tech Stack Line */}
                      <motion.div
                        variants={{
                          hidden: { opacity: 0, y: 6 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            transition: { duration: 0.35, delay: 0.22, ease: [0.16, 1, 0.3, 1] },
                          },
                        }}
                        className="pt-2.5 border-t border-[#EAEAEA] text-[11px] text-[#111111]/55 font-mono-num flex items-center justify-between"
                      >
                        <span>{project.architectureStack}</span>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Card Footer Actions with Framer Motion Text & Hover Animations */}
                  <div className="px-5 sm:px-6 py-3 bg-[#FAF9F8] border-t border-[#EAEAEA] flex items-center justify-between gap-3">
                    <motion.button
                      type="button"
                      whileHover={prefersReducedMotion ? undefined : { x: 2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      onClick={() => onSelectProjectDemo(project)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1557F5] hover:text-[#111111] transition-colors cursor-pointer"
                    >
                      <motion.span>Inspect Demo Architecture</motion.span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </motion.button>

                    <motion.a
                      href={VALENCE_INSTAGRAM_DM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={prefersReducedMotion ? undefined : { x: 2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      className="text-[11px] sm:text-xs font-bold text-[#111111]/80 hover:text-[#1557F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <motion.span>Request Similar Build →</motion.span>
                    </motion.a>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
