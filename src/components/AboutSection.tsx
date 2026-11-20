import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { SERVICES_DATA, ServiceItem, VALENCE_INSTAGRAM_DM_URL } from '../data/valenceData';
import { useInteractive3D } from '../utils/useInteractive3D';
import {
  staggerContainerVariants,
  maskLineVariants,
  lineEntranceVariants,
} from '../utils/typographyMotion';
import { Cube3D, LayeredCard3D, Parallax3DLayer } from './Floating3DDecor';

interface AboutSectionProps {
  onNavigate: (sectionId: string) => void;
  onPrefillService: (serviceTitle: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onNavigate,
  onPrefillService,
}) => {
  const [selectedPillarId, setSelectedPillarId] = useState<string>(SERVICES_DATA[0].id);
  const { prefersReducedMotion } = useInteractive3D();

  const activePillar: ServiceItem =
    SERVICES_DATA.find((item) => item.id === selectedPillarId) || SERVICES_DATA[0];

  return (
    <section id="about" className="relative py-14 md:py-20 border-b border-[#EAEAEA] overflow-hidden scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Narrative Typography with Line-by-Line Entrance & Mask-Based Clip Reveals */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              {/* Mask-Based Clip Reveal on Eyebrow */}
              <motion.div
                initial={prefersReducedMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 'some' }}
                className="overflow-hidden"
              >
                <motion.div
                  variants={maskLineVariants}
                  className="text-xs font-bold tracking-wider uppercase text-[#1557F5]"
                >
                  01. ABOUT VALENCE LAB
                </motion.div>
              </motion.div>

              {/* Main Heading: Mask-Based Clip Reveal */}
              <motion.h2
                initial={prefersReducedMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 'some' }}
                variants={staggerContainerVariants}
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111111] leading-[1.12] headline-balance"
              >
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    variants={maskLineVariants}
                  >
                    WE TURN IDEAS
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    variants={maskLineVariants}
                  >
                    INTO DIGITAL EXPERIENCES.
                  </motion.span>
                </span>
              </motion.h2>

              {/* Line-by-Line Text Entrance for Lead Narrative */}
              <motion.p
                initial={prefersReducedMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 'some' }}
                variants={staggerContainerVariants}
                className="text-lg sm:text-xl font-medium text-[#111111] leading-relaxed"
              >
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    variants={lineEntranceVariants}
                  >
                    At VALENCE LAB, we create digital experiences that help businesses grow,
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    variants={lineEntranceVariants}
                  >
                    connect with customers and build a strong online presence.
                  </motion.span>
                </span>
              </motion.p>

              {/* Line-by-Line Text Entrance for Supporting Narrative */}
              <motion.p
                initial={prefersReducedMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 'some' }}
                variants={staggerContainerVariants}
                className="text-base text-[#111111]/75 leading-relaxed"
              >
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    variants={lineEntranceVariants}
                  >
                    VALENCE LAB helps businesses and individuals establish a professional online
                    presence
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    variants={lineEntranceVariants}
                  >
                    through modern website development, customised ERP systems,
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    variants={lineEntranceVariants}
                  >
                    e-commerce platforms, personal portfolio websites and SEO services.
                  </motion.span>
                </span>
              </motion.p>
            </div>

            {/* Key Architectural Principles with Staggered Entrance */}
            <div className="pt-6 border-t border-[#EAEAEA] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <div className="overflow-hidden">
                  <motion.h3
                    initial={prefersReducedMotion ? false : { y: '100%' }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.44, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display text-base font-bold text-[#111111]"
                  >
                    Built for Real Outcomes
                  </motion.h3>
                </div>
                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.44, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
                  className="text-sm text-[#111111]/70 leading-relaxed"
                >
                  Whether launching a first company website or streamlining internal operations
                  with a custom ERP interface, every layout is built for clarity and speed.
                </motion.p>
              </div>
              <div className="space-y-1.5">
                <div className="overflow-hidden">
                  <motion.h3
                    initial={prefersReducedMotion ? false : { y: '100%' }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.44, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display text-base font-bold text-[#111111]"
                  >
                    Distinctive Brand Craft
                  </motion.h3>
                </div>
                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.44, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="text-sm text-[#111111]/70 leading-relaxed"
                >
                  We pair bold typography and clean white space with responsive engineering so
                  your digital presence stands out immediately.
                </motion.p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Digital Experience Blueprint Studio Visual + Parallax 3D Accents */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-6 flex"
          >
            {/* Subtle Floating 3D Decor with Scroll Parallax */}
            <Parallax3DLayer
              offset={18}
              className="hidden lg:block absolute -top-6 -right-5 z-20"
            >
              <LayeredCard3D variant="light" />
            </Parallax3DLayer>

            <Parallax3DLayer
              offset={-14}
              className="hidden lg:block absolute -bottom-5 -left-5 z-20"
            >
              <Cube3D size={28} variant="blue" />
            </Parallax3DLayer>

            <div className="relative z-10 w-full rounded-3xl bg-white border-2 border-[#EAEAEA] p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#EAEAEA]">
                  <div className="flex items-center gap-2.5">
                    <Layers className="w-5 h-5 text-[#1557F5]" />
                    <span className="font-display text-sm font-bold text-[#111111]">
                      Interactive Solution Blueprint
                    </span>
                  </div>
                  <span className="text-xs text-[#111111]/60">
                    Click a discipline to inspect
                  </span>
                </div>

                {/* Interactive Segmented Selector */}
                <div
                  role="tablist"
                  aria-label="VALENCE LAB Solution Pillars"
                  className="flex flex-wrap gap-1.5 p-1.5 bg-[#FAF9F8] rounded-xl border border-[#EAEAEA]"
                >
                  {SERVICES_DATA.map((service) => {
                    const isSelected = service.id === activePillar.id;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedPillarId(service.id)}
                        className={`flex-auto px-3 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap text-center cursor-pointer ${
                          isSelected
                            ? 'bg-[#1557F5] text-white'
                            : 'text-[#111111]/75 hover:text-[#111111] hover:bg-white'
                        }`}
                      >
                        {service.shortTitle}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Blueprint Details */}
              <div className="p-6 rounded-2xl bg-[#FAF9F8] border border-[#EAEAEA] space-y-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-extrabold text-[#111111]">
                    {activePillar.number}. {activePillar.title}
                  </h3>
                  <span className="text-xs font-semibold text-[#1557F5]">
                    Core Capability
                  </span>
                </div>

                <p className="text-sm text-[#111111]/80 leading-relaxed">
                  {activePillar.summary}
                </p>

                <div className="space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#111111]/60">
                    Architecture &amp; Deliverables
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activePillar.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-[#111111]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#1557F5] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[#EAEAEA]">
                  <p className="text-xs text-[#111111]/70">
                    <strong className="text-[#111111]">Designed For:</strong>{' '}
                    {activePillar.idealFor}
                  </p>
                </div>
              </div>

              {/* Action Footer */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="text-xs font-bold text-[#111111] hover:text-[#1557F5] transition-colors cursor-pointer"
                >
                  View Demonstration Work →
                </button>

                <a
                  href={VALENCE_INSTAGRAM_DM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1557F5] text-white text-xs font-bold hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Inquire About {activePillar.shortTitle}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
