import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  SERVICES_DATA,
  ServiceItem,
  ProjectDemoItem,
  MASCOT_CENTERED_PRESENTER_IMAGE,
} from '../data/valenceData';
import {
  computeServicesStageState,
  computeSwipeFeedback,
  computeCardHoverFeedback,
} from '../utils/validation';
import { useInteractive3D } from '../utils/useInteractive3D';

interface ServicesSectionProps {
  onNavigate?: (sectionId: string) => void;
  onSelectServiceDetail?: (service: ServiceItem) => void;
  onPrefillService?: (serviceTitle: string) => void;
  _unusedProject?: ProjectDemoItem;
}

const STEP_INTERVAL_MS = 3200;

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onNavigate,
  onSelectServiceDetail,
}) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [stepTimerPercent, setStepTimerPercent] = useState<number>(0);
  const [catImgError, setCatImgError] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [isUserInteracting, setIsUserInteracting] = useState(false);

  // Live touch/pointer swipe state
  const [dragOffset, setDragOffset] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const touchStartPos = useRef<{
    x: number;
    y: number;
    isHorizontalLocked?: boolean;
  } | null>(null);

  // Live hover interaction state on the active card
  const [isCardHovered, setIsCardHovered] = useState<boolean>(false);
  const [cardHoverRelativePos, setCardHoverRelativePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const userInteractionTimeoutRef = useRef<number | null>(null);
  const { prefersReducedMotion } = useInteractive3D();

  // Track viewport breakpoint for desktop sticky scroll
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const lgQuery = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(lgQuery.matches);
    sync();
    lgQuery.addEventListener('change', sync);
    return () => lgQuery.removeEventListener('change', sync);
  }, []);

  // IntersectionObserver to detect when section is visible on screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsSectionVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsSectionVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll-driven scrubbing on both mobile and desktop views
  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;

    const updateScrollProgress = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const isLg = window.innerWidth >= 1024;
      const stickyOffset = isLg ? 80 : 56;
      const scrollableDistance = Math.max(1, rect.height - window.innerHeight);
      const raw = (stickyOffset - rect.top) / scrollableDistance;

      if (raw >= -0.05 && raw <= 1.05) {
        const clamped = Math.max(0, Math.min(1, raw));
        setScrollProgress((prev) =>
          Math.abs(prev - clamped) > 0.003 ? clamped : prev
        );
        const mappedIndex = Math.min(
          SERVICES_DATA.length - 1,
          Math.round(clamped * (SERVICES_DATA.length - 1))
        );
        setActiveStepIndex(mappedIndex);

        setIsUserInteracting(true);
        if (userInteractionTimeoutRef.current) {
          window.clearTimeout(userInteractionTimeoutRef.current);
        }
        userInteractionTimeoutRef.current = window.setTimeout(() => {
          setIsUserInteracting(false);
        }, 2200);
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollProgress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [prefersReducedMotion]);

  // Automated presentation animation when visible and not actively dragged or hovered
  useEffect(() => {
    if (!isSectionVisible || prefersReducedMotion || isUserInteracting || isDragging || isCardHovered) {
      return;
    }

    const startTime = Date.now();
    let animFrameId = 0;

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(1, elapsed / STEP_INTERVAL_MS);
      setStepTimerPercent(progress * 100);

      if (progress < 1) {
        animFrameId = window.requestAnimationFrame(tick);
      } else {
        setActiveStepIndex((prev) => (prev + 1) % SERVICES_DATA.length);
        setStepTimerPercent(0);
      }
    };

    animFrameId = window.requestAnimationFrame(tick);

    return () => {
      if (animFrameId) window.cancelAnimationFrame(animFrameId);
    };
  }, [isSectionVisible, prefersReducedMotion, isUserInteracting, isDragging, isCardHovered, activeStepIndex]);

  // Handler for explicit step selection (tabs, clicks, swipes)
  const handleSelectStep = useCallback(
    (index: number) => {
      setActiveStepIndex(index);
      setStepTimerPercent(0);
      setIsUserInteracting(true);
      setIsCardHovered(false);
      setCardHoverRelativePos({ x: 0, y: 0 });

      if (userInteractionTimeoutRef.current) {
        window.clearTimeout(userInteractionTimeoutRef.current);
      }
      userInteractionTimeoutRef.current = window.setTimeout(() => {
        setIsUserInteracting(false);
      }, 4500);

      if (!prefersReducedMotion) {
        const el = sectionRef.current;
        if (el) {
          const rect = el.getBoundingClientRect();
          const trackTop = window.scrollY + rect.top;
          const isLg = window.innerWidth >= 1024;
          const stickyOffset = isLg ? 80 : 56;
          const scrollableDistance = Math.max(1, rect.height - window.innerHeight);
          const targetProgress = index / Math.max(1, SERVICES_DATA.length - 1);
          const targetScrollY = trackTop - stickyOffset + targetProgress * scrollableDistance;

          window.scrollTo({
            top: Math.max(0, targetScrollY),
            behavior: 'smooth',
          });
        }
      }
    },
    [prefersReducedMotion]
  );

  // Interactive live touch & pointer swipe handlers with mascot feedback
  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    touchStartPos.current = { x: clientX, y: clientY, isHorizontalLocked: false };
    setIsDragging(true);
    setIsUserInteracting(true);
    setIsCardHovered(false);
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!touchStartPos.current) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const diffX = clientX - touchStartPos.current.x;
    const diffY = clientY - touchStartPos.current.y;

    if (!touchStartPos.current.isHorizontalLocked) {
      if (Math.abs(diffX) > 6 || Math.abs(diffY) > 6) {
        if (Math.abs(diffX) >= Math.abs(diffY)) {
          touchStartPos.current.isHorizontalLocked = true;
        } else {
          // Vertical page scrolling takes priority
          touchStartPos.current = null;
          setIsDragging(false);
          setDragOffset(0);
          return;
        }
      }
    }

    if (touchStartPos.current?.isHorizontalLocked) {
      if ('cancelable' in e && e.cancelable) {
        e.preventDefault();
      }
      setDragOffset(diffX);
    }
  };

  const handleTouchEnd = () => {
    if (!touchStartPos.current) {
      setIsDragging(false);
      setDragOffset(0);
      return;
    }

    const feedback = computeSwipeFeedback(dragOffset);
    if (feedback.isThresholdMet && feedback.targetStepDelta !== 0) {
      const nextIndex =
        feedback.targetStepDelta > 0
          ? (activeStepIndex + 1) % SERVICES_DATA.length
          : (activeStepIndex - 1 + SERVICES_DATA.length) % SERVICES_DATA.length;
      handleSelectStep(nextIndex);
    }

    setIsDragging(false);
    setDragOffset(0);
    touchStartPos.current = null;
  };

  const effectiveProgress = !prefersReducedMotion
    ? scrollProgress
    : activeStepIndex / Math.max(1, SERVICES_DATA.length - 1);

  const stageState = computeServicesStageState(
    effectiveProgress,
    SERVICES_DATA.length
  );

  const swipeFeedback = computeSwipeFeedback(dragOffset);

  const cardHover = computeCardHoverFeedback(
    isCardHovered && !isDragging && !prefersReducedMotion,
    cardHoverRelativePos.x,
    cardHoverRelativePos.y
  );

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative bg-[#FAF9F8] min-h-[200vh] sm:min-h-[215vh] lg:min-h-[230vh] scroll-mt-16"
      style={{ overflowX: 'clip' }}
    >
      <div className="sticky top-16 sm:top-20 flex flex-col justify-center py-6 sm:py-8 lg:py-9">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full flex flex-col items-center">
          {/* Section Header with Mask-Based Clip Reveal & Scroll-Triggered Animation */}
          <motion.div
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className="text-center space-y-1.5 sm:space-y-2 mb-3 sm:mb-4 lg:mb-5"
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
                02. OUR SERVICES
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
                className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111111] headline-balance"
              >
                WHAT CAN WE BUILD FOR YOU?
              </motion.h2>
            </div>
          </motion.div>

          {/* CENTERED 3D SMILING CAT STANDING STAGE + HANDS-SUPPORTED NAMES-ONLY CARDS */}
          <div
            data-testid="services-centered-stage"
            role="region"
            aria-label="Interactive services card stage. Swipe or use buttons to navigate."
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            onMouseDown={handleTouchStart}
            onMouseMove={isDragging ? handleTouchMove : undefined}
            onMouseUp={handleTouchEnd}
            onMouseLeave={isDragging ? handleTouchEnd : undefined}
            style={{ touchAction: 'pan-y' }}
            className="relative w-full max-w-[300px] sm:max-w-[370px] lg:max-w-[440px] mx-auto flex flex-col items-center justify-center perspective-container select-none cursor-grab active:cursor-grabbing"
          >
            {/* Grounded Centered Smiling Standing Cat:
                Responds live to touch-swipe gestures with dynamic lean and rotates head toward hovered card */}
            <div
              data-testid="services-presenter-cat"
              className="relative w-full preserve-3d animate-mascot-breathe"
              style={{
                transformOrigin: '50% 92%',
                transform: prefersReducedMotion
                  ? undefined
                  : `translate3d(${swipeFeedback.catTranslateX}px, ${
                      cardHover.isHovered ? 1.5 : 0
                    }px, 0) rotateX(${
                      stageState.catPose.rotateX + cardHover.catLookRotateX
                    }deg) rotateY(${
                      swipeFeedback.catRotateY + cardHover.catLookRotateY
                    }deg) rotateZ(${
                      stageState.catPose.rotateZ + swipeFeedback.catRotateZ
                    }deg) scale(${stageState.catPose.scale})`,
                transition: isDragging
                  ? 'transform 50ms linear'
                  : 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {!catImgError ? (
                <img
                  src={MASCOT_CENTERED_PRESENTER_IMAGE}
                  alt="VALENCE LAB 3D smiling orange ginger cat mascot standing centered in round yellow glasses, striped t-shirt, and neck headphones holding up service cards"
                  referrerPolicy="no-referrer"
                  onError={() => setCatImgError(true)}
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 62% 80% at 50% 51%, #000 50%, rgba(0, 0, 0, 0.5) 70%, transparent 88%)',
                    maskImage:
                      'radial-gradient(ellipse 62% 80% at 50% 51%, #000 50%, rgba(0, 0, 0, 0.5) 70%, transparent 88%)',
                  }}
                  className="w-full h-auto object-contain mix-blend-multiply brightness-[1.07] contrast-[1.05] select-none pointer-events-none"
                />
              ) : (
                <div className="aspect-3/4 w-full rounded-2xl bg-white border border-[#EAEAEA] flex flex-col items-center justify-center p-6 text-center">
                  <p className="font-display text-sm font-bold text-[#111111]">
                    VALENCE LAB
                  </p>
                </div>
              )}
            </div>

            {/* Natural Ground Contact Shadow Beneath Both Feet */}
            <div
              aria-hidden="true"
              className="w-[46%] h-3.5 -mt-5 rounded-full bg-[#111111]/12 blur-md pointer-events-none"
            />

            {/* MINIMAL NAMES-ONLY SERVICE CARDS RESTING DIRECTLY ON/ABOVE BOTH HANDS:
                Translates, tilts and pops up with hover scale effect */}
            <div
              aria-live="polite"
              className="absolute left-1/2 -translate-x-1/2 top-[46.5%] sm:top-[46.5%] lg:top-[46.5%] w-[215px] sm:w-[265px] lg:w-[308px] h-[50px] sm:h-[56px] lg:h-[62px] z-20 perspective-container"
            >
              {SERVICES_DATA.map((service, index) => {
                const isActive = index === activeStepIndex;
                const offset = index - activeStepIndex;
                const isHoverActive = isActive && cardHover.isHovered;

                let translateY = 0;
                let rotateX = 0;
                let rotateY = 0;
                let scale = 1;
                let opacity = 0;

                if (isActive) {
                  translateY = stageState.catPose.handOffsetY + (isHoverActive ? cardHover.cardLiftY : 0);
                  rotateX = isHoverActive ? cardHover.cardTiltX : 0;
                  rotateY = isHoverActive ? cardHover.cardTiltY : 0;
                  scale = isHoverActive ? cardHover.cardScale : 1;
                  opacity = 1;
                } else if (
                  offset > 0 ||
                  (activeStepIndex === SERVICES_DATA.length - 1 && index === 0)
                ) {
                  // Upcoming card descending smoothly into hands
                  translateY = 16;
                  rotateX = 10;
                  rotateY = 0;
                  scale = 0.94;
                  opacity = 0;
                } else {
                  // Exited card lifting away smoothly
                  translateY = -20;
                  rotateX = -10;
                  rotateY = 0;
                  scale = 0.94;
                  opacity = 0;
                }

                // If currently dragging, active card follows finger with dynamic tilt
                const liveCardX = isActive && isDragging ? swipeFeedback.cardTranslateX : 0;
                const liveCardRotateZ = isActive && isDragging ? swipeFeedback.cardRotateZ : 0;

                return (
                  <article
                    key={service.id}
                    data-testid={`service-card-${service.id}`}
                    aria-hidden={!isActive}
                    role={isActive && onSelectServiceDetail ? 'button' : undefined}
                    tabIndex={isActive && onSelectServiceDetail ? 0 : undefined}
                    onClick={
                      isActive && onSelectServiceDetail
                        ? (e) => {
                            if (Math.abs(dragOffset) > 8) return;
                            e.stopPropagation();
                            onSelectServiceDetail(service);
                          }
                        : undefined
                    }
                    onKeyDown={
                      isActive && onSelectServiceDetail
                        ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              onSelectServiceDetail(service);
                            }
                          }
                        : undefined
                    }
                    onMouseEnter={
                      isActive
                        ? (e) => {
                            if (isDragging) return;
                            const rect = e.currentTarget.getBoundingClientRect();
                            const relX = rect.width > 0 ? (e.clientX - rect.left) / rect.width - 0.5 : 0;
                            const relY = rect.height > 0 ? (e.clientY - rect.top) / rect.height - 0.5 : 0;
                            setCardHoverRelativePos({ x: relX, y: relY });
                            setIsCardHovered(true);
                          }
                        : undefined
                    }
                    onMouseMove={
                      isActive
                        ? (e) => {
                            if (isDragging) return;
                            const rect = e.currentTarget.getBoundingClientRect();
                            const relX = rect.width > 0 ? (e.clientX - rect.left) / rect.width - 0.5 : 0;
                            const relY = rect.height > 0 ? (e.clientY - rect.top) / rect.height - 0.5 : 0;
                            setCardHoverRelativePos({ x: relX, y: relY });
                          }
                        : undefined
                    }
                    onMouseLeave={
                      isActive
                        ? () => {
                            setIsCardHovered(false);
                            setCardHoverRelativePos({ x: 0, y: 0 });
                          }
                        : undefined
                    }
                    style={{
                      opacity: prefersReducedMotion ? (isActive ? 1 : 0) : opacity,
                      zIndex: isActive ? 20 : 10,
                      transform: prefersReducedMotion
                        ? isActive
                          ? 'translate3d(0, 0, 0)'
                          : 'translate3d(0, 10px, 0)'
                        : `translate3d(${liveCardX}px, ${translateY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${liveCardRotateZ}deg) scale(${scale})`,
                      transition: isDragging && isActive
                        ? 'none'
                        : isHoverActive
                        ? 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 280ms cubic-bezier(0.16, 1, 0.3, 1), border-color 240ms ease'
                        : 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1), opacity 320ms ease-out, box-shadow 280ms ease, border-color 240ms ease',
                    }}
                    className={`preserve-3d absolute inset-0 rounded-xl bg-white px-3 sm:px-5 flex items-center justify-center overflow-hidden ${
                      isActive
                        ? isHoverActive
                          ? 'border border-[#1557F5]/70 shadow-[0_24px_46px_-10px_rgba(21,87,245,0.32),0_0_26px_-4px_rgba(21,87,245,0.22)] ring-2 ring-[#1557F5]/20 cursor-pointer'
                          : 'border border-[#EAEAEA] shadow-[0_16px_30px_-10px_rgba(17,17,17,0.16)] cursor-pointer'
                        : 'border border-[#EAEAEA] pointer-events-none'
                    }`}
                  >
                    {/* Subtle Electric-Blue Pointer-Tracked Glass Glow on Hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                      style={{
                        opacity: isHoverActive ? 1 : 0,
                        background: `radial-gradient(190px circle at ${Math.round(
                          (cardHoverRelativePos.x + 0.5) * 100
                        )}% ${Math.round(
                          (cardHoverRelativePos.y + 0.5) * 100
                        )}%, rgba(21, 87, 245, 0.12), rgba(21, 87, 245, 0.03) 55%, transparent 80%)`,
                      }}
                    />

                    <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-2.5 text-center whitespace-nowrap pointer-events-none">
                      <span className="inline-block overflow-hidden relative">
                        <motion.span
                          key={`num-${service.number}-${isActive}`}
                          initial={prefersReducedMotion ? false : { y: isActive ? 10 : 0, opacity: isActive ? 0.3 : 1 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="inline-block font-mono-num text-[11px] sm:text-xs font-bold tracking-wider text-[#1557F5] shrink-0"
                        >
                          {service.number}
                        </motion.span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-xs sm:text-sm font-bold text-[#111111]/30 shrink-0"
                      >
                        —
                      </span>
                      <h3
                        className={`font-display text-xs sm:text-sm lg:text-base font-extrabold tracking-normal uppercase transition-colors duration-200 ${
                          isHoverActive ? 'text-[#1557F5]' : 'text-[#111111]'
                        }`}
                      >
                        {service.shortTitle}
                      </h3>
                    </div>
                  </article>
                );
              })}

              {/* Subtle Soft Contact Shadow Cast Below the Card onto the Palms:
                  Tracks horizontal swipe offset and adapts on card lift */}
              <div
                aria-hidden="true"
                className="w-[78%] h-2 mx-auto mt-[49px] sm:mt-[55px] lg:mt-[61px] rounded-full bg-[#111111]/14 blur-xs pointer-events-none"
                style={{
                  opacity: cardHover.isHovered ? swipeFeedback.shadowOpacity * 0.8 : swipeFeedback.shadowOpacity,
                  transform: prefersReducedMotion
                    ? undefined
                    : `translate3d(${swipeFeedback.shadowTranslateX}px, ${stageState.catPose.handOffsetY}px, 0) scale(${
                        isSectionVisible ? (cardHover.isHovered ? 0.94 : 1) : 0.8
                      })`,
                  transition: isDragging
                    ? 'none'
                    : 'transform 200ms ease, opacity 200ms ease',
                }}
              />
            </div>

            {/* Desktop Navigation Chevrons (Hidden on mobile so visitors swipe cleanly) */}
            <div
              data-testid="services-chevron-controls"
              className="hidden md:flex absolute top-[48%] -translate-y-1/2 w-full px-1 items-center justify-between pointer-events-none z-30"
            >
              <button
                type="button"
                aria-label="Previous service"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectStep(
                    (activeStepIndex - 1 + SERVICES_DATA.length) % SERVICES_DATA.length
                  );
                }}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 border border-[#EAEAEA] shadow-sm text-[#111111]/70 hover:text-[#1557F5] hover:border-[#1557F5] flex items-center justify-center pointer-events-auto transition-transform active:scale-90 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
              <button
                type="button"
                aria-label="Next service"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectStep((activeStepIndex + 1) % SERVICES_DATA.length);
                }}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 border border-[#EAEAEA] shadow-sm text-[#111111]/70 hover:text-[#1557F5] hover:border-[#1557F5] flex items-center justify-center pointer-events-auto transition-transform active:scale-90 cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>

          {/* Direct Subpage Actions for Active Service & Full Services Index */}
          {(onSelectServiceDetail || onNavigate) && (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
              {onSelectServiceDetail && (
                <button
                  type="button"
                  onClick={() =>
                    onSelectServiceDetail(SERVICES_DATA[activeStepIndex] ?? SERVICES_DATA[0])
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1557F5] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    Inspect {(SERVICES_DATA[activeStepIndex] ?? SERVICES_DATA[0]).shortTitle}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}

              {onNavigate && (
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#111111]/75 hover:text-[#1557F5] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore All Services</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}

          {/* Step Index Selector & Active Progress Rail (Visually hidden per user request; internal state, gestures & logic fully preserved) */}
          <div className="sr-only" aria-hidden="true">
            <div
              role="tablist"
              aria-label="Service steps 01 to 05"
              className="flex items-center gap-2"
            >
              {SERVICES_DATA.map((service, idx) => {
                const isActive = activeStepIndex === idx;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    tabIndex={-1}
                    aria-selected={isActive}
                    aria-label={`${service.number} — ${service.shortTitle}`}
                    data-testid={`service-step-tab-${service.id}`}
                    onClick={() => handleSelectStep(idx)}
                    className={`w-10 h-10 rounded-xl font-mono-num text-xs font-bold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer border ${
                      isActive
                        ? 'bg-[#1557F5] border-[#1557F5] text-white shadow-sm scale-105 ring-2 ring-[#1557F5]/25'
                        : 'bg-white border-[#EAEAEA] text-[#111111]/70 hover:border-[#1557F5] hover:text-[#111111]'
                    }`}
                  >
                    {service.number}
                  </button>
                );
              })}
            </div>

            {/* Continuous Smooth Progress Rail */}
            <div className="w-36 h-1 rounded-full bg-[#EAEAEA] overflow-hidden">
              <div
                className="h-full bg-[#1557F5] rounded-full transition-all duration-100 ease-linear"
                style={{
                  width: `${Math.max(
                    15,
                    Math.round(effectiveProgress * 85 + 15)
                  )}%`,
                }}
              />
            </div>

            {/* Friendly gesture hint for mobile visitors */}
            <p className="text-[11px] font-medium text-[#111111]/45 sm:hidden select-none">
              Scroll, swipe or tap to explore services
            </p>
          </div>

          {/* Non-JS Fallback Showing All 5 Service Names Only */}
          <noscript>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 w-full max-w-5xl">
              {SERVICES_DATA.map((service) => (
                <div
                  key={service.id}
                  className="rounded-xl bg-white border border-[#EAEAEA] px-5 py-4 flex items-center justify-center gap-2.5"
                >
                  <span className="font-mono-num text-xs font-bold text-[#1557F5]">
                    {service.number}
                  </span>
                  <span aria-hidden="true" className="text-[#111111]/30">
                    —
                  </span>
                  <h3 className="font-display text-sm font-extrabold uppercase text-[#111111]">
                    {service.shortTitle}
                  </h3>
                </div>
              ))}
            </div>
          </noscript>
        </div>
      </div>
    </section>
  );
};
