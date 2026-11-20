import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Smartphone,
  Briefcase,
  Layout,
  Code2,
  Globe2,
} from 'lucide-react';
import { WHY_CHOOSE_US_DATA, ValueItem } from '../data/valenceData';
import { useInteractive3D } from '../utils/useInteractive3D';
import { Ring3D, Parallax3DLayer } from './Floating3DDecor';

export const WhyChooseUsSection: React.FC = () => {
  const { prefersReducedMotion } = useInteractive3D();

  const renderIcon = (iconName: ValueItem['iconName']) => {
    switch (iconName) {
      case 'sparkles':
        return <Sparkles className="w-5 h-5" strokeWidth={1.75} />;
      case 'smartphone':
        return <Smartphone className="w-5 h-5" strokeWidth={1.75} />;
      case 'briefcase':
        return <Briefcase className="w-5 h-5" strokeWidth={1.75} />;
      case 'layout':
        return <Layout className="w-5 h-5" strokeWidth={1.75} />;
      case 'code':
        return <Code2 className="w-5 h-5" strokeWidth={1.75} />;
      case 'globe-2':
        return <Globe2 className="w-5 h-5" strokeWidth={1.75} />;
    }
  };

  return (
    <section className="relative py-12 sm:py-16 md:py-20 border-b border-[#EAEAEA] overflow-hidden scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Subtle Parallax 3D Ring Accent */}
        <Parallax3DLayer
          offset={20}
          className="hidden lg:block absolute -top-4 right-8 z-0"
        >
          <Ring3D size={84} variant="blue" />
        </Parallax3DLayer>

        {/* Section Header with Mask-Based Clip Reveals */}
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
            Every VALENCE LAB project combines thoughtful visual craft with dependable
            technical execution.
          </motion.p>
        </motion.div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US_DATA.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.42,
                delay: (index % 3) * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group rounded-3xl bg-white border border-[#EAEAEA] p-7 space-y-4 hover:border-[#1557F5] hover:-translate-y-1 transition-all duration-200"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#FAF9F8] border border-[#EAEAEA] text-[#1557F5] flex items-center justify-center group-hover:bg-[#1557F5] group-hover:text-white group-hover:border-[#1557F5] transition-colors duration-200">
                  {renderIcon(item.iconName)}
                </div>
                <span className="font-mono-num text-xs font-bold text-[#111111]/40">
                  {item.number}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-[#111111]">
                {item.title}
              </h3>

              <p className="text-sm text-[#111111]/75 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
