import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS_DATA, MASCOT_HERO_IMAGE, VALENCE_INSTAGRAM_DM_URL } from '../data/valenceData';
import { useInteractive3D } from '../utils/useInteractive3D';
import { Cube3D, Parallax3DLayer } from './Floating3DDecor';

interface ProcessSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onNavigate }) => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [mascotThumbError, setMascotThumbError] = useState(false);
  const { prefersReducedMotion } = useInteractive3D();

  return (
    <section id="process" className="relative py-14 md:py-20 border-b border-[#EAEAEA] overflow-hidden scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 relative">
        <Parallax3DLayer
          offset={16}
          className="hidden lg:block absolute top-2 right-10 z-0"
        >
          <Cube3D size={26} variant="blue" />
        </Parallax3DLayer>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <motion.div
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className="max-w-2xl space-y-4"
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
                05. OUR PROCESS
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
                FROM IDEA TO ONLINE.
              </motion.h2>
            </div>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="text-base sm:text-lg text-[#111111]/75 leading-relaxed"
            >
              A transparent four-stage workflow designed to move your project from initial
              concept to polished launch without guesswork.
            </motion.p>
          </motion.div>

          {/* Optional Brand Mascot Cameo Badge */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#EAEAEA] max-w-sm">
            {!mascotThumbError ? (
              <img
                src={MASCOT_HERO_IMAGE}
                alt="VALENCE LAB thinking cat mascot thumbnail"
                referrerPolicy="no-referrer"
                onError={() => setMascotThumbError(true)}
                className="w-12 h-12 rounded-xl object-cover bg-[#FAF9F8] shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-[#1557F5] text-white flex items-center justify-center font-display font-bold text-lg shrink-0">
                ?
              </div>
            )}
            <div>
              <p className="font-display text-xs font-bold text-[#111111]">
                Have an idea in mind?
              </p>
              <p className="text-xs text-[#111111]/65 mt-0.5">
                Click any phase below to see how we execute it.
              </p>
            </div>
          </div>
        </div>

        {/* Desktop Horizontal Timeline / Mobile Vertical Timeline */}
        <div className="relative z-10">
          {/* Desktop connecting horizontal line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-0 right-0 h-[2px] bg-[#EAEAEA]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative">
            {PROCESS_STEPS_DATA.map((step, index) => {
              const isSelected = activeStepIndex === index;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.42,
                    delay: index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative flex lg:flex-col gap-5 lg:gap-6 items-start"
                >
                  {/* Mobile vertical line connector */}
                  {index < PROCESS_STEPS_DATA.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="lg:hidden absolute left-7 top-16 bottom-[-2rem] w-[2px] bg-[#EAEAEA]"
                    />
                  )}

                  {/* Step Number Node */}
                  <button
                    type="button"
                    onClick={() => setActiveStepIndex(index)}
                    aria-label={`Select step ${step.number} ${step.title}`}
                    className={`relative z-10 w-14 h-14 lg:w-16 lg:h-16 rounded-2xl font-mono-num text-base lg:text-lg font-bold flex items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1557F5] text-white border-2 border-[#1557F5] shadow-xs'
                        : 'bg-white text-[#111111] border-2 border-[#EAEAEA] hover:border-[#1557F5] hover:text-[#1557F5]'
                    }`}
                  >
                    {step.number}
                  </button>

                  {/* Step Card Content */}
                  <div
                    onClick={() => setActiveStepIndex(index)}
                    className={`w-full rounded-3xl bg-white border-2 p-6 sm:p-7 transition-all duration-200 cursor-pointer hover:-translate-y-0.5 ${
                      isSelected
                        ? 'border-[#1557F5]'
                        : 'border-[#EAEAEA] hover:border-[#1557F5]/60'
                    }`}
                  >
                    <div className="font-mono-num text-xs font-bold text-[#1557F5] mb-1">
                      {step.number} — {step.title}
                    </div>
                    <h3 className="font-display text-xl font-extrabold text-[#111111]">
                      {step.title}
                    </h3>
                    <p className="text-sm font-medium text-[#111111]/85 mt-2">
                      {step.description}
                    </p>
                    <p className="text-xs text-[#111111]/65 mt-3 pt-3 border-t border-[#EAEAEA] leading-relaxed">
                      {step.deliverableNote}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Process Summary Bar */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-[#EAEAEA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1557F5]">
              Active Stage Focus: {PROCESS_STEPS_DATA[activeStepIndex].number} —{' '}
              {PROCESS_STEPS_DATA[activeStepIndex].title}
            </p>
            <p className="text-sm text-[#111111]/80">
              {PROCESS_STEPS_DATA[activeStepIndex].deliverableNote}
            </p>
          </div>
          <a
            href={VALENCE_INSTAGRAM_DM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-[#1557F5] text-white text-xs font-bold hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Begin Step 01 — Discover
          </a>
        </div>
      </div>
    </section>
  );
};
