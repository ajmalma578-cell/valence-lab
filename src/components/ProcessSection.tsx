import React, { useState, useEffect, useRef, useCallback, useId } from 'react';
import { Check } from 'lucide-react';
import { PROCESS_STEPS_DATA, VALENCE_INSTAGRAM_DM_URL } from '../data/valenceData';
import { computeProcessBulbState, ProcessBulbState } from '../utils/validation';
import { useInteractive3D } from '../utils/useInteractive3D';

interface ProcessSectionProps {
  onNavigate?: (sectionId: string) => void;
}

interface ElectricBlueBulbProps {
  bulbState: ProcessBulbState;
  prefersReducedMotion: boolean;
  size?: 'mobile' | 'desktop';
}

const ElectricBlueLightBulb: React.FC<ElectricBlueBulbProps> = ({
  bulbState,
  prefersReducedMotion,
  size = 'desktop',
}) => {
  const rawId = useId().replace(/:/g, '');
  const {
    filamentGlow,
    coreIllumination,
    haloOpacity,
    raysOpacity,
    particlesOpacity,
    pulseTravel,
  } = bulbState;

  const isGlowing = filamentGlow > 0.05;
  const pulseCy = 258 - pulseTravel * 118;
  const isMobileSize = size === 'mobile';

  return (
    <div
      className={`relative flex items-center justify-center select-none ${
        isMobileSize
          ? 'w-[175px] sm:w-[210px] h-[235px] sm:h-[280px] shrink-0'
          : 'w-[270px] xl:w-[300px] h-[365px] xl:h-[405px]'
      }`}
    >
      {/* Layer 1: Multi-Stop Electric-Blue Radial Ambient Halo (No Yellow / No Orange) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{
          opacity: haloOpacity,
          transform: `scale(${0.8 + coreIllumination * 0.36})`,
          transition: prefersReducedMotion ? undefined : 'opacity 180ms ease-out',
        }}
      >
        <div
          className={`w-full h-full rounded-full ${
            !prefersReducedMotion && isGlowing ? 'vl-bulb-ambient-pulse' : ''
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 36%, rgba(21, 87, 245, 0.32) 0%, rgba(164, 194, 255, 0.2) 26%, rgba(21, 87, 245, 0.08) 52%, transparent 74%)',
          }}
        />
      </div>

      {/* Layer 2: Subtle Rotating Electric-Blue Light Particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{
          opacity: particlesOpacity,
          transition: prefersReducedMotion ? undefined : 'opacity 260ms ease-out',
        }}
      >
        <svg
          viewBox="0 0 280 280"
          className={`${
            isMobileSize ? 'w-[185px] h-[185px] -mt-10' : 'w-[265px] h-[265px] -mt-14'
          } overflow-visible`}
          fill="none"
        >
          <g className={prefersReducedMotion ? '' : 'vl-bulb-orbit-slow'}>
            <circle cx="140" cy="140" r="106" stroke="#1557F5" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="3 9" />
            <circle cx="140" cy="34" r="2.4" fill="#1557F5" fillOpacity="0.85" />
            <circle cx="240" cy="112" r="1.8" fill="#1557F5" fillOpacity="0.6" />
            <circle cx="62" cy="212" r="2" fill="#FFFFFF" stroke="#1557F5" strokeWidth="1" />
            <circle cx="212" cy="218" r="1.5" fill="#1557F5" fillOpacity="0.7" />
          </g>
          <g className={prefersReducedMotion ? '' : 'vl-bulb-orbit-reverse'}>
            <circle cx="140" cy="140" r="122" stroke="#EAEAEA" strokeOpacity="0.7" strokeWidth="0.8" strokeDasharray="2 14" />
            <circle cx="24" cy="126" r="1.7" fill="#1557F5" fillOpacity="0.65" />
            <circle cx="256" cy="158" r="2.1" fill="#1557F5" fillOpacity="0.55" />
            <circle cx="164" cy="20" r="1.4" fill="#FFFFFF" stroke="#1557F5" strokeWidth="0.9" />
          </g>
        </svg>
      </div>

      {/* Layer 3: Studio Product-Render 3D Electric-Blue Glass Light Bulb SVG */}
      <svg
        viewBox="0 0 280 380"
        className="relative z-10 w-full h-full overflow-visible"
        fill="none"
        role="img"
        aria-label={`VALENCE LAB 3D electric-blue light bulb illumination at ${Math.round(
          filamentGlow * 100
        )}% brightness`}
      >
        <defs>
          {/* Outer Glass Ambient & Fresnel Shading */}
          <radialGradient id={`glassBody-${rawId}`} cx="42%" cy="34%" r="64%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="52%" stopColor="#FAF9F8" stopOpacity="0.52" />
            <stop offset="84%" stopColor="#EAEAEA" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#D6E2FF" stopOpacity="0.78" />
          </radialGradient>

          {/* Blue-White Internal Glass Illumination */}
          <radialGradient id={`blueCore-${rawId}`} cx="50%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="28%" stopColor="#DCE7FF" stopOpacity="0.92" />
            <stop offset="62%" stopColor="#1557F5" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#1557F5" stopOpacity="0" />
          </radialGradient>

          {/* Specular Softbox Glass Highlights */}
          <linearGradient id={`glassHighlight-${rawId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#1557F5" stopOpacity="0.06" />
          </linearGradient>

          {/* Metallic Silver-White Screw Base Gradient (Horizontal Cylinder Shading) */}
          <linearGradient id={`metalBase-${rawId}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9AA1AE" />
            <stop offset="20%" stopColor="#E6E8EC" />
            <stop offset="44%" stopColor="#FFFFFF" />
            <stop offset="72%" stopColor="#C8CDD6" />
            <stop offset="100%" stopColor="#8C93A0" />
          </linearGradient>

          {/* Metallic Screw Thread Groove Shading */}
          <linearGradient id={`metalGroove-${rawId}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6D7480" />
            <stop offset="35%" stopColor="#AEB4BF" />
            <stop offset="55%" stopColor="#D4D8DF" />
            <stop offset="100%" stopColor="#6B727E" />
          </linearGradient>

          {/* Electric-Blue & Blue-White Filament Bloom Filter */}
          <filter
            id={`filamentGlow-${rawId}`}
            x="-45%"
            y="-45%"
            width="190%"
            height="190%"
          >
            <feGaussianBlur stdDeviation="4.5" result="blur1" />
            <feGaussianBlur stdDeviation="11" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Soft Contact Shadow Blur */}
          <filter id={`shadowBlur-${rawId}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" />
          </filter>

          {/* Clip Path for Bulb Glass Interior */}
          <clipPath id={`bulbShellClip-${rawId}`}>
            <path d="M140 42 C82 42 48 84 48 136 C48 176 74 202 88 232 C95 247 98 260 98 270 L182 270 C182 260 185 247 192 232 C206 202 232 176 232 136 C232 84 198 42 140 42 Z" />
          </clipPath>
        </defs>

        {/* Ground Contact Shadow Beneath Base */}
        <ellipse
          cx="140"
          cy="358"
          rx="44"
          ry="8"
          fill="#111111"
          fillOpacity={0.11 + coreIllumination * 0.04}
          filter={`url(#shadowBlur-${rawId})`}
        />
        <ellipse
          cx="140"
          cy="358"
          rx="54"
          ry="10"
          fill="#1557F5"
          fillOpacity={haloOpacity * 0.16}
          filter={`url(#shadowBlur-${rawId})`}
        />

        {/* Restrained Electric-Blue Radial Rays at Launch Brightness */}
        <g
          aria-hidden="true"
          style={{
            opacity: raysOpacity,
            transition: prefersReducedMotion ? undefined : 'opacity 220ms ease-out',
          }}
        >
          {[
            { x1: 140, y1: 14, x2: 140, y2: 28 },
            { x1: 204, y1: 30, x2: 196, y2: 42 },
            { x1: 250, y1: 76, x2: 238, y2: 84 },
            { x1: 266, y1: 138, x2: 252, y2: 138 },
            { x1: 248, y1: 196, x2: 235, y2: 189 },
            { x1: 76, y1: 30, x2: 84, y2: 42 },
            { x1: 30, y1: 76, x2: 42, y2: 84 },
            { x1: 14, y1: 138, x2: 28, y2: 138 },
            { x1: 32, y1: 196, x2: 45, y2: 189 },
          ].map((ray, i) => (
            <line
              key={i}
              x1={ray.x1}
              y1={ray.y1}
              x2={ray.x2}
              y2={ray.y2}
              stroke="#1557F5"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeOpacity="0.65"
            />
          ))}
        </g>

        {/* Glass Shell Base Silhouette + Internal Volumetric Illumination */}
        <g clipPath={`url(#bulbShellClip-${rawId})`}>
          {/* Unlit cool studio glass body */}
          <rect x="44" y="38" width="192" height="238" fill={`url(#glassBody-${rawId})`} />

          {/* Internal Blue-White Light Spreading Through Glass */}
          <ellipse
            cx="140"
            cy="132"
            rx={62 + coreIllumination * 34}
            ry={68 + coreIllumination * 42}
            fill={`url(#blueCore-${rawId})`}
            style={{ opacity: coreIllumination }}
          />

          {/* Subtle Blue Fresnel Rim Inside Glass */}
          <path
            d="M140 42 C82 42 48 84 48 136 C48 176 74 202 88 232 C95 247 98 260 98 270 L182 270 C182 260 185 247 192 232 C206 202 232 176 232 136 C232 84 198 42 140 42 Z"
            stroke="#1557F5"
            strokeOpacity={0.1 + coreIllumination * 0.45}
            strokeWidth="5"
          />

          {/* Internal Glass Pinch Stem & Exhaust Tube */}
          <path
            d="M114 270 L124 218 C126 204 131 196 140 196 C149 196 154 204 156 218 L166 270 Z"
            fill="#FFFFFF"
            fillOpacity="0.45"
            stroke="#EAEAEA"
            strokeWidth="1.2"
          />
          <path
            d="M133 270 L135 204 L145 204 L147 270"
            stroke="#1557F5"
            strokeOpacity={0.14 + filamentGlow * 0.28}
            strokeWidth="1"
          />

          {/* Twin Lead-In Wires & Support Anchors */}
          <path
            d="M126 266 L124 202 L110 152"
            stroke="#111111"
            strokeOpacity="0.42"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M154 266 L156 202 L170 152"
            stroke="#111111"
            strokeOpacity="0.42"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Subtle Center Molybdenum Support Arm */}
          <path
            d="M140 198 L140 144 M140 144 L126 126 M140 144 L154 126"
            stroke="#1557F5"
            strokeOpacity={0.28 + filamentGlow * 0.3}
            strokeWidth="1"
            strokeLinecap="round"
          />

          {/* Stage 02 — Design: Electric-Blue Pulse Traveling Up Stem Toward Filament */}
          {pulseTravel > 0 && (
            <g aria-hidden="true">
              <circle
                cx="140"
                cy={pulseCy}
                r={5 + (1 - pulseTravel) * 3}
                fill="#1557F5"
                fillOpacity={0.45 * (1 - Math.abs(pulseTravel - 0.5) * 1.4)}
                filter={`url(#filamentGlow-${rawId})`}
              />
              <circle
                cx="140"
                cy={pulseCy}
                r="2.8"
                fill="#FFFFFF"
                fillOpacity={0.95}
              />
            </g>
          )}

          {/* Coiled Electric-Blue Filament — Always Visible Structure (Unlit in Stage 01) */}
          <path
            d="M110 152 C112 134 118 124 122 130 C126 136 125 144 129 124 C132 110 137 126 140 120 C143 114 148 110 151 124 C155 144 154 136 158 130 C162 124 168 134 170 152"
            stroke="#1557F5"
            strokeOpacity={0.48 + filamentGlow * 0.52}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Illuminated Electric-Blue Filament Bloom Layer */}
          <path
            d="M110 152 C112 134 118 124 122 130 C126 136 125 144 129 124 C132 110 137 126 140 120 C143 114 148 110 151 124 C155 144 154 136 158 130 C162 124 168 134 170 152"
            stroke="#1557F5"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#filamentGlow-${rawId})`}
            style={{ opacity: filamentGlow }}
          />

          {/* White-Blue Incandescent Electric Core Inside Filament */}
          <path
            d="M110 152 C112 134 118 124 122 130 C126 136 125 144 129 124 C132 110 137 126 140 120 C143 114 148 110 151 124 C155 144 154 136 158 130 C162 124 168 134 170 152"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: filamentGlow * 0.96 }}
          />

          {/* Glass Reflections: Left Softbox Crescent & Right Specular Glint */}
          <path
            d="M84 74 C67 96 60 128 66 164 C69 180 78 198 84 210 C80 186 76 164 76 138 C76 112 81 92 94 74 C91 72 87 72 84 74 Z"
            fill={`url(#glassHighlight-${rawId})`}
            fillOpacity={0.72 + coreIllumination * 0.25}
          />
          <path
            d="M198 76 C210 94 215 114 214 140"
            stroke="#FFFFFF"
            strokeOpacity={0.68 + coreIllumination * 0.28}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <ellipse
            cx="104"
            cy="72"
            rx="14"
            ry="6"
            transform="rotate(-24 104 72)"
            fill="#FFFFFF"
            fillOpacity={0.62 + coreIllumination * 0.25}
          />
        </g>

        {/* Crisp Outer Glass Rim Outline */}
        <path
          d="M140 42 C82 42 48 84 48 136 C48 176 74 202 88 232 C95 247 98 260 98 270 L182 270 C182 260 185 247 192 232 C206 202 232 176 232 136 C232 84 198 42 140 42 Z"
          stroke={isGlowing ? '#1557F5' : '#D2D6DE'}
          strokeOpacity={isGlowing ? 0.26 + coreIllumination * 0.42 : 0.9}
          strokeWidth="1.6"
        />

        {/* Metallic Silver-White Screw Base & Dark Collar Ring */}
        <g>
          {/* Precision Collar Gasket */}
          <rect x="96" y="268" width="88" height="10" rx="4" fill="#111111" />
          <rect x="108" y="270" width="24" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.24" />

          {/* Main Metallic Cylinder Body */}
          <rect
            x="101"
            y="278"
            width="78"
            height="48"
            rx="8"
            fill={`url(#metalBase-${rawId})`}
            stroke="#B6BCC7"
            strokeWidth="1"
          />

          {/* Helical Silver-White Screw Thread Ribs */}
          {[286, 297, 308, 319].map((yPos) => (
            <g key={yPos}>
              <path
                d={`M99 ${yPos} Q140 ${yPos + 4.5} 181 ${yPos - 1}`}
                stroke={`url(#metalGroove-${rawId})`}
                strokeWidth="3.4"
                strokeLinecap="round"
              />
              <path
                d={`M102 ${yPos - 1.5} Q140 ${yPos + 3} 178 ${yPos - 2.5}`}
                stroke="#FFFFFF"
                strokeOpacity="0.82"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* Ceramic Insulator Taper */}
          <path
            d="M108 326 L172 326 L158 340 L122 340 Z"
            fill="#EAEAEA"
            stroke="#C8CDD6"
            strokeWidth="1"
          />

          {/* Bottom Contact Terminal */}
          <path d="M126 340 L154 340 L147 348 L133 348 Z" fill="#111111" />
        </g>
      </svg>
    </div>
  );
};

