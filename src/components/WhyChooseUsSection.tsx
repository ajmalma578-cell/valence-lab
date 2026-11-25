import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronUp,
  ArrowRight,
  Sparkles,
  Smartphone,
  Briefcase,
  Layout,
  Code2,
  Globe2,
} from 'lucide-react';
import { WHY_CHOOSE_US_DATA } from '../data/valenceData';
import { useInteractive3D } from '../utils/useInteractive3D';
import { Ring3D, Parallax3DLayer } from './Floating3DDecor';

interface WhyChooseUsSectionProps {
  collapsibleHome?: boolean;
}

const WHY_CHOOSE_HIGHLIGHTS: Record<string, string[]> = {
  'modern-creative-design': [
    'Bespoke typography & whitespace rhythm',
    'Custom visual assets & zero-template craft',
    'Distinctive brand personality & visual polish',
  ],
  'mobile-friendly-experiences': [
    'Fluid responsiveness across all viewport sizes',
    'Accessible 44px+ mobile touch targets',
    'Fast thumb-zone navigation & zero horizontal drift',
  ],
  'business-focused-solutions': [
    'Intentional call-to-action placement',
    'Conversion-first content structuring',
    'Direct lead generation & inquiry pathways',
  ],
  'user-friendly-interfaces': [
    'Sub-200ms interaction feedback',
    'Intuitive visual hierarchy & readable layout',
    'Frictionless user journeys & clear states',
  ],
  'custom-development': [
    'Modern React & TypeScript engineering',
    'Clean, maintainable component architecture',
    'Optimized performance & scalable foundations',
  ],
  'professional-digital-presence': [
    'Immediate corporate credibility & authority',
    'SEO & search discoverability foundation',
    'Cross-platform brand consistency',
  ],
};

const getItemIcon = (iconName: string) => {
  switch (iconName) {
    case 'sparkles':
      return Sparkles;
    case 'smartphone':
      return Smartphone;
    case 'briefcase':
      return Briefcase;
    case 'layout':
      return Layout;
    case 'code':
      return Code2;
    case 'globe-2':
      return Globe2;
    default:
      return Sparkles;
  }
};

