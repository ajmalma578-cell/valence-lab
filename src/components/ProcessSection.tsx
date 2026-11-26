import React, { useState, useEffect, useRef, useCallback, useId } from 'react';
import {
  Search,
  PenTool,
  Code2,
  Rocket,
  Check,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { VALENCE_INSTAGRAM_DM_URL } from '../data/valenceData';
import { useInteractive3D } from '../utils/useInteractive3D';

interface ProcessSectionProps {
  onNavigate?: (sectionId: string) => void;
}

interface JourneyStage {
  number: string;
  id: 'discover' | 'design' | 'develop' | 'launch';
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const JOURNEY_STAGES: JourneyStage[] = [
  {
    number: '01',
    id: 'discover',
    title: 'Discover',
    description: 'Understand your business, goals and requirements.',
    icon: Search,
  },
  {
    number: '02',
    id: 'design',
    title: 'Design',
    description: 'Transform ideas into intuitive and beautiful user experiences.',
    icon: PenTool,
  },
  {
    number: '03',
    id: 'develop',
    title: 'Develop',
    description: 'Build powerful, responsive and scalable digital solutions.',
    icon: Code2,
  },
  {
    number: '04',
    id: 'launch',
    title: 'Launch',
    description: 'Deploy your solution and bring your ideas to the world.',
    icon: Rocket,
  },
];

interface StageVisualProps {
  stageId: JourneyStage['id'];
  isActive: boolean;
  isCompleted: boolean;
  prefersReducedMotion: boolean;
}

/**
 * Custom 3D architectural stage illustrations crafted in the VALENCE LAB palette
 * (#1557F5, #FAF9F8, #111111, #EAEAEA) — clean, sharp, lightweight vector geometry.
 */
const Stage3DVisual: React.FC<StageVisualProps> = ({
  stageId,
  isActive,
  isCompleted,
  prefersReducedMotion,
}) => {
  const uid = useId().replace(/:/g, '');
  const floatPrimary = !prefersReducedMotion && isActive ? 'vl-process-float' : '';
  const floatSecondary = !prefersReducedMotion && isActive ? 'vl-process-float-alt' : '';
  const accentOpacity = isActive ? 1 : isCompleted ? 0.72 : 0.48;

  if (stageId === 'discover') {
    return (
      <svg
        viewBox="0 0 220 140"
        className="w-full h-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`discGlow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1557F5" stopOpacity={isActive ? '0.26' : '0.09'} />
            <stop offset="70%" stopColor="#1557F5" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#1557F5" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`discPlate-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#ECEEF3" />
          </linearGradient>
        </defs>

        {/* Ground Ambient Glow & Contact Shadow */}
        <ellipse cx="110" cy="112" rx="68" ry="16" fill={`url(#discGlow-${uid})`} />
        <ellipse cx="110" cy="114" rx="44" ry="8" fill="#111111" fillOpacity="0.06" />

        {/* Connected Discovery Network Lines */}
        <g stroke="#1557F5" strokeOpacity={isActive ? 0.45 : 0.22} strokeWidth="1.2">
          <path d="M52 54 L94 69" strokeDasharray="3 3" />
          <path d="M168 46 L128 65" strokeDasharray="3 3" />
          <path d="M164 96 L129 82" strokeDasharray="3 3" />
          <path d="M56 96 L91 83" strokeDasharray="3 3" />
        </g>

        {/* Floating 3D Target Disc */}
        <g className={floatPrimary}>
          {/* 3D Extruded Bottom Rim */}
          <ellipse
            cx="110"
            cy="79"
            rx="46"
            ry="24"
            fill="#DCE4F8"
            stroke="#1557F5"
            strokeOpacity={0.22 * accentOpacity}
            strokeWidth="1"
          />
          {/* Top Target Disc Face */}
          <ellipse
            cx="110"
            cy="73"
            rx="46"
            ry="24"
            fill={`url(#discPlate-${uid})`}
            stroke={isActive ? '#1557F5' : '#D5DAE4'}
            strokeOpacity={isActive ? 0.5 : 0.9}
            strokeWidth="1.25"
          />
          {/* Concentric Target Rings */}
          <ellipse
            cx="110"
            cy="73"
            rx="32"
            ry="16.5"
            stroke="#1557F5"
            strokeOpacity={0.34 * accentOpacity}
            strokeWidth="1.4"
          />
          <ellipse
            cx="110"
            cy="73"
            rx="19"
            ry="10"
            fill="#1557F5"
            fillOpacity={isActive ? 0.14 : 0.08}
            stroke="#1557F5"
            strokeOpacity={0.75 * accentOpacity}
            strokeWidth="1.5"
          />
          {/* Glowing Electric-Blue Target Core */}
          <ellipse
            cx="110"
            cy="73"
            rx="7.5"
            ry="4"
            fill="#1557F5"
            fillOpacity={accentOpacity}
          />
          <ellipse cx="109" cy="72" rx="2.6" ry="1.3" fill="#FFFFFF" fillOpacity="0.9" />
        </g>

        {/* Floating 3D Glass Magnifier Hovering Above Target */}
        <g className={floatSecondary}>
          <circle
            cx="124"
            cy="46"
            r="16"
            fill="#FFFFFF"
            fillOpacity="0.72"
            stroke="#1557F5"
            strokeOpacity={0.9 * accentOpacity}
            strokeWidth="2"
          />
          <path
            d="M115 41 A10 10 0 0 1 127 36"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="136"
            y1="57"
            x2="147"
            y2="68"
            stroke="#111111"
            strokeOpacity="0.82"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>

        {/* Satellite Connected Discovery Nodes */}
        {[
          { cx: 50, cy: 52, r: 5.5, primary: true },
          { cx: 170, cy: 44, r: 6, primary: true },
          { cx: 166, cy: 96, r: 4.5, primary: false },
          { cx: 54, cy: 96, r: 4.5, primary: false },
        ].map((node, idx) => (
          <g key={idx} className={idx % 2 === 0 ? floatSecondary : floatPrimary}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r + 3.5}
              fill="#1557F5"
              fillOpacity={isActive ? 0.12 : 0.05}
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              fill={node.primary ? '#1557F5' : '#FFFFFF'}
              fillOpacity={node.primary ? accentOpacity : 1}
              stroke="#1557F5"
              strokeOpacity={0.75 * accentOpacity}
              strokeWidth="1.4"
            />
          </g>
        ))}
      </svg>
    );
  }

  if (stageId === 'design') {
    return (
      <svg
        viewBox="0 0 220 140"
        className="w-full h-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`desGlow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1557F5" stopOpacity={isActive ? '0.24' : '0.08'} />
            <stop offset="100%" stopColor="#1557F5" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="110" cy="112" rx="70" ry="16" fill={`url(#desGlow-${uid})`} />

        {/* Base Isometric Creative Layout Grid Plane */}
        <g opacity={isActive ? 0.95 : 0.72}>
          <path
            d="M110 116 L44 84 L110 52 L176 84 Z"
            fill="#FFFFFF"
            fillOpacity="0.92"
            stroke="#D6DCE8"
            strokeWidth="1.2"
          />
          <path
            d="M66 94.5 L132 62.5 M88 105.5 L154 73.5 M66 73.5 L132 105.5 M88 62.5 L154 94.5"
            stroke="#1557F5"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
        </g>

        {/* Middle Floating Wireframe UI Panel */}
        <g className={floatPrimary}>
          <rect
            x="64"
            y="34"
            width="86"
            height="58"
            rx="10"
            fill="#FFFFFF"
            fillOpacity="0.94"
            stroke={isActive ? '#1557F5' : '#D5DAE4'}
            strokeOpacity={isActive ? 0.55 : 0.95}
            strokeWidth="1.35"
          />
          {/* Window Top Header */}
          <line x1="64" y1="47" x2="150" y2="47" stroke="#EAEAEA" strokeWidth="1" />
          <circle cx="74" cy="40.5" r="2" fill="#1557F5" fillOpacity={accentOpacity} />
          <circle cx="81" cy="40.5" r="2" fill="#D4D9E3" />
          <circle cx="88" cy="40.5" r="2" fill="#D4D9E3" />

          {/* Wireframe UI Blocks Inside Panel */}
          <rect x="73" y="54" width="32" height="29" rx="5" fill="#1557F5" fillOpacity={0.14 * accentOpacity} stroke="#1557F5" strokeOpacity={0.45 * accentOpacity} strokeWidth="1" />
          <rect x="111" y="55" width="30" height="6" rx="3" fill="#111111" fillOpacity="0.72" />
          <rect x="111" y="65" width="22" height="4.5" rx="2.25" fill="#111111" fillOpacity="0.22" />
          <rect x="111" y="74" width="26" height="8.5" rx="4" fill="#1557F5" fillOpacity={accentOpacity} />
        </g>

        {/* Foreground Floating Glass Design Accent Layer + Bezier Curve */}
        <g className={floatSecondary}>
          <rect
            x="128"
            y="22"
            width="48"
            height="34"
            rx="8"
            fill="#FAF9F8"
            fillOpacity="0.92"
            stroke="#1557F5"
            strokeOpacity={0.65 * accentOpacity}
            strokeWidth="1.3"
          />
          <path
            d="M137 46 C144 30, 158 46, 167 31"
            stroke="#1557F5"
            strokeOpacity={accentOpacity}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="137" cy="46" r="2.6" fill="#FFFFFF" stroke="#1557F5" strokeWidth="1.4" />
          <circle cx="167" cy="31" r="2.6" fill="#1557F5" />
        </g>

        {/* Left Floating Color / Component Swatch Chip */}
        <g className={floatSecondary}>
          <rect
            x="42"
            y="58"
            width="32"
            height="24"
            rx="6"
            fill="#FFFFFF"
            stroke="#EAEAEA"
            strokeWidth="1.2"
          />
          <rect x="47" y="63" width="10" height="14" rx="3" fill="#1557F5" fillOpacity={accentOpacity} />
          <rect x="60" y="63" width="9" height="6" rx="2" fill="#111111" fillOpacity="0.8" />
          <rect x="60" y="71" width="9" height="6" rx="2" fill="#EAEAEA" />
        </g>
      </svg>
    );
  }

  if (stageId === 'develop') {
    return (
      <svg
        viewBox="0 0 220 140"
        className="w-full h-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`devGlow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1557F5" stopOpacity={isActive ? '0.28' : '0.1'} />
            <stop offset="100%" stopColor="#1557F5" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`cubeTop-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E4ECFF" />
          </linearGradient>
          <linearGradient id={`cubeRight-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2E6FF8" />
            <stop offset="100%" stopColor="#1557F5" />
          </linearGradient>
          <linearGradient id={`cubeLeft-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5F7FB" />
            <stop offset="100%" stopColor="#DDE6FA" />
          </linearGradient>
        </defs>

        <ellipse cx="110" cy="112" rx="68" ry="16" fill={`url(#devGlow-${uid})`} />
        <ellipse cx="110" cy="114" rx="36" ry="7.5" fill="#111111" fillOpacity="0.07" />

        {/* Interconnected Circuit Links to Satellite Component Blocks */}
        <g stroke="#1557F5" strokeOpacity={isActive ? 0.5 : 0.24} strokeWidth="1.25">
          <path d="M56 54 H74 L82 62" />
          <path d="M164 50 H148 L138 60" />
          <path d="M162 94 H146 L138 84" />
          <path d="M58 92 H74 L82 84" />
        </g>

        {/* Central Glowing 3D Software Cube */}
        <g className={floatPrimary}>
          {/* Top Face */}
          <path
            d="M110 28 L144 46 L110 64 L76 46 Z"
            fill={`url(#cubeTop-${uid})`}
            stroke="#1557F5"
            strokeOpacity={0.55 * accentOpacity}
            strokeWidth="1.3"
          />
          {/* Left Glass Face */}
          <path
            d="M76 46 L110 64 L110 102 L76 84 Z"
            fill={`url(#cubeLeft-${uid})`}
            stroke="#1557F5"
            strokeOpacity={0.4 * accentOpacity}
            strokeWidth="1.3"
          />
          {/* Right Electric-Blue Illuminated Face */}
          <path
            d="M144 46 L110 64 L110 102 L144 84 Z"
            fill={`url(#cubeRight-${uid})`}
            fillOpacity={isActive ? 0.96 : 0.72}
            stroke="#1557F5"
            strokeWidth="1.3"
          />
          {/* Crisp Code Bracket Detail on Cube */}
          <path
            d="M88 70 L83 74.5 L88 79 M100 70 L105 74.5 L100 79 M96 68 L92 81"
            stroke="#111111"
            strokeOpacity="0.72"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Glowing White Specular Edge Along Right Illuminated Face */}
          <path
            d="M119 72 L134 64 M119 80 L130 74 M119 88 L134 80"
            stroke="#FFFFFF"
            strokeOpacity="0.88"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Inner Core Dot on Top Face */}
          <ellipse cx="110" cy="46" rx="7" ry="3.8" fill="#1557F5" fillOpacity={0.9 * accentOpacity} />
        </g>

        {/* Satellite Interconnected Digital Component Mini-Cubes */}
        {[
          { x: 42, y: 45, active: true },
          { x: 162, y: 41, active: false },
          { x: 160, y: 85, active: true },
          { x: 44, y: 83, active: false },
        ].map((blk, i) => (
          <g key={i} className={floatSecondary}>
            <rect
              x={blk.x}
              y={blk.y}
              width="16"
              height="16"
              rx="4"
              fill={blk.active ? '#1557F5' : '#FFFFFF'}
              fillOpacity={blk.active ? accentOpacity : 0.96}
              stroke="#1557F5"
              strokeOpacity={0.65 * accentOpacity}
              strokeWidth="1.3"
            />
            <circle
              cx={blk.x + 8}
              cy={blk.y + 8}
              r="2.4"
              fill={blk.active ? '#FFFFFF' : '#1557F5'}
            />
          </g>
        ))}
      </svg>
    );
  }

  // Stage 04 — LAUNCH: Floating 3D Digital Globe + Electric-Blue Launch Glow & Ascending Trajectory
  return (
    <svg
      viewBox="0 0 220 140"
      className="w-full h-full overflow-visible"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`lnchGlow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1557F5" stopOpacity={isActive ? '0.32' : '0.11'} />
          <stop offset="60%" stopColor="#1557F5" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#1557F5" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`globeGrad-${uid}`} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#EEF3FF" />
          <stop offset="100%" stopColor="#D3E0FF" />
        </radialGradient>
      </defs>

      {/* Electric-Blue Launch Aura Behind Globe */}
      <circle cx="110" cy="70" r="56" fill={`url(#lnchGlow-${uid})`} />
      <ellipse cx="110" cy="116" rx="40" ry="7.5" fill="#1557F5" fillOpacity={isActive ? 0.16 : 0.06} />

      {/* Floating 3D Digital Globe */}
      <g className={floatPrimary}>
        <circle
          cx="110"
          cy="72"
          r="34"
          fill={`url(#globeGrad-${uid})`}
          stroke="#1557F5"
          strokeOpacity={0.68 * accentOpacity}
          strokeWidth="1.5"
        />
        {/* Latitude & Meridian Wireframe Arcs */}
        <ellipse
          cx="110"
          cy="72"
          rx="16"
          ry="34"
          stroke="#1557F5"
          strokeOpacity={0.35 * accentOpacity}
          strokeWidth="1.15"
        />
        <ellipse
          cx="110"
          cy="72"
          rx="34"
          ry="12"
          stroke="#1557F5"
          strokeOpacity={0.35 * accentOpacity}
          strokeWidth="1.15"
        />
        <path
          d="M82 55 C96 62, 124 62, 138 55 M82 89 C96 82, 124 82, 138 89"
          stroke="#1557F5"
          strokeOpacity={0.26 * accentOpacity}
          strokeWidth="1"
        />

        {/* Global Connection Nodes on Globe */}
        <circle cx="96" cy="65" r="2.8" fill="#1557F5" fillOpacity={accentOpacity} />
        <circle cx="122" cy="78" r="2.8" fill="#1557F5" fillOpacity={accentOpacity} />
        <circle cx="114" cy="57" r="2.4" fill="#111111" fillOpacity="0.65" />
      </g>

      {/* Tilted Electric-Blue Orbital Launch Ring & Ascending Arrow */}
      <g className={floatSecondary}>
        <ellipse
          cx="110"
          cy="72"
          rx="52"
          ry="19"
          transform="rotate(-24 110 72)"
          stroke="#1557F5"
          strokeOpacity={0.48 * accentOpacity}
          strokeWidth="1.4"
          strokeDasharray="5 4"
        />
        {/* Electric-Blue Launch Trajectory Arc + Upward Launch Arrow */}
        <path
          d="M116 64 C132 48, 145 36, 158 26"
          stroke="#1557F5"
          strokeOpacity={accentOpacity}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M148 25 L160 24 L158 36"
          stroke="#1557F5"
          strokeOpacity={accentOpacity}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="158" cy="26" r="5" fill="#1557F5" fillOpacity={isActive ? 0.25 : 0.1} />
      </g>
    </svg>
  );
};

export const ProcessSection: React.FC<ProcessSectionProps> = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const desktopJourneyRef = useRef<HTMLDivElement | null>(null);
  const mobileStepRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [manualStageIndex, setManualStageIndex] = useState<number | null>(null);

  const manualScrollAnchorYRef = useRef<number | null>(null);
  const rafIdRef = useRef<number>(0);

  const { prefersReducedMotion } = useInteractive3D();

  // Lightweight IntersectionObserver for clean entrance animation
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Natural, non-forced scroll-triggered progression (horizontal desktop & vertical mobile)
  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;

    const updateProgress = () => {
      rafIdRef.current = 0;
      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      // Release manual stage selection once user resumes meaningful vertical scrolling
      if (
        manualScrollAnchorYRef.current !== null &&
        Math.abs(window.scrollY - manualScrollAnchorYRef.current) > 70
      ) {
        manualScrollAnchorYRef.current = null;
        setManualStageIndex(null);
      }

      const vh = window.innerHeight || 800;
      const isDesktop = window.innerWidth >= 1024;
      let nextProgress = 0;

      if (isDesktop) {
        const journeyEl = desktopJourneyRef.current || sectionEl;
        const rect = journeyEl.getBoundingClientRect();

        // Smooth progression as the horizontal 4-stage journey naturally travels through the viewport
        const startTrigger = vh * 0.78;
        const endTrigger = vh * 0.18;
        const travelSpan = Math.max(240, startTrigger - endTrigger);
        const raw = (startTrigger - rect.top) / travelSpan;
        nextProgress = Math.max(0, Math.min(1, raw));
      } else {
        // Mobile vertical journey: progress aligns cleanly with the 4 stacked stage cards
        const firstCard = mobileStepRefs.current[0];
        const lastCard = mobileStepRefs.current[JOURNEY_STAGES.length - 1];
        if (firstCard && lastCard) {
          const firstTop = firstCard.getBoundingClientRect().top;
          const lastTop = lastCard.getBoundingClientRect().top;
          const focusLine = vh * 0.52;
          const span = Math.max(240, lastTop - firstTop);
          nextProgress = Math.max(0, Math.min(1, (focusLine - firstTop) / span));
        }
      }

      setScrollProgress((prev) =>
        Math.abs(prev - nextProgress) > 0.004 ? nextProgress : prev
      );
    };

    const handleScroll = () => {
      if (!rafIdRef.current) {
        rafIdRef.current = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [prefersReducedMotion]);

  const stageProgressTargets = [0, 0.3333, 0.6667, 1];

  const handleSelectStage = useCallback((index: number) => {
    const clampedIndex = Math.max(0, Math.min(JOURNEY_STAGES.length - 1, index));
    setManualStageIndex(clampedIndex);
    setScrollProgress(stageProgressTargets[clampedIndex] ?? 0);
    if (typeof window !== 'undefined') {
      manualScrollAnchorYRef.current = window.scrollY;
    }
  }, []);

  const effectiveProgress =
    manualStageIndex !== null
      ? stageProgressTargets[manualStageIndex] ?? 0
      : prefersReducedMotion
      ? 1
      : scrollProgress;

  // Determine sequential active stage index (0..3) — Stage 01 starts active initially
  const activeStageIndex =
    manualStageIndex !== null
      ? manualStageIndex
      : effectiveProgress < 0.22
      ? 0
      : effectiveProgress < 0.54
      ? 1
      : effectiveProgress < 0.84
      ? 2
      : 3;

  const activeStage = JOURNEY_STAGES[activeStageIndex] ?? JOURNEY_STAGES[0];
  const pathwayPercent = Math.max(0, Math.min(100, effectiveProgress * 100));

  return (
    <section
      id="process"
      ref={sectionRef}
      data-testid="process-journey-section"
      data-active-stage={activeStage.number}
      className="relative py-16 md:py-24 bg-[#FAF9F8] scroll-mt-16 overflow-x-clip"
    >
      {/* Subtle Minimal Architectural Background Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute top-12 left-1/2 -translate-x-1/2 w-[min(920px,92vw)] h-[360px] rounded-full opacity-55"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(21, 87, 245, 0.055) 0%, rgba(21, 87, 245, 0.015) 48%, transparent 74%)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* 1. Main Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl space-y-3.5">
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

          {/* Clean Unboxed Stage Counter & Quick Step Navigation (Desktop) */}
          <div className="hidden lg:flex items-center gap-5 shrink-0 pb-1">
            <div className="flex items-center gap-2 text-sm font-medium text-[#111111]/65 tabular-nums">
              <span className="font-mono-num font-bold text-[#1557F5]">
                {activeStage.number}
              </span>
              <span aria-hidden="true">/</span>
              <span className="font-mono-num">04</span>
              <span aria-hidden="true" className="mx-0.5 text-[#111111]/30">
                ·
              </span>
              <span className="text-[#111111] font-semibold">{activeStage.title}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleSelectStage(activeStageIndex - 1)}
                disabled={activeStageIndex === 0}
                aria-label="Previous process stage"
                className="w-10 h-10 rounded-xl border border-[#EAEAEA] bg-white text-[#111111] flex items-center justify-center transition-all duration-200 hover:border-[#1557F5] hover:text-[#1557F5] disabled:opacity-35 disabled:pointer-events-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557F5]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleSelectStage(activeStageIndex + 1)}
                disabled={activeStageIndex === JOURNEY_STAGES.length - 1}
                aria-label="Next process stage"
                className="w-10 h-10 rounded-xl border border-[#EAEAEA] bg-white text-[#111111] flex items-center justify-center transition-all duration-200 hover:border-[#1557F5] hover:text-[#1557F5] disabled:opacity-35 disabled:pointer-events-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557F5]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* =====================================================================
            2. DESKTOP LAYOUT (>= 1024px) — HORIZONTAL 4-STAGE CONNECTED JOURNEY
           ===================================================================== */}
        <div
          ref={desktopJourneyRef}
          data-testid="process-desktop-journey"
          className="hidden lg:block relative"
        >
          {/* Continuous Horizontal Illuminated Electric-Blue Pathway Behind the 4 Nodes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[34px] left-[12.5%] right-[12.5%] h-[4px] rounded-full bg-[#EAEAEA] z-0"
          >
            {/* Illuminated Electric-Blue Energy Line */}
            <div
              data-testid="process-desktop-pathway-fill"
              className="relative h-full rounded-full bg-[#1557F5] overflow-hidden"
              style={{
                width: `${pathwayPercent.toFixed(2)}%`,
                boxShadow:
                  pathwayPercent > 1
                    ? '0 0 14px rgba(21, 87, 245, 0.55), 0 0 4px rgba(21, 87, 245, 0.8)'
                    : 'none',
                transition: prefersReducedMotion
                  ? undefined
                  : 'width 260ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {!prefersReducedMotion && pathwayPercent > 3 && (
                <div className="vl-process-beam-shimmer absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
              )}
            </div>

            {/* Luminous Leading Tip */}
            {pathwayPercent > 1 && pathwayPercent < 99.5 && (
              <span
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white border-2 border-[#1557F5]"
                style={{
                  left: `${pathwayPercent.toFixed(2)}%`,
                  boxShadow: '0 0 12px 3px rgba(21, 87, 245, 0.65)',
                  transition: prefersReducedMotion
                    ? undefined
                    : 'left 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            )}
          </div>

          {/* Four Evenly Spaced Connected Stage Columns */}
          <div className="grid grid-cols-4 gap-6 xl:gap-7 relative z-10 items-stretch">
            {JOURNEY_STAGES.map((stage, index) => {
              const Icon = stage.icon;
              const isActive = activeStageIndex === index;
              const isCompleted = index < activeStageIndex;

              return (
                <div
                  key={stage.number}
                  className={`flex flex-col items-center h-full ${
                    prefersReducedMotion ? '' : 'transition-all duration-500 ease-out'
                  } ${
                    isVisible || prefersReducedMotion
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-5'
                  }`}
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { transitionDelay: `${index * 85}ms` }
                  }
                >
                  {/* Distinctive Numbered 3D Process Node */}
                  <div className="relative flex items-center justify-center h-[72px]">
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="vl-process-node-halo pointer-events-none absolute w-[74px] h-[74px] rounded-2xl bg-[#1557F5]/20"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => handleSelectStage(index)}
                      aria-current={isActive ? 'step' : undefined}
                      aria-label={`Select stage ${stage.number} ${stage.title}`}
                      data-testid={`process-node-${stage.number}`}
                      className={`relative z-10 w-[64px] h-[64px] rounded-2xl flex flex-col items-center justify-center gap-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1557F5] ${
                        prefersReducedMotion
                          ? ''
                          : 'transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
                      } ${
                        isActive
                          ? 'bg-[#1557F5] text-white scale-110 vl-process-node-3d-active'
                          : isCompleted
                          ? 'bg-white text-[#1557F5] border-2 border-[#1557F5]/65 vl-process-node-3d hover:scale-105'
                          : 'bg-white text-[#111111]/65 border border-[#EAEAEA] vl-process-node-3d hover:border-[#1557F5]/55 hover:text-[#1557F5] hover:scale-105'
                      }`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={2.2} />
                      <span className="font-mono-num text-xs font-bold leading-none tabular-nums">
                        {stage.number}
                      </span>

                      {isCompleted && (
                        <span
                          aria-hidden="true"
                          className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#1557F5] text-white flex items-center justify-center shadow-xs"
                        >
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  </div>

                  {/* Crisp Vertical Connector Stem Linking Node -> Card */}
                  <div
                    aria-hidden="true"
                    className="relative flex flex-col items-center h-8 shrink-0"
                  >
                    <div
                      className={`w-[2px] flex-1 transition-colors duration-300 ${
                        isActive
                          ? 'bg-[#1557F5]'
                          : isCompleted
                          ? 'bg-[#1557F5]/45'
                          : 'bg-[#EAEAEA]'
                      }`}
                    />
                    <span
                      className={`w-2 h-2 rounded-full -mb-1 transition-all duration-300 ${
                        isActive
                          ? 'bg-[#1557F5] scale-110 shadow-[0_0_8px_rgba(21,87,245,0.75)]'
                          : isCompleted
                          ? 'bg-[#1557F5]/55'
                          : 'bg-[#D8DCE5]'
                      }`}
                    />
                  </div>

                  {/* Corresponding Rounded Glassmorphic Stage Card */}
                  <article
                    role="button"
                    tabIndex={0}
                    onClick={() => handleSelectStage(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectStage(index);
                      }
                    }}
                    data-testid={`process-card-${stage.number}`}
                    data-active={isActive ? 'true' : 'false'}
                    className={`group relative w-full flex-1 flex flex-col rounded-2xl border p-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557F5] ${
                      prefersReducedMotion
                        ? ''
                        : 'transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
                    } ${
                      isActive
                        ? 'vl-process-card-active border-[#1557F5]/65 -translate-y-1.5 opacity-100'
                        : isCompleted
                        ? 'vl-process-card-glass border-[#1557F5]/25 opacity-[0.76] hover:opacity-100 hover:-translate-y-1 hover:border-[#1557F5]/55'
                        : 'vl-process-card-glass border-[#EAEAEA] opacity-[0.82] hover:opacity-100 hover:-translate-y-1 hover:border-[#1557F5]/45'
                    }`}
                  >
                    {/* Soft Blue Ambient Top Glow Inside Active Card */}
                    {isActive && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-6 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#1557F5] to-transparent"
                      />
                    )}

                    {/* Custom 3D Stage Visual Viewport */}
                    <div
                      className={`relative h-[148px] mb-5 rounded-xl flex items-center justify-center overflow-hidden border transition-colors duration-300 ${
                        isActive
                          ? 'bg-[#FAF9F8] border-[#1557F5]/15'
                          : 'bg-[#FAF9F8]/80 border-[#EAEAEA]/80'
                      }`}
                    >
                      <Stage3DVisual
                        stageId={stage.id}
                        isActive={isActive}
                        isCompleted={isCompleted}
                        prefersReducedMotion={prefersReducedMotion}
                      />
                    </div>

                    {/* Unboxed Clean Editorial Stage Metadata */}
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold mb-2">
                      <span
                        className={`font-mono-num tracking-wider uppercase transition-colors duration-300 ${
                          isActive
                            ? 'text-[#1557F5]'
                            : isCompleted
                            ? 'text-[#1557F5]/75'
                            : 'text-[#111111]/45'
                        }`}
                      >
                        Stage {stage.number}
                      </span>
                      <Icon
                        className={`w-4 h-4 transition-colors duration-300 ${
                          isActive
                            ? 'text-[#1557F5]'
                            : isCompleted
                            ? 'text-[#1557F5]/65'
                            : 'text-[#111111]/35 group-hover:text-[#1557F5]'
                        }`}
                        strokeWidth={2}
                      />
                    </div>

                    {/* Stage Title */}
                    <h3
                      className={`font-display text-xl font-extrabold tracking-tight transition-colors duration-300 ${
                        isActive ? 'text-[#111111]' : 'text-[#111111]/85'
                      }`}
                    >
                      {stage.title}
                    </h3>

                    {/* Stage Primary Description */}
                    <p
                      className={`mt-2 text-sm font-medium leading-relaxed transition-colors duration-300 ${
                        isActive ? 'text-[#111111]/85' : 'text-[#111111]/68'
                      }`}
                    >
                      {stage.description}
                    </p>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* =====================================================================
            3. MOBILE & TABLET LAYOUT (< 1024px) — VERTICAL CONNECTED JOURNEY
               (Natural smooth scrolling, zero scroll lock, zero horizontal overflow)
           ===================================================================== */}
        <div
          data-testid="process-mobile-journey"
          className="lg:hidden relative"
        >
          {/* Continuous Vertical Electric-Blue Pathway Behind Left Nodes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[28px] bottom-[28px] left-[27px] w-[3px] rounded-full bg-[#EAEAEA] z-0"
          >
            <div
              data-testid="process-mobile-pathway-fill"
              className="w-full rounded-full bg-[#1557F5]"
              style={{
                height: `${pathwayPercent.toFixed(2)}%`,
                boxShadow:
                  pathwayPercent > 1
                    ? '0 0 10px rgba(21, 87, 245, 0.5)'
                    : 'none',
                transition: prefersReducedMotion
                  ? undefined
                  : 'height 220ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </div>

          <div className="flex flex-col gap-5 sm:gap-6 relative z-10">
            {JOURNEY_STAGES.map((stage, index) => {
              const Icon = stage.icon;
              const isActive = activeStageIndex === index;
              const isCompleted = index < activeStageIndex;

              return (
                <div
                  key={stage.number}
                  ref={(el) => {
                    mobileStepRefs.current[index] = el;
                  }}
                  className="flex items-start gap-4 sm:gap-5"
                >
                  {/* Numbered 3D Node on Left Vertical Axis */}
                  <div className="relative shrink-0 pt-1">
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="vl-process-node-halo pointer-events-none absolute -inset-1 rounded-2xl bg-[#1557F5]/20"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => handleSelectStage(index)}
                      aria-current={isActive ? 'step' : undefined}
                      aria-label={`Select stage ${stage.number} ${stage.title}`}
                      className={`relative z-10 w-[56px] h-[56px] rounded-2xl flex flex-col items-center justify-center gap-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557F5] ${
                        prefersReducedMotion
                          ? ''
                          : 'transition-all duration-300 ease-out'
                      } ${
                        isActive
                          ? 'bg-[#1557F5] text-white scale-105 vl-process-node-3d-active'
                          : isCompleted
                          ? 'bg-white text-[#1557F5] border-2 border-[#1557F5]/65 vl-process-node-3d'
                          : 'bg-white text-[#111111]/65 border border-[#EAEAEA] vl-process-node-3d'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" strokeWidth={2.2} />
                      <span className="font-mono-num text-[11px] font-bold leading-none tabular-nums">
                        {stage.number}
                      </span>
                      {isCompleted && (
                        <span
                          aria-hidden="true"
                          className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#1557F5] text-white flex items-center justify-center"
                        >
                          <Check className="w-2.5 h-2.5" strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  </div>

                  {/* Compact Glassmorphic Stage Card */}
                  <article
                    role="button"
                    tabIndex={0}
                    onClick={() => handleSelectStage(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectStage(index);
                      }
                    }}
                    data-active={isActive ? 'true' : 'false'}
                    className={`flex-1 min-w-0 rounded-2xl border p-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557F5] ${
                      prefersReducedMotion
                        ? ''
                        : 'transition-all duration-300 ease-out'
                    } ${
                      isActive
                        ? 'vl-process-card-active border-[#1557F5]/65 opacity-100'
                        : isCompleted
                        ? 'vl-process-card-glass border-[#1557F5]/25 opacity-[0.82]'
                        : 'vl-process-card-glass border-[#EAEAEA] opacity-[0.88]'
                    }`}
                  >
                    {/* Compact 3D Visual Stage Header */}
                    <div
                      className={`h-[118px] mb-4 rounded-xl flex items-center justify-center overflow-hidden border ${
                        isActive
                          ? 'bg-[#FAF9F8] border-[#1557F5]/15'
                          : 'bg-[#FAF9F8]/80 border-[#EAEAEA]/80'
                      }`}
                    >
                      <Stage3DVisual
                        stageId={stage.id}
                        isActive={isActive}
                        isCompleted={isCompleted}
                        prefersReducedMotion={prefersReducedMotion}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs font-semibold mb-1.5">
                      <span
                        className={`font-mono-num tracking-wider uppercase ${
                          isActive
                            ? 'text-[#1557F5]'
                            : isCompleted
                            ? 'text-[#1557F5]/75'
                            : 'text-[#111111]/45'
                        }`}
                      >
                        Stage {stage.number}
                      </span>
                      <Icon
                        className={`w-4 h-4 ${
                          isActive ? 'text-[#1557F5]' : 'text-[#111111]/40'
                        }`}
                        strokeWidth={2}
                      />
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#111111]">
                      {stage.title}
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-[#111111]/80 leading-relaxed">
                      {stage.description}
                    </p>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Clean Bottom Process Action Bar */}
        <div className="mt-10 lg:mt-12 p-5 sm:p-6 rounded-2xl vl-process-card-glass border border-[#EAEAEA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1557F5]">
              Stage {activeStage.number} · {activeStage.title}
            </p>
            <p className="text-sm text-[#111111]/80 leading-relaxed">
              {activeStage.description}
            </p>
          </div>

          <a
            href={VALENCE_INSTAGRAM_DM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1557F5] text-white text-xs font-bold tracking-wider uppercase hover:bg-[#111111] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557F5]"
          >
            <span>Start Your Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
