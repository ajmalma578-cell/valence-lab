import React, { useState, useEffect, useRef } from 'react';
import { useInteractive3D } from '../utils/useInteractive3D';
import { AboutEcosystem3D } from './AboutEcosystem3D';

interface AboutSectionProps {
  onNavigate: (sectionId: string) => void;
  onPrefillService?: (serviceTitle: string) => void;
  showBlueprint?: boolean;
  isStandalonePage?: boolean;
  compactHome?: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onNavigate,
  isStandalonePage = false,
  compactHome = false,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const { prefersReducedMotion } = useInteractive3D();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );

    revealObserver.observe(el);

    return () => {
      revealObserver.disconnect();
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`relative bg-[#FAF9F8] scroll-mt-16 ${
        isStandalonePage ? 'pt-8 pb-16 md:pt-12 md:pb-24' : 'py-14 md:py-20'
      }`}
      style={{ overflowX: 'clip' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {isStandalonePage && (
          <div className="mb-8 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#111111]/70 hover:text-[#1557F5] transition-colors cursor-pointer"
            >
              <span>← Back to Home</span>
            </button>
            <span className="text-xs font-semibold text-[#111111]/45">
              VALENCE LAB / About
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Existing About Heading and Description (Unchanged) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <div
                className={`text-xs font-bold tracking-wider uppercase text-[#1557F5] ${
                  prefersReducedMotion ? '' : 'transition-all duration-500 ease-out'
                } ${
                  isVisible || prefersReducedMotion
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-2'
                }`}
              >
                01. ABOUT VALENCE LAB
              </div>

              <h2
                className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#111111] leading-[1.1] headline-balance ${
                  prefersReducedMotion ? '' : 'transition-all duration-500 ease-out delay-75'
                } ${
                  isVisible || prefersReducedMotion
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-3'
                }`}
              >
                WE TURN IDEAS INTO DIGITAL EXPERIENCES.
              </h2>

              <p
                className={`text-lg sm:text-xl font-medium text-[#111111] leading-relaxed ${
                  prefersReducedMotion ? '' : 'transition-all duration-500 ease-out delay-150'
                } ${
                  isVisible || prefersReducedMotion
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-2'
                }`}
              >
                At VALENCE LAB, we create digital experiences that help businesses grow,
                connect with customers and build a strong online presence.
              </p>

              {!compactHome && (
                <p
                  className={`text-base text-[#111111]/75 leading-relaxed ${
                    prefersReducedMotion ? '' : 'transition-all duration-500 ease-out delay-200'
                  } ${
                    isVisible || prefersReducedMotion
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-2'
                  }`}
                >
                  VALENCE LAB helps businesses and individuals establish a professional online
                  presence through modern website development, customised ERP systems,
                  e-commerce platforms, personal portfolio websites and SEO services.
                </p>
              )}
            </div>

            {/* Existing Architectural Principles */}
            <div className="pt-6 border-t border-[#EAEAEA] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <h3 className="font-display text-base font-bold text-[#111111]">
                  Built for Real Outcomes
                </h3>
                {!compactHome && (
                  <p className="text-sm text-[#111111]/70 leading-relaxed">
                    Whether launching a first company website or streamlining internal operations
                    with a custom ERP interface, every layout is built for clarity and speed.
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-base font-bold text-[#111111]">
                  Distinctive Brand Craft
                </h3>
                {!compactHome && (
                  <p className="text-sm text-[#111111]/70 leading-relaxed">
                    We pair bold typography and clean white space with responsive engineering so
                    your digital presence stands out immediately.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive 3D Rotating Geometric Structure & Eight Orbiting Software Icons */}
          <div className="lg:col-span-7 flex items-center justify-center py-2 lg:py-0">
            <AboutEcosystem3D
              isVisible={isVisible}
              prefersReducedMotion={prefersReducedMotion}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