export const WhyChooseUsSection: React.FC<WhyChooseUsSectionProps> = ({
  collapsibleHome = false,
}) => {
  const { prefersReducedMotion } = useInteractive3D();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleBox = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const areAllExpanded =
    collapsibleHome &&
    WHY_CHOOSE_US_DATA.length > 0 &&
    WHY_CHOOSE_US_DATA.every((item) => expandedIds[item.id]);

  const toggleAll = () => {
    if (areAllExpanded) {
      setExpandedIds({});
    } else {
      const all: Record<string, boolean> = {};
      WHY_CHOOSE_US_DATA.forEach((item) => {
        all[item.id] = true;
      });
      setExpandedIds(all);
    }
  };

  return (
    <section className="relative py-12 sm:py-16 md:py-20 overflow-hidden scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Subtle Parallax 3D Ring Accent */}
        <Parallax3DLayer
          offset={20}
          className="hidden lg:block absolute -top-4 right-8 z-0"
        >
          <Ring3D size={84} variant="blue" />
        </Parallax3DLayer>

        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          className="relative z-10 max-w-3xl space-y-3.5 mb-10 sm:mb-12"
        >
          <div className="overflow-hidden">
            <motion.div
              variants={{
                hidden: { y: '105%' },
                visible: {
                  y: '0%',
                  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="text-xs font-bold tracking-wider uppercase text-[#1557F5]"
            >
              03. WHY CHOOSE US
            </motion.div>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              variants={{
                hidden: { y: '105%' },
                visible: {
                  y: '0%',
                  transition: { duration: 0.52, delay: 0.08, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111111] headline-balance"
            >
              MORE THAN JUST A WEBSITE.
            </motion.h2>
          </div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] },
              },
            }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <p className="text-base sm:text-lg text-[#111111]/75 leading-relaxed max-w-2xl">
              Every VALENCE LAB project combines thoughtful visual craft with dependable
              technical execution.
            </p>

            {collapsibleHome && (
              <button
                type="button"
                onClick={toggleAll}
                className="text-xs font-bold text-[#1557F5] hover:text-[#111111] uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 self-start sm:self-auto py-1"
              >
                <span>{areAllExpanded ? 'Collapse All' : 'Expand All'}</span>
                <span className="font-mono-num text-[11px] text-[#111111]/40">
                  ({WHY_CHOOSE_US_DATA.length})
                </span>
              </button>
            )}
          </motion.div>
        </motion.div>

        {/* 2-Column Editorial Grid for Why Choose Us */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3 sm:gap-y-4 items-start">
          {WHY_CHOOSE_US_DATA.map((item, index) => {
            const isOpen = collapsibleHome ? Boolean(expandedIds[item.id]) : true;
            const IconComponent = getItemIcon(item.iconName);
            const highlights = WHY_CHOOSE_HIGHLIGHTS[item.id] || [
              'Bespoke craft & strategic execution',
              'Fast load speed & Core Web Vitals focus',
              'Tailored specifically to your business',
            ];

            return (
              <div key={item.id} className="relative">
                <AnimatePresence mode="wait">
                  {!isOpen ? (
                    /* Closed State: Heading only visible with small arrow at the end of text */
                    <motion.div
                      key={`closed-${item.id}`}
                      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="group"
                    >
                      <button
                        type="button"
                        data-testid={`why-choose-box-${item.id}`}
                        aria-expanded={false}
                        aria-label={`Open details for ${item.title}`}
                        onClick={() => toggleBox(item.id)}
                        className="w-full text-left py-4 sm:py-5 px-1 border-b border-[#EAEAEA] flex items-center justify-between gap-3 sm:gap-4 transition-colors hover:border-[#1557F5] cursor-pointer group"
                      >
                        <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                          <span className="font-mono-num text-xs sm:text-sm font-bold text-[#1557F5] shrink-0 w-5 sm:w-6">
                            {item.number}
                          </span>

                          <h3 className="font-display text-[15px] sm:text-xl lg:text-2xl font-bold tracking-tight text-[#111111] group-hover:text-[#1557F5] transition-colors leading-snug min-w-0">
                            {item.title}
                          </h3>
                        </div>

                        <span
                          data-testid={`why-choose-toggle-${item.id}`}
                          className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#1557F5]/10 text-[#1557F5] transition-all duration-200 group-hover:bg-[#1557F5] group-hover:text-white group-hover:translate-x-1 shrink-0"
                          aria-hidden="true"
                        >
                          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </span>
                      </button>
                    </motion.div>
                  ) : (
                    /* Open State: Premium modern design animated box */
                    <motion.div
                      key={`open-${item.id}`}
                      data-testid={`why-choose-box-${item.id}`}
                      initial={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, y: -10, scale: 0.98 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, y: -8, scale: 0.98 }
                      }
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="relative rounded-2xl bg-white border border-[#1557F5]/40 shadow-[0_22px_48px_-12px_rgba(21,87,245,0.22),0_2px_12px_rgba(0,0,0,0.04)] p-5 sm:p-7 overflow-hidden my-1 before:absolute before:top-0 before:left-0 before:right-0 before:h-1 before:bg-[#1557F5]"
                    >
                      {/* Subtle corner radial glow */}
                      <div className="absolute top-0 right-0 w-44 h-44 bg-[radial-gradient(circle_at_top_right,rgba(21,87,245,0.09),transparent_70%)] pointer-events-none" />

                      {/* Box Top Header */}
                      <div className="relative z-10 flex items-center justify-between gap-3 mb-3.5 sm:mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#1557F5]/10 border border-[#1557F5]/25 text-[#1557F5] flex items-center justify-center shadow-xs shrink-0">
                            <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                          </div>
                          <div>
                            <span className="font-mono-num text-xs font-bold tracking-wider text-[#1557F5] uppercase block">
                              {item.number} · CORE PILLAR
                            </span>
                            <span className="text-[11px] text-[#111111]/50 font-medium">
                              VALENCE ARCHITECTURE
                            </span>
                          </div>
                        </div>

                        {collapsibleHome && (
                          <button
                            type="button"
                            aria-expanded={true}
                            aria-label={`Collapse ${item.title}`}
                            data-testid={`why-choose-toggle-${item.id}`}
                            onClick={() => toggleBox(item.id)}
                            className="w-8 h-8 rounded-lg bg-[#FAF9F8] border border-[#EAEAEA] text-[#111111]/70 hover:text-[#1557F5] hover:border-[#1557F5]/40 flex items-center justify-center transition-all cursor-pointer shrink-0"
                          >
                            <ChevronUp className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      {/* Box Heading */}
                      <div className="relative z-10 mb-2">
                        <h3 className="font-display text-lg sm:text-2xl font-extrabold text-[#111111] tracking-tight leading-snug">
                          {item.title}
                        </h3>
                      </div>

                      {/* Box Description */}
                      <p className="relative z-10 text-sm sm:text-base text-[#111111]/75 leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {/* Curated Capabilities / Deliverables */}
                      <div className="relative z-10 pt-3.5 border-t border-[#EAEAEA]/80 space-y-2 mb-4">
                        {highlights.map((highlight, hIdx) => (
                          <div
                            key={hIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#111111]/85"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#1557F5] shrink-0 mt-1.5" />
                            <span className="font-medium leading-snug">{highlight}</span>
                          </div>
                        ))}
                      </div>

                      {/* Bottom Bar */}
                      <div className="relative z-10 pt-3 border-t border-[#EAEAEA]/60 flex items-center justify-between text-xs text-[#111111]/50">
                        <span className="font-mono-num text-[11px] uppercase tracking-wider text-[#111111]/50">
                          100% BESPOKE CRAFT
                        </span>

                        {collapsibleHome && (
                          <button
                            type="button"
                            onClick={() => toggleBox(item.id)}
                            className="font-semibold text-[#1557F5] hover:text-[#111111] flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            <span>Close Box</span>
                            <ChevronUp className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