export const ProcessSection: React.FC<ProcessSectionProps> = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageTrackRef = useRef<HTMLDivElement | null>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [manualStageIndex, setManualStageIndex] = useState<number | null>(null);

  const lastClickScrollYRef = useRef<number | null>(null);
  const rafIdRef = useRef<number>(0);

  const { prefersReducedMotion } = useInteractive3D();

  // IntersectionObserver for section entrance reveal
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
      { threshold: 0.06 }
    );

    revealObserver.observe(el);

    return () => {
      revealObserver.disconnect();
    };
  }, []);

  // Scroll-driven bulb illumination progress via requestAnimationFrame (bidirectional)
  useEffect(() => {
    if (prefersReducedMotion) return;

    const updateScroll = () => {
      rafIdRef.current = 0;
      const secEl = sectionRef.current;
      const trackEl = stageTrackRef.current || secEl;
      if (!secEl || !trackEl) return;

      // Clear manual click lock once visitor resumes vertical scrolling
      if (
        lastClickScrollYRef.current !== null &&
        Math.abs(window.scrollY - lastClickScrollYRef.current) > 45
      ) {
        lastClickScrollYRef.current = null;
        setManualStageIndex(null);
      }

      const vh = window.innerHeight || 800;
      const secRect = secEl.getBoundingClientRect();

      // Guarantee clean boundary states when completely above or below #process
      if (secRect.top > vh + 240) {
        setScrollProgress((prev) => (prev !== 0 ? 0 : prev));
        return;
      }
      if (secRect.bottom < -240) {
        setScrollProgress((prev) => (prev !== 1 ? 1 : prev));
        return;
      }

      const firstCard = stepRefs.current[0];
      const lastCard = stepRefs.current[PROCESS_STEPS_DATA.length - 1];
      let clamped = 0;

      if (firstCard && lastCard) {
        const firstTop = firstCard.getBoundingClientRect().top;
        const lastTop = lastCard.getBoundingClientRect().top;
        const isDesktop = window.innerWidth >= 1024;
        const focusY = isDesktop
          ? Math.min(255, vh * 0.32)
          : Math.round(vh * 0.56);
        const span = Math.max(220, lastTop - firstTop);
        const raw = (focusY - firstTop) / span;
        clamped = Math.max(0, Math.min(1, raw));
      } else {
        const rect = trackEl.getBoundingClientRect();
        const startY = vh * 0.45;
        const distance = Math.max(220, rect.height - vh * 0.35);
        clamped = Math.max(0, Math.min(1, (startY - rect.top) / distance));
      }

      setScrollProgress((prev) =>
        Math.abs(prev - clamped) > 0.004 ? clamped : prev
      );
    };

    const onScroll = () => {
      if (!rafIdRef.current) {
        rafIdRef.current = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [prefersReducedMotion]);

  const handleSelectStage = useCallback((index: number) => {
    setManualStageIndex(index);
    const stageTargets = [0.05, 0.36, 0.66, 0.98];
    const targetProgress = stageTargets[index] ?? 0;
    setScrollProgress(targetProgress);

    if (typeof window !== 'undefined') {
      lastClickScrollYRef.current = window.scrollY;
      const targetEl = stepRefs.current[index];
      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const mobileStickyOffset = 73 + Math.min(360, Math.max(240, vh * 0.44)) + 16;
        const headerOffset = window.innerWidth < 1024 ? mobileStickyOffset : 140;
        if (rect.top < headerOffset || rect.bottom > vh - 24) {
          const desiredTop = window.scrollY + rect.top - headerOffset;
          window.scrollTo({
            top: Math.max(0, desiredTop),
            behavior: 'smooth',
          });
          lastClickScrollYRef.current = Math.max(0, desiredTop);
        }
      }
    }
  }, []);

  const effectiveProgress =
    manualStageIndex !== null
      ? [0.05, 0.36, 0.66, 0.98][manualStageIndex] ?? 0
      : prefersReducedMotion
      ? 0.98
      : scrollProgress;

  const bulbState = computeProcessBulbState(effectiveProgress);
  const activeStepIndex = bulbState.activeStageIndex;
  const activeStep = PROCESS_STEPS_DATA[activeStepIndex] ?? PROCESS_STEPS_DATA[0];
  const lineProgress = bulbState.clampedProgress;

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-14 md:py-20 bg-[#FAF9F8] scroll-mt-16"
      style={{ overflowX: 'clip' }}
    >
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Heading & Original Intro */}
        <div className="max-w-2xl space-y-4 mb-10 lg:mb-14">
          <div
            className={`text-xs font-bold tracking-wider uppercase text-[#1557F5] ${
              prefersReducedMotion ? '' : 'transition-all duration-500 ease-out'
            } ${
              isVisible || prefersReducedMotion
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-2'
            }`}
          >
            05. OUR PROCESS
          </div>

          <h2
            className={`font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111111] headline-balance ${
              prefersReducedMotion ? '' : 'transition-all duration-500 ease-out delay-75'
            } ${
              isVisible || prefersReducedMotion
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-3'
            }`}
          >
            FROM IDEA TO ONLINE.
          </h2>

          <p
            className={`text-base sm:text-lg text-[#111111]/75 leading-relaxed ${
              prefersReducedMotion ? '' : 'transition-all duration-500 ease-out delay-150'
            } ${
              isVisible || prefersReducedMotion
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-2'
            }`}
          >
            A transparent four-stage workflow designed to move your project from initial
            concept to polished launch without guesswork.
          </p>
        </div>

        {/* Two-Column Sticky Bulb + Vertical Process Stages Track */}
        <div
          ref={stageTrackRef}
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* MOBILE / TABLET HALF-SCREEN STICKY BULB STAGE (< lg) — Bulb & Animation Only, Top Half Fixed While Bottom Half Scrolls */}
          <div
            data-testid="process-mobile-sticky-bulb"
            className="lg:hidden sticky top-[73px] md:top-[69px] z-20 -mx-6 px-6 h-[44svh] min-h-[240px] max-h-[360px] bg-[#FAF9F8] flex items-center justify-center"
          >
            <ElectricBlueLightBulb
              bulbState={bulbState}
              prefersReducedMotion={prefersReducedMotion}
              size="mobile"
            />
            {/* Soft seamless bottom fade so scrolling stage cards glide cleanly beneath the bulb half */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -bottom-6 h-6 bg-gradient-to-b from-[#FAF9F8] to-transparent"
            />
          </div>

          {/* DESKTOP STICKY 3D ELECTRIC-BLUE BULB STAGE (LEFT COLUMN, lg+) — Pure Bulb & Animation Only */}
          <div
            data-testid="process-desktop-sticky-bulb"
            className="hidden lg:flex lg:col-span-5 lg:sticky lg:top-28 items-center justify-center py-6"
          >
            <ElectricBlueLightBulb
              bulbState={bulbState}
              prefersReducedMotion={prefersReducedMotion}
              size="desktop"
            />
          </div>

          {/* RIGHT COLUMN: Vertical Four Process Stages + Segmented Ring-Ring Pipe Conduit */}
          <div className="lg:col-span-7 relative">
            <div
              data-testid="process-vertical-progress-bar"
              className="flex flex-col gap-6 sm:gap-8 relative"
            >
              {PROCESS_STEPS_DATA.map((step, index) => {
                const isActive = activeStepIndex === index;
                const isCompleted = index < activeStepIndex;
                const hasNextStage = index < PROCESS_STEPS_DATA.length - 1;
                const segmentCount = Math.max(1, PROCESS_STEPS_DATA.length - 1);
                const segmentFill = hasNextStage
                  ? Math.max(0, Math.min(1, lineProgress * segmentCount - index))
                  : 0;
                const isPipeLit = segmentFill > 0.02;
                const isPipeFull = segmentFill >= 0.98;

                return (
                  <div
                    key={step.number}
                    ref={(el) => {
                      stepRefs.current[index] = el;
                    }}
                    className={`relative flex items-stretch gap-4 sm:gap-6 ${
                      prefersReducedMotion ? '' : 'transition-all duration-500 ease-out'
                    } ${
                      isVisible || prefersReducedMotion
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-4'
                    }`}
                    style={
                      prefersReducedMotion
                        ? undefined
                        : { transitionDelay: `${index * 80}ms` }
                    }
                  >
                    {/* Left Node + Premium Small Ring-Ring Pipe Conduit Column */}
                    <div className="flex flex-col items-center shrink-0">
                      {/* Sequential Number Indicator Node */}
                      <button
                        type="button"
                        onClick={() => handleSelectStage(index)}
                        aria-current={isActive ? 'step' : undefined}
                        aria-label={`Select stage ${step.number} ${step.title}`}
                        data-testid={`process-node-${step.number}`}
                        className={`relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl font-mono-num text-base sm:text-lg font-bold flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557F5] ${
                          prefersReducedMotion ? '' : 'transition-all duration-300 ease-out'
                        } ${
                          isActive
                            ? 'bg-[#1557F5] text-white border-2 border-[#1557F5] shadow-[0_10px_24px_-6px_rgba(21,87,245,0.45)] ring-4 ring-[#1557F5]/15'
                            : isCompleted
                            ? 'bg-[#1557F5]/10 text-[#1557F5] border-2 border-[#1557F5]'
                            : 'bg-white text-[#111111]/65 border-2 border-[#EAEAEA] hover:border-[#1557F5]/70 hover:text-[#1557F5]'
                        }`}
                      >
                        <span>{step.number}</span>
                        {isCompleted && (
                          <span
                            aria-label="Completed stage"
                            className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#1557F5] text-white flex items-center justify-center shadow-xs"
                          >
                            <Check className="w-3 h-3" strokeWidth={3} />
                          </span>
                        )}
                      </button>

                      {/* Precision Small Ring-Ring Pipe Segment (Only between 01->02, 02->03, 03->04) */}
                      {hasNextStage && (
                        <div
                          aria-hidden="true"
                          data-testid={`process-ring-pipe-${step.number}`}
                          className="relative flex-1 -mb-6 sm:-mb-8 flex flex-col items-center pointer-events-none select-none z-0"
                        >
                          {/* Top Machined Pipe Collar Ring */}
                          <div
                            className="w-[18px] h-[5px] rounded-full shrink-0 -mt-[1px] z-10 transition-all duration-300"
                            style={{
                              background: isPipeLit
                                ? 'linear-gradient(90deg, #0E42C4 0%, #8CB5FF 36%, #1557F5 68%, #0B339B 100%)'
                                : 'linear-gradient(90deg, #B5BDCB 0%, #FFFFFF 36%, #D7DCE5 70%, #9FA8B8 100%)',
                              boxShadow: isPipeLit
                                ? '0 1px 6px rgba(21, 87, 245, 0.35)'
                                : '0 1px 2px rgba(17, 17, 17, 0.08)',
                            }}
                          />

                          {/* Vertical Small Ring-Ring Corrugated Pipe Body */}
                          <div
                            className="relative flex-1 w-[13px] overflow-hidden border-x"
                            style={{
                              borderColor: isPipeLit
                                ? 'rgba(21, 87, 245, 0.22)'
                                : 'rgba(195, 202, 214, 0.85)',
                              backgroundImage:
                                'linear-gradient(90deg, rgba(17,17,17,0.14) 0%, rgba(255,255,255,0.88) 34%, rgba(255,255,255,0.22) 58%, rgba(17,17,17,0.18) 100%), repeating-linear-gradient(180deg, #CDD3DF 0px, #F6F8FB 2px, #FFFFFF 4px, #D7DCE6 6.5px, #AEB7C7 8px, #E4E8F0 9px)',
                              boxShadow:
                                'inset 0 2px 3px rgba(17,17,17,0.08), inset 0 -2px 3px rgba(17,17,17,0.08)',
                            }}
                          >
                            {/* Illuminated Electric-Blue Ring-Ring Energy Fill */}
                            <div
                              className="absolute inset-x-0 top-0 w-full"
                              style={{
                                height: `${(segmentFill * 100).toFixed(2)}%`,
                                backgroundImage:
                                  'linear-gradient(90deg, rgba(8,30,104,0.34) 0%, rgba(196,219,255,0.82) 34%, rgba(21,87,245,0.12) 60%, rgba(8,30,104,0.36) 100%), repeating-linear-gradient(180deg, #0D3EC0 0px, #4C84FF 2px, #C6DBFF 4px, #1557F5 6.5px, #0B3196 8px, #2E6EF7 9px)',
                                boxShadow: isPipeLit
                                  ? '0 0 12px rgba(21, 87, 245, 0.42)'
                                  : 'none',
                                willChange: 'height',
                              }}
                            />

                            {/* Leading Blue-White Ring Pulse Tip While Filling */}
                            {segmentFill > 0.03 && segmentFill < 0.97 && (
                              <div
                                className="absolute inset-x-0 h-[5px] -translate-y-1/2 rounded-full bg-white"
                                style={{
                                  top: `${(segmentFill * 100).toFixed(2)}%`,
                                  boxShadow:
                                    '0 0 8px 2px rgba(21, 87, 245, 0.8), 0 0 3px 1px rgba(255, 255, 255, 0.95)',
                                }}
                              />
                            )}
                          </div>

                          {/* Bottom Machined Pipe Collar Ring */}
                          <div
                            className="w-[18px] h-[5px] rounded-full shrink-0 -mb-[1px] z-10 transition-all duration-300"
                            style={{
                              background: isPipeFull
                                ? 'linear-gradient(90deg, #0E42C4 0%, #8CB5FF 36%, #1557F5 68%, #0B339B 100%)'
                                : 'linear-gradient(90deg, #B5BDCB 0%, #FFFFFF 36%, #D7DCE5 70%, #9FA8B8 100%)',
                              boxShadow: isPipeFull
                                ? '0 1px 6px rgba(21, 87, 245, 0.35)'
                                : '0 1px 2px rgba(17, 17, 17, 0.08)',
                            }}
                          />
                        </div>
                      )}
                    </div>

                    {/* Process Stage Card (Preserving Original Content) */}
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => handleSelectStage(index)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectStage(index);
                        }
                      }}
                      data-testid={`process-card-${step.number}`}
                      className={`w-full rounded-3xl bg-white border p-6 sm:p-8 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557F5] ${
                        prefersReducedMotion ? '' : 'transition-all duration-300 ease-out'
                      } ${
                        isActive
                          ? 'border-[#1557F5] shadow-[0_16px_34px_-18px_rgba(21,87,245,0.28)] opacity-100'
                          : isCompleted
                          ? 'border-[#1557F5]/40 shadow-[0_4px_14px_-8px_rgba(21,87,245,0.1)] opacity-95 hover:border-[#1557F5]/75'
                          : 'border-[#EAEAEA] shadow-[0_2px_10px_-6px_rgba(17,17,17,0.04)] opacity-80 hover:opacity-100 hover:border-[#1557F5]/45'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className={`font-mono-num text-xs font-bold transition-colors duration-300 ${
                            isActive || isCompleted ? 'text-[#1557F5]' : 'text-[#111111]/45'
                          }`}
                        >
                          {step.number} — {step.title}
                        </span>
                        {(isActive || isCompleted) && (
                          <span
                            aria-hidden="true"
                            className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                              isActive ? 'bg-[#1557F5]' : 'bg-[#1557F5]/45'
                            }`}
                          />
                        )}
                      </div>

                      <h3
                        className={`font-display text-xl sm:text-2xl font-extrabold transition-colors duration-300 ${
                          isActive
                            ? 'text-[#111111]'
                            : isCompleted
                            ? 'text-[#111111]/90'
                            : 'text-[#111111]/70'
                        }`}
                      >
                        {step.title}
                      </h3>

                      <p
                        className={`text-sm sm:text-base font-medium mt-2 transition-colors duration-300 ${
                          isActive ? 'text-[#111111]' : 'text-[#111111]/75'
                        }`}
                      >
                        {step.description}
                      </p>

                      <p
                        className={`text-xs sm:text-sm mt-3.5 pt-3.5 border-t border-[#EAEAEA] leading-relaxed transition-colors duration-300 ${
                          isActive ? 'text-[#111111]/80' : 'text-[#111111]/60'
                        }`}
                      >
                        {step.deliverableNote}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Process CTA Bar */}
            <div className="mt-8 p-6 rounded-2xl bg-white border border-[#EAEAEA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1557F5]">
                  Active Stage Focus: {activeStep.number} — {activeStep.title}
                </p>
                <p className="text-sm text-[#111111]/80">
                  {activeStep.deliverableNote}
                </p>
              </div>
              <a
                href={VALENCE_INSTAGRAM_DM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#1557F5] text-white text-xs font-bold hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center"
              >
                Begin Step 01 — Discover
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
