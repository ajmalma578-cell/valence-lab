import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useInteractive3D } from '../utils/useInteractive3D';
import { Cube3D, Ring3D, LayeredCard3D, Parallax3DLayer } from './Floating3DDecor';
import { VALENCE_INSTAGRAM_DM_URL } from '../data/valenceData';

interface CtaBannerSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const CtaBannerSection: React.FC<CtaBannerSectionProps> = ({ onNavigate }) => {
  const { prefersReducedMotion } = useInteractive3D();

  return (
    <section className="py-12 md:py-16 border-b border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl bg-[#1557F5] text-white px-8 py-12 sm:px-14 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10"
        >
          {/* Floating Electric-Blue & Crisp White-Edged 3D Shapes Creating Depth Behind Heading */}
          <Parallax3DLayer
            offset={18}
            className="hidden md:block absolute top-6 right-1/3 z-0 opacity-60"
          >
            <Ring3D size={88} variant="white" />
          </Parallax3DLayer>

          <Parallax3DLayer
            offset={-16}
            className="hidden sm:block absolute bottom-6 left-12 z-0 opacity-75"
          >
            <Cube3D size={34} variant="blue-wire" />
          </Parallax3DLayer>

          <Parallax3DLayer
            offset={12}
            className="hidden lg:block absolute top-8 right-12 z-0 opacity-85"
          >
            <LayeredCard3D variant="on-blue" />
          </Parallax3DLayer>

          {/* Foreground Copy — High Contrast z-10 with Mask-Based Clip Reveals */}
          <motion.div
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className="relative z-10 max-w-2xl space-y-4"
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
                className="text-xs font-bold tracking-wider uppercase text-white/85"
              >
                VALENCE LAB · READY WHEN YOU ARE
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
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1] headline-balance"
              >
                YOUR BUSINESS DESERVES TO BE ONLINE.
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
              className="text-base sm:text-lg text-white/90 leading-relaxed"
            >
              Let&apos;s build something that makes your business stand out.
            </motion.p>
          </motion.div>

          <div className="relative z-10 shrink-0">
            <a
              href={VALENCE_INSTAGRAM_DM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-white text-[#111111] font-display text-sm font-extrabold tracking-wide hover:bg-[#111111] hover:text-white transition-colors duration-200 shadow-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>START YOUR PROJECT</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
