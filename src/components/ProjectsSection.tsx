import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DEMO_PROJECTS_DATA, ProjectDemoItem } from '../data/valenceData';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  onSelectProjectDemo?: (project: ProjectDemoItem) => void;
  onPrefillService?: (serviceTitle: string) => void;
}

const HEADING_WORDS = ['BUILT', 'TO', 'MAKE', 'AN', 'IMPRESSION.'];

export interface ShowcaseProjectItem {
  id: 'herbunic' | 'leapx' | 'nexaora' | 'veloura' | 'kinetix';
  number: string;
  name: string;
  category: string;
  href: string;
  isExternal: boolean;
  demoProject?: ProjectDemoItem;
}

export const SHOWCASE_PROJECTS: readonly ShowcaseProjectItem[] = [
  {
    id: 'herbunic',
    number: '01',
    name: 'herbunic',
    category: 'Botanical E-Commerce',
    href: 'https://herbunic.com',
    isExternal: true,
  },
  {
    id: 'leapx',
    number: '02',
    name: 'leapx',
    category: 'Digital Growth Studio',
    href: 'https://leapx.studio',
    isExternal: true,
  },
  {
    id: 'nexaora',
    number: '03',
    name: 'nexaora',
    category: 'Operations ERP Console',
    href: '#projects',
    isExternal: false,
    demoProject: DEMO_PROJECTS_DATA[1],
  },
  {
    id: 'veloura',
    number: '04',
    name: 'veloura',
    category: 'Curated Retail Storefront',
    href: '#projects',
    isExternal: false,
    demoProject: DEMO_PROJECTS_DATA[2],
  },
  {
    id: 'kinetix',
    number: '05',
    name: 'kinetix',
    category: 'Creative Tech Portfolio',
    href: '#projects',
    isExternal: false,
    demoProject: DEMO_PROJECTS_DATA[3],
  },
] as const;

const HerbunicHeroPreview: React.FC = () => (
  <div
    className="relative w-full h-full overflow-hidden select-none flex flex-col justify-between p-4 sm:p-5"
    style={{
      background: 'linear-gradient(155deg, #F8F6EE 0%, #EFF2E6 65%, #E3EAD9 100%)',
    }}
  >
    <div className="flex items-center justify-between border-b border-[#1F3A2B]/10 pb-2.5">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-[#2F5D43]" />
        <span className="font-display text-[11px] sm:text-xs font-extrabold tracking-tight text-[#1A2E22]">
          herbunic
        </span>
      </div>
      <div className="flex items-center gap-3 text-[9px] sm:text-[10px] font-medium text-[#1A2E22]/60">
        <span>Elixirs</span>
        <span>Scalp Care</span>
        <span>Rituals</span>
      </div>
      <span className="px-2 py-0.5 text-[8.5px] sm:text-[9px] font-semibold bg-[#1F3A2B] text-[#F8F6EE] rounded-sm">
        Shop
      </span>
    </div>

    <div className="grid grid-cols-12 gap-3 items-center my-auto py-2">
      <div className="col-span-7 space-y-2 pr-1">
        <span className="block text-[8.5px] sm:text-[9px] font-semibold tracking-[0.14em] uppercase text-[#4B6B56]">
          Botanical Hair Care
        </span>
        <h3 className="font-display text-sm sm:text-base md:text-lg font-extrabold leading-[1.1] tracking-tight text-[#16261D]">
          Rooted in Pure Herbal Rituals.
        </h3>
        <p className="text-[9.5px] sm:text-[10.5px] leading-snug text-[#16261D]/70 max-w-[95%]">
          Cold-pressed rosemary &amp; bhringraj formulations for daily balance.
        </p>
        <div className="pt-1 flex items-center gap-2">
          <span className="inline-block px-2.5 py-1 bg-[#1F3A2B] text-[#F8F6EE] text-[9px] font-bold tracking-wide rounded-sm">
            Explore Collection
          </span>
        </div>
      </div>

      <div className="col-span-5 relative flex items-center justify-center">
        <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-t-full bg-[#DCE6D5] border border-[#1F3A2B]/12 flex items-center justify-center relative overflow-hidden">
          <svg
            viewBox="0 0 120 140"
            className="w-[82%] h-[82%] vl-work-preview-float"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="60" cy="76" r="38" fill="#C7D7BE" opacity="0.55" />
            <path
              d="M34 92C24 72 30 50 48 42C48 64 46 80 34 92Z"
              fill="#3A6B4C"
              opacity="0.88"
            />
            <path
              d="M88 88C98 70 92 48 74 42C75 62 76 78 88 88Z"
              fill="#285037"
              opacity="0.92"
            />
            <rect x="44" y="54" width="32" height="58" rx="6" fill="#9E6E2E" />
            <rect x="47" y="58" width="6" height="48" rx="3" fill="#C9964D" opacity="0.55" />
            <rect x="46" y="70" width="28" height="28" fill="#F8F6EE" />
            <line x1="51" y1="79" x2="69" y2="79" stroke="#1F3A2B" strokeWidth="2.2" />
            <line x1="54" y1="86" x2="66" y2="86" stroke="#4B6B56" strokeWidth="1.5" />
            <rect x="52" y="42" width="16" height="12" rx="2" fill="#1F3A2B" />
            <path d="M55 42V28C55 23 65 23 65 28V42H55Z" fill="#16261D" />
          </svg>
        </div>
      </div>
    </div>

    <div className="flex items-center justify-between pt-2 border-t border-[#1F3A2B]/10 text-[8.5px] sm:text-[9px] text-[#1A2E22]/55 font-medium">
      <span>100% Cold-Pressed Actives</span>
      <span>Small Batch Crafted</span>
    </div>
  </div>
);

const LeapxHeroPreview: React.FC = () => (
  <div
    className="relative w-full h-full overflow-hidden select-none flex flex-col justify-between p-4 sm:p-5 text-white"
    style={{
      background:
        'radial-gradient(circle at 82% 28%, rgba(21, 87, 245, 0.28) 0%, #111319 52%, #0B0C10 100%)',
    }}
  >
    <div
      className="pointer-events-none absolute inset-0 opacity-20"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
        backgroundSize: '26px 26px',
      }}
    />

    <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2.5">
      <div className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 bg-[#1557F5] rounded-xs" />
        <span className="font-display text-[11px] sm:text-xs font-extrabold tracking-tight text-white">
          leapx
        </span>
      </div>
      <div className="flex items-center gap-3 text-[9px] sm:text-[10px] font-medium text-white/60">
        <span>Systems</span>
        <span>Growth</span>
        <span>Work</span>
      </div>
      <span className="px-2 py-0.5 text-[8.5px] sm:text-[9px] font-bold bg-[#1557F5] text-white rounded-sm">
        Start
      </span>
    </div>

    <div className="relative z-10 grid grid-cols-12 gap-3 items-center my-auto py-2">
      <div className="col-span-7 space-y-2 pr-1">
        <span className="block text-[8.5px] sm:text-[9px] font-semibold tracking-[0.14em] uppercase text-[#6EA0FF]">
          Digital Growth Studio
        </span>
        <h3 className="font-display text-sm sm:text-base md:text-lg font-extrabold leading-[1.08] tracking-tight text-white">
          Build Faster. Scale Smarter.
        </h3>
        <p className="text-[9.5px] sm:text-[10.5px] leading-snug text-white/70 max-w-[95%]">
          High-converting websites &amp; acquisition engines built to compound.
        </p>
        <div className="pt-1 flex items-center gap-2">
          <span className="inline-block px-2.5 py-1 bg-[#1557F5] text-white text-[9px] font-bold tracking-wide rounded-sm">
            Launch Sprint
          </span>
        </div>
      </div>

      <div className="col-span-5 relative flex items-center justify-center">
        <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-xl border border-white/12 bg-white/[0.03] flex items-center justify-center relative overflow-hidden">
          <svg
            viewBox="0 0 120 130"
            className="w-[88%] h-[88%] vl-work-preview-float"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="62" cy="65" r="38" stroke="#1557F5" strokeWidth="1.2" strokeOpacity="0.45" />
            <circle cx="62" cy="65" r="24" stroke="#6EA0FF" strokeWidth="1" strokeDasharray="3 4" />
            <rect x="28" y="80" width="12" height="24" fill="#1E293B" stroke="#3B82F6" strokeWidth="1" />
            <rect x="46" y="62" width="12" height="42" fill="#1D4ED8" stroke="#60A5FA" strokeWidth="1" />
            <rect x="64" y="46" width="12" height="58" fill="#1557F5" />
            <rect x="82" y="28" width="12" height="76" fill="#FFFFFF" />
            <path
              d="M26 70L52 50L68 38L92 20M92 20H79M92 20V33"
              stroke="#6EA0FF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>

    <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/10 text-[8.5px] sm:text-[9px] text-white/55 font-medium">
      <span>Web Engineering</span>
      <span>Conversion Architecture</span>
    </div>
  </div>
);

const NexaoraHeroPreview: React.FC = () => (
  <div
    className="relative w-full h-full overflow-hidden select-none flex flex-col justify-between p-4 sm:p-5"
    style={{
      background: 'linear-gradient(145deg, #F4F7FE 0%, #FFFFFF 55%, #EBF1FF 100%)',
    }}
  >
    <div className="flex items-center justify-between border-b border-[#111111]/10 pb-2.5">
      <div className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-sm bg-[#1557F5]" />
        <span className="font-display text-[11px] sm:text-xs font-extrabold tracking-tight text-[#111111]">
          nexaora
        </span>
      </div>
      <div className="flex items-center gap-3 text-[9px] sm:text-[10px] font-medium text-[#111111]/55">
        <span>Pipelines</span>
        <span>Resources</span>
        <span>Reports</span>
      </div>
      <span className="px-2 py-0.5 text-[8.5px] sm:text-[9px] font-bold bg-[#1557F5] text-white rounded-sm">
        Console
      </span>
    </div>

    <div className="grid grid-cols-12 gap-3 items-center my-auto py-2">
      <div className="col-span-7 space-y-2 pr-1">
        <span className="block text-[8.5px] sm:text-[9px] font-semibold tracking-[0.14em] uppercase text-[#1557F5]">
          Customised ERP Platform
        </span>
        <h3 className="font-display text-sm sm:text-base md:text-lg font-extrabold leading-[1.1] tracking-tight text-[#111111]">
          Unified Workflow &amp; Resource Control.
        </h3>
        <p className="text-[9.5px] sm:text-[10.5px] leading-snug text-[#111111]/70 max-w-[95%]">
          Real-time dispatch pipelines, automated checkpoints &amp; team capacity.
        </p>
        <div className="pt-1 flex items-center gap-2">
          <span className="inline-block px-2.5 py-1 bg-[#111111] text-white text-[9px] font-bold tracking-wide rounded-sm">
            Open Workspace
          </span>
        </div>
      </div>

      <div className="col-span-5 relative flex items-center justify-center">
        <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-xl bg-white border border-[#1557F5]/20 shadow-sm flex items-center justify-center relative overflow-hidden p-2">
          <svg
            viewBox="0 0 120 130"
            className="w-full h-full vl-work-preview-float"
            fill="none"
            aria-hidden="true"
          >
            <rect x="10" y="14" width="100" height="22" rx="4" fill="#F4F7FE" stroke="#1557F5" strokeWidth="1" />
            <circle cx="22" cy="25" r="4" fill="#1557F5" />
            <rect x="32" y="22" width="44" height="6" rx="3" fill="#1557F5" opacity="0.7" />
            <rect x="10" y="44" width="46" height="36" rx="4" fill="#1557F5" />
            <path d="M20 68L28 58L36 63L46 52" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="64" y="44" width="46" height="36" rx="4" fill="#FAF9F8" stroke="#EAEAEA" strokeWidth="1.2" />
            <rect x="72" y="54" width="24" height="5" rx="2.5" fill="#111111" />
            <rect x="72" y="64" width="30" height="5" rx="2.5" fill="#1557F5" opacity="0.5" />
            <rect x="10" y="88" width="100" height="26" rx="4" fill="#FAF9F8" stroke="#EAEAEA" strokeWidth="1.2" />
            <rect x="18" y="98" width="58" height="6" rx="3" fill="#1557F5" />
            <rect x="84" y="96" width="18" height="10" rx="3" fill="#111111" />
          </svg>
        </div>
      </div>
    </div>

    <div className="flex items-center justify-between pt-2 border-t border-[#111111]/10 text-[8.5px] sm:text-[9px] text-[#111111]/55 font-medium">
      <span>Role-Based Pipelines</span>
      <span>Live Telemetry Grid</span>
    </div>
  </div>
);

const VelouraHeroPreview: React.FC = () => (
  <div
    className="relative w-full h-full overflow-hidden select-none flex flex-col justify-between p-4 sm:p-5"
    style={{
      background: 'linear-gradient(150deg, #FAF8F5 0%, #F3EFEA 60%, #EAE3DC 100%)',
    }}
  >
    <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-2.5">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-[#1C1917]" />
        <span className="font-display text-[11px] sm:text-xs font-extrabold tracking-tight text-[#1C1917]">
          veloura
        </span>
      </div>
      <div className="flex items-center gap-3 text-[9px] sm:text-[10px] font-medium text-[#1C1917]/60">
        <span>Objects</span>
        <span>Lighting</span>
        <span>Atelier</span>
      </div>
      <span className="px-2 py-0.5 text-[8.5px] sm:text-[9px] font-semibold bg-[#1C1917] text-[#FAF8F5] rounded-sm">
        Bag (2)
      </span>
    </div>

    <div className="grid grid-cols-12 gap-3 items-center my-auto py-2">
      <div className="col-span-7 space-y-2 pr-1">
        <span className="block text-[8.5px] sm:text-[9px] font-semibold tracking-[0.14em] uppercase text-[#78716C]">
          Architectural Living
        </span>
        <h3 className="font-display text-sm sm:text-base md:text-lg font-extrabold leading-[1.1] tracking-tight text-[#1C1917]">
          Sculpted Objects for Quiet Spaces.
        </h3>
        <p className="text-[9.5px] sm:text-[10.5px] leading-snug text-[#1C1917]/70 max-w-[95%]">
          Hand-finished travertine, brushed brass &amp; tactile minimalist lighting.
        </p>
        <div className="pt-1 flex items-center gap-2">
          <span className="inline-block px-2.5 py-1 bg-[#1C1917] text-[#FAF8F5] text-[9px] font-bold tracking-wide rounded-sm">
            Shop Lookbook
          </span>
        </div>
      </div>

      <div className="col-span-5 relative flex items-center justify-center">
        <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-2xl bg-[#E5DDD3] border border-[#1C1917]/12 flex items-center justify-center relative overflow-hidden">
          <svg
            viewBox="0 0 120 140"
            className="w-[82%] h-[82%] vl-work-preview-float"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="60" cy="48" r="28" fill="#FAF8F5" />
            <path d="M32 48C32 32.5 44.5 20 60 20C75.5 20 88 32.5 88 48H32Z" fill="#1C1917" />
            <rect x="57" y="48" width="6" height="44" fill="#78716C" />
            <path d="M40 112L48 88H72L80 112H40Z" fill="#C7B9A8" stroke="#1C1917" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>

    <div className="flex items-center justify-between pt-2 border-t border-[#1C1917]/10 text-[8.5px] sm:text-[9px] text-[#1C1917]/55 font-medium">
      <span>Curated Commerce</span>
      <span>Slide-Over Bag UI</span>
    </div>
  </div>
);

const KinetixHeroPreview: React.FC = () => (
  <div
    className="relative w-full h-full overflow-hidden select-none flex flex-col justify-between p-4 sm:p-5 text-white"
    style={{
      background: 'linear-gradient(145deg, #0D0F14 0%, #131824 55%, #1557F5 135%)',
    }}
  >
    <div className="relative z-10 flex items-center justify-between border-b border-white/12 pb-2.5">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-[#1557F5]" />
        <span className="font-display text-[11px] sm:text-xs font-extrabold tracking-tight text-white">
          kinetix
        </span>
      </div>
      <div className="flex items-center gap-3 text-[9px] sm:text-[10px] font-medium text-white/60">
        <span>Index</span>
        <span>Archive</span>
        <span>About</span>
      </div>
      <span className="px-2 py-0.5 text-[8.5px] sm:text-[9px] font-bold border border-white/25 text-white rounded-sm">
        2026
      </span>
    </div>

    <div className="relative z-10 grid grid-cols-12 gap-3 items-center my-auto py-2">
      <div className="col-span-7 space-y-2 pr-1">
        <span className="block text-[8.5px] sm:text-[9px] font-semibold tracking-[0.14em] uppercase text-[#6EA0FF]">
          Creative Engineering Studio
        </span>
        <h3 className="font-display text-sm sm:text-base md:text-lg font-extrabold leading-[1.08] tracking-tight text-white">
          Digital Systems With Visual Gravity.
        </h3>
        <p className="text-[9.5px] sm:text-[10.5px] leading-snug text-white/70 max-w-[95%]">
          Interactive WebGL stages, kinetic typography &amp; flagship product launches.
        </p>
        <div className="pt-1 flex items-center gap-2">
          <span className="inline-block px-2.5 py-1 bg-white text-[#111111] text-[9px] font-bold tracking-wide rounded-sm">
            View Case Studies
          </span>
        </div>
      </div>

      <div className="col-span-5 relative flex items-center justify-center">
        <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-xl border border-white/15 bg-white/[0.04] flex items-center justify-center relative overflow-hidden">
          <svg
            viewBox="0 0 120 130"
            className="w-[86%] h-[86%] vl-work-preview-float"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="60" cy="65" r="36" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.3" />
            <ellipse cx="60" cy="65" rx="36" ry="16" stroke="#6EA0FF" strokeWidth="1.5" transform="rotate(-24 60 65)" />
            <ellipse cx="60" cy="65" rx="36" ry="16" stroke="#1557F5" strokeWidth="1.5" transform="rotate(32 60 65)" />
            <circle cx="60" cy="65" r="10" fill="#1557F5" />
            <circle cx="60" cy="65" r="4" fill="#FFFFFF" />
          </svg>
        </div>
      </div>
    </div>

    <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/12 text-[8.5px] sm:text-[9px] text-white/55 font-medium">
      <span>Interactive Showreel</span>
      <span>Motion Architecture</span>
    </div>
  </div>
);

const renderProjectPreview = (id: ShowcaseProjectItem['id']) => {
  switch (id) {
    case 'herbunic':
      return <HerbunicHeroPreview />;
    case 'leapx':
      return <LeapxHeroPreview />;
    case 'nexaora':
      return <NexaoraHeroPreview />;
    case 'veloura':
      return <VelouraHeroPreview />;
    case 'kinetix':
      return <KinetixHeroPreview />;
  }
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProjectDemo,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const holderRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState<number>(0);

  const activeIndexRef = useRef<number>(0);
  const progressProxyRef = useRef<{ value: number }>({ value: 0 });
  const dragOffsetRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartRef = useRef<{ x: number; y: number; lockedAxis: 'x' | 'y' | null } | null>(
    null
  );

  const totalProjects = SHOWCASE_PROJECTS.length;

  /**
   * Computes and applies smooth 3D layered transforms to each Jumbo Card holder
   * for Desktop (`>=1024px`) driven continuously by `progressIndex` (`0` .. `totalProjects - 1`).
   */
  const applyDesktopLayeredTransforms = useCallback(
    (progressIndex: number) => {
      for (let i = 0; i < totalProjects; i++) {
        const holder = holderRefs.current[i];
        if (!holder) continue;

        const delta = i - progressIndex; // 0 = active front card, -1 = left prev, +1 = right next
        const absDelta = Math.abs(delta);

        const clampedDelta = Math.max(-2.2, Math.min(2.2, delta));
        const txPercent = -50 + clampedDelta * 54;
        const scale = Math.max(0.72, 1 - absDelta * 0.14);
        const tzPx = -absDelta * 95;
        const rotY = Math.max(-8, Math.min(8, -delta * 6));

        let opacity = 1;
        if (absDelta <= 1.15) {
          opacity = 1;
        } else if (absDelta <= 1.95) {
          opacity = Math.max(0, 1 - (absDelta - 1.15) / 0.8);
        } else {
          opacity = 0;
        }

        const zIndex = Math.round(50 - absDelta * 15);

        holder.style.zIndex = String(zIndex);
        holder.style.opacity = opacity.toFixed(3);
        holder.style.pointerEvents = absDelta < 1.35 ? 'auto' : 'none';
        holder.style.transition = 'none';
        holder.style.transform = `translate3d(${txPercent.toFixed(2)}%, -50%, ${tzPx.toFixed(
          1
        )}px) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(2)}deg)`;
      }
    },
    [totalProjects]
  );

  /**
   * Computes and applies continuous 3D Right-Stacked Jumbo Card transforms for
   * Mobile (`<768px`) and Tablet (`768px-1023px`), driven smoothly by BOTH vertical page
   * scrolling (`progressIndex`) AND live horizontal touch swipe (`dragPx`).
   */
  const applyMobileTabletStackedTransforms = useCallback(
    (progressIndex: number, dragPx: number) => {
      const isTablet = typeof window !== 'undefined' && window.innerWidth >= 640;
      const stackStepX = isTablet ? 34 : 21;
      const stackStepY = isTablet ? 4 : 3;

      // Convert horizontal swipe drag into fractional card progress so scroll & swipe share one unified continuum
      const dragDelta = -dragPx / 210;
      const effectiveIndex = Math.max(
        -0.35,
        Math.min(totalProjects - 1 + 0.35, progressIndex + dragDelta)
      );

      for (let i = 0; i < totalProjects; i++) {
        const holder = holderRefs.current[i];
        if (!holder) continue;

        const rel = i - effectiveIndex; // 0 = front active card, +1 = 2nd right card, +2 = 3rd right card, <0 = sliding away left

        if (rel < 0) {
          // Card sliding away to the left as visitor scrolls down or swipes left
          const t = Math.min(1.25, -rel);
          const normT = Math.min(1, t);
          const slideEase = 1 - Math.pow(1 - normT, 1.35);
          const txPercent = -slideEase * 124 - Math.max(0, t - 1) * 30;
          const scale = Math.max(0.88, 1 - slideEase * 0.08);
          const rotZ = -slideEase * 3.6;
          // Keep card opaque until it has slid past the center of the incoming card to prevent ghosting overlap
          const opacity = t <= 0.54 ? 1 : Math.max(0, 1 - (t - 0.54) / 0.42);
          const zIndex = t < 0.95 ? 35 : 5;

          holder.style.zIndex = String(zIndex);
          holder.style.opacity = opacity.toFixed(3);
          holder.style.pointerEvents = t < 0.25 ? 'auto' : 'none';
          holder.style.transition = 'none';
          holder.style.transform = `translate3d(${txPercent.toFixed(
            2
          )}%, -50%, 8px) scale(${scale.toFixed(3)}) rotateZ(${rotZ.toFixed(2)}deg)`;
        } else if (rel <= 1) {
          // Interpolating between slot 1 (rel=1, +stackStepX, scale 0.91) and Active Foreground Card (rel=0, 0px, scale 1.0)
          const t = rel; // 0 at active front, 1 at 2nd card slot
          const smoothT = t * t * (3 - 2 * t);
          const txPx = smoothT * stackStepX;
          const tyPx = smoothT * stackStepY;
          const tzPx = -smoothT * 40;
          const scale = 1 - smoothT * 0.09;
          const zIndex = Math.round(30 - smoothT * 10);

          holder.style.zIndex = String(zIndex);
          holder.style.opacity = '1';
          holder.style.pointerEvents = 'auto';
          holder.style.transition = 'none';
          holder.style.transform = `translate3d(${txPx.toFixed(
            2
          )}px, calc(-50% + ${tyPx.toFixed(2)}px), ${tzPx.toFixed(
            1
          )}px) scale(${scale.toFixed(3)})`;
        } else if (rel <= 2) {
          // Interpolating between slot 2 (rel=2, +1.95*stackStepX, scale 0.82) and slot 1 (rel=1, +stackStepX, scale 0.91)
          const t = rel - 1; // 0 at slot 1, 1 at slot 2
          const smoothT = t * t * (3 - 2 * t);
          const txPx = stackStepX * (1 + smoothT * 0.95);
          const tyPx = stackStepY * (1 + smoothT);
          const tzPx = -40 - smoothT * 40;
          const scale = 0.91 - smoothT * 0.09;
          const zIndex = Math.round(20 - smoothT * 10);

          holder.style.zIndex = String(zIndex);
          holder.style.opacity = '1';
          holder.style.pointerEvents = 'auto';
          holder.style.transition = 'none';
          holder.style.transform = `translate3d(${txPx.toFixed(
            2
          )}px, calc(-50% + ${tyPx.toFixed(2)}px), ${tzPx.toFixed(
            1
          )}px) scale(${scale.toFixed(3)})`;
        } else if (rel <= 3) {
          // 4th card emerging smoothly into slot 2 from behind
          const t = rel - 2; // 0 at slot 2, 1 at slot 3
          const smoothT = t * t * (3 - 2 * t);
          const txPx = stackStepX * (1.95 + smoothT * 0.35);
          const tyPx = stackStepY * (2 + smoothT * 0.5);
          const tzPx = -80 - smoothT * 40;
          const scale = 0.82 - smoothT * 0.07;
          const opacity = Math.max(0, 1 - smoothT);

          holder.style.zIndex = '5';
          holder.style.opacity = opacity.toFixed(3);
          holder.style.pointerEvents = 'none';
          holder.style.transition = 'none';
          holder.style.transform = `translate3d(${txPx.toFixed(
            2
          )}px, calc(-50% + ${tyPx.toFixed(2)}px), ${tzPx.toFixed(
            1
          )}px) scale(${scale.toFixed(3)})`;
        } else {
          holder.style.zIndex = '1';
          holder.style.opacity = '0';
          holder.style.pointerEvents = 'none';
          holder.style.transition = 'none';
          holder.style.transform = `translate3d(${(stackStepX * 2.3).toFixed(
            1
          )}px, -50%, -120px) scale(0.75)`;
        }
      }
    },
    [totalProjects]
  );

  /**
   * Renders the current card positions for the active viewport mode (Desktop vs Mobile/Tablet).
   */
  const renderCurrentFrame = useCallback(() => {
    if (typeof window === 'undefined') return;
    const currentProgress = progressProxyRef.current.value;
    if (window.innerWidth >= 1024) {
      applyDesktopLayeredTransforms(currentProgress);
    } else {
      applyMobileTabletStackedTransforms(currentProgress, dragOffsetRef.current);
    }

    const nearest = Math.max(
      0,
      Math.min(totalProjects - 1, Math.round(currentProgress - dragOffsetRef.current / 210))
    );
    if (nearest !== activeIndexRef.current) {
      activeIndexRef.current = nearest;
      setActiveIndex(nearest);
    }
  }, [applyDesktopLayeredTransforms, applyMobileTabletStackedTransforms, totalProjects]);

  /**
   * Navigates to a specific project card index across Desktop, Tablet, and Mobile,
   * animating the cards with GSAP and syncing the section's sticky scroll track.
   */
  const goToProject = useCallback(
    (targetIndex: number, syncScroll = true) => {
      const clamped = Math.max(0, Math.min(totalProjects - 1, targetIndex));
      activeIndexRef.current = clamped;
      setActiveIndex(clamped);

      gsap.to(progressProxyRef.current, {
        value: clamped,
        duration: 0.48,
        ease: 'power3.out',
        overwrite: 'auto',
        onUpdate: renderCurrentFrame,
      });

      if (syncScroll && typeof window !== 'undefined') {
        const section = sectionRef.current;
        if (section) {
          const rect = section.getBoundingClientRect();
          const sectionTop = window.scrollY + rect.top;
          const stickyOffset = 64;
          const scrollableDistance = Math.max(1, (rect.height - window.innerHeight) * 0.9);
          if (rect.top <= stickyOffset + 120 && rect.bottom >= window.innerHeight * 0.5) {
            const targetProgress = clamped / Math.max(1, totalProjects - 1);
            const targetScrollY = sectionTop - stickyOffset + targetProgress * scrollableDistance;
            window.scrollTo({
              top: Math.max(0, targetScrollY),
              behavior: 'smooth',
            });
          }
        }
      }
    },
    [renderCurrentFrame, totalProjects]
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof window === 'undefined') return;

    // Clear any ancestor ScrollRevealSection transform so native position: sticky works on mobile & desktop
    const revealWrapper = section.closest('[data-testid="reveal-home-projects"]') as HTMLElement | null;
    if (revealWrapper) {
      revealWrapper.style.transform = 'none';
      revealWrapper.style.opacity = '1';
    }

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    let isInView = false;
    let scrollRafId = 0;
    let scrollIdleTimerId = 0;
    let pointerRafId = 0;
    let pendingPointerX = 0;
    let pendingPointerY = 0;

    if (reducedMotionQuery.matches || typeof IntersectionObserver === 'undefined') {
      section.classList.add('is-revealed');
      section.style.setProperty('--underline-progress', '1');
      section.style.setProperty('--projects-parallax', '0px');
    }

    const revealObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries, observer) => {
              if (entries[0]?.isIntersecting) {
                section.classList.add('is-revealed');
                section.style.setProperty('--underline-progress', '1');
                observer.disconnect();
              }
            },
            { threshold: 0.08 }
          )
        : null;

    const viewportObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isInView = Boolean(entries[0]?.isIntersecting);
              if (isInView) {
                scheduleScrollUpdate();
              }
            },
            { rootMargin: '160px 0px 160px 0px', threshold: 0 }
          )
        : null;

    // Shapes continuous scroll progress (0..4) with a reading dwell plateau at each card
    // and a silky S-curve transition ramp between cards.
    const shapeScrollProgressToIndex = (clampedProgress: number): number => {
      if (clampedProgress <= 0.02) return 0;
      if (clampedProgress >= 0.96) return totalProjects - 1;
      const rawFloat = clampedProgress * (totalProjects - 1);
      const base = Math.min(totalProjects - 2, Math.floor(rawFloat));
      const frac = rawFloat - base;
      const plateau = 0.16;
      if (frac <= plateau) return base;
      if (frac >= 1 - plateau) return base + 1;
      const u = (frac - plateau) / (1 - 2 * plateau);
      const smoothU = u * u * (3 - 2 * u);
      return base + smoothU;
    };

    const updateFromScroll = () => {
      scrollRafId = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const stickyOffset = 64;

      // Heading underline progress
      const drawStart = vh * 0.92;
      const drawEnd = vh * 0.36;
      const rawDraw = (drawStart - rect.top) / Math.max(1, drawStart - drawEnd);
      const clampedDraw = Math.max(0, Math.min(1, rawDraw));
      section.style.setProperty('--underline-progress', clampedDraw.toFixed(3));

      // Scroll-driven card progress across the sticky section track (works on Mobile, Tablet, AND Desktop)
      const scrollableDistance = Math.max(1, (rect.height - vh) * 0.9);
      const rawProgress = (stickyOffset - rect.top) / scrollableDistance;

      if (rawProgress >= -0.12 && rawProgress <= 1.15 && !isDraggingRef.current) {
        const clampedProgress = Math.max(0, Math.min(1, rawProgress));
        const isMobileOrTablet = window.innerWidth < 1024;
        const shapedTarget = shapeScrollProgressToIndex(clampedProgress);

        if (reducedMotionQuery.matches) {
          progressProxyRef.current.value = Math.round(shapedTarget);
          renderCurrentFrame();
        } else {
          // Speed-controlled damping: caps fast scroll flicks to a smooth, readable transition pace
          const delta = Math.abs(shapedTarget - progressProxyRef.current.value);
          const controlledDuration = isMobileOrTablet
            ? Math.min(0.68, Math.max(0.38, delta * 0.48))
            : Math.min(0.54, Math.max(0.3, delta * 0.38));

          gsap.to(progressProxyRef.current, {
            value: shapedTarget,
            duration: controlledDuration,
            ease: 'power3.out',
            overwrite: 'auto',
            onUpdate: renderCurrentFrame,
          });

          // Magnetic scroll-idle settle: when scrolling pauses, finish settling to the nearest full card
          if (scrollIdleTimerId) {
            window.clearTimeout(scrollIdleTimerId);
          }
          scrollIdleTimerId = window.setTimeout(() => {
            if (isDraggingRef.current) return;
            const settledCardIndex = Math.max(
              0,
              Math.min(totalProjects - 1, Math.round(shapedTarget))
            );
            gsap.to(progressProxyRef.current, {
              value: settledCardIndex,
              duration: 0.42,
              ease: 'power3.out',
              overwrite: 'auto',
              onUpdate: renderCurrentFrame,
            });
          }, 135);
        }
      }
    };

    const scheduleScrollUpdate = () => {
      if (!scrollRafId) {
        scrollRafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    const handleScroll = () => {
      scheduleScrollUpdate();
    };

    const handleResize = () => {
      renderCurrentFrame();
      scheduleScrollUpdate();
    };

    revealObserver?.observe(section);
    viewportObserver?.observe(section);

    // Initial render
    renderCurrentFrame();
    scheduleScrollUpdate();

    const applySectionPointer = () => {
      pointerRafId = 0;
      const rect = section.getBoundingClientRect();
      const localX = pendingPointerX - rect.left;
      const localY = pendingPointerY - rect.top;
      section.style.setProperty('--section-mx', `${localX.toFixed(1)}px`);
      section.style.setProperty('--section-my', `${localY.toFixed(1)}px`);
    };

    const handleSectionPointerMove = (e: MouseEvent) => {
      if (!isInView || reducedMotionQuery.matches || !finePointerQuery.matches) return;
      pendingPointerX = e.clientX;
      pendingPointerY = e.clientY;
      section.classList.add('is-pointer-active');
      if (!pointerRafId) {
        pointerRafId = window.requestAnimationFrame(applySectionPointer);
      }
    };

    const handleSectionPointerLeave = () => {
      section.classList.remove('is-pointer-active');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    section.addEventListener('mousemove', handleSectionPointerMove, { passive: true });
    section.addEventListener('mouseleave', handleSectionPointerLeave, { passive: true });

    return () => {
      revealObserver?.disconnect();
      viewportObserver?.disconnect();
      if (scrollRafId) window.cancelAnimationFrame(scrollRafId);
      if (scrollIdleTimerId) window.clearTimeout(scrollIdleTimerId);
      if (pointerRafId) window.cancelAnimationFrame(pointerRafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      section.removeEventListener('mousemove', handleSectionPointerMove);
      section.removeEventListener('mouseleave', handleSectionPointerLeave);
    };
  }, [renderCurrentFrame, totalProjects]);

  // Native Mobile & Tablet Touch Swipe Handlers (Never locks vertical page scrolling)
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    dragStartRef.current = { x: touch.clientX, y: touch.clientY, lockedAxis: null };
    isDraggingRef.current = false;
    dragOffsetRef.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - dragStartRef.current.x;
    const dy = touch.clientY - dragStartRef.current.y;

    if (!dragStartRef.current.lockedAxis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      dragStartRef.current.lockedAxis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    }

    if (dragStartRef.current.lockedAxis === 'x') {
      isDraggingRef.current = true;
      if (
        (activeIndexRef.current === 0 && dx > 0) ||
        (activeIndexRef.current === totalProjects - 1 && dx < 0)
      ) {
        dragOffsetRef.current = dx * 0.35;
      } else {
        dragOffsetRef.current = dx;
      }
      renderCurrentFrame();
    }
  };

  const handleTouchEnd = () => {
    if (!dragStartRef.current) return;
    const wasHorizontal = dragStartRef.current.lockedAxis === 'x';
    const finalDrag = dragOffsetRef.current;

    dragStartRef.current = null;
    isDraggingRef.current = false;
    dragOffsetRef.current = 0;

    if (wasHorizontal) {
      const threshold = 40;
      if (finalDrag <= -threshold && activeIndexRef.current < totalProjects - 1) {
        goToProject(activeIndexRef.current + 1);
        return;
      } else if (finalDrag >= threshold && activeIndexRef.current > 0) {
        goToProject(activeIndexRef.current - 1);
        return;
      }
      renderCurrentFrame();
    }
  };

  const handleCardActionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    project: ShowcaseProjectItem,
    index: number
  ) => {
    if (index !== activeIndex) {
      e.preventDefault();
      goToProject(index);
      return;
    }

    if (!project.isExternal) {
      e.preventDefault();
      if (project.demoProject && onSelectProjectDemo) {
        onSelectProjectDemo(project.demoProject);
      }
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="vl-projects-section"
      aria-labelledby="projects-heading"
    >
      <div className="vl-projects-sticky-stage">
        {/* Ambient Technical Grid & Electric-Blue Radial Diffusion Layer */}
        <div className="vl-projects-bg" aria-hidden="true">
          <div className="vl-projects-grid" />
          <div className="vl-projects-orb-wrap">
            <div className="vl-projects-orb-primary" />
            <div className="vl-projects-orb-secondary" />
          </div>
          <div className="vl-projects-pointer-glow" />
        </div>

        <div className="vl-projects-inner">
          <header className="vl-projects-header">
            <div>
              <div className="vl-projects-eyebrow">04. OUR WORK</div>

              <h2 id="projects-heading" className="vl-projects-heading">
                {HEADING_WORDS.map((word, idx) => (
                  <span key={word} className="vl-projects-word-mask">
                    <span
                      className="vl-projects-word"
                      style={{ transitionDelay: `${idx * 65}ms` }}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </h2>

              <div className="vl-projects-underline-track" aria-hidden="true">
                <div className="vl-projects-underline-fill" />
              </div>
            </div>

            {/* Active Project Counter & Navigation Controls */}
            <div className="flex items-center justify-between lg:justify-end gap-4 pt-3 lg:pt-0">
              <div className="font-mono-num text-xs font-bold tracking-wider text-[#111111]/60">
                <span className="text-[#1557F5]">
                  {SHOWCASE_PROJECTS[activeIndex]?.number ?? '01'}
                </span>{' '}
                / 0{totalProjects}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => goToProject(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous project"
                  data-testid="work-prev-btn"
                  className="w-10 h-10 rounded-xl bg-white border border-[#EAEAEA] text-[#111111] hover:border-[#1557F5] hover:text-[#1557F5] disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goToProject(activeIndex + 1)}
                  disabled={activeIndex === totalProjects - 1}
                  aria-label="Next project"
                  data-testid="work-next-btn"
                  className="w-10 h-10 rounded-xl bg-white border border-[#EAEAEA] text-[#111111] hover:border-[#1557F5] hover:text-[#1557F5] disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>

          {/* Layered Jumbo Project Cards Stage */}
          <div className="vl-jumbo-stage-wrap">
            <div
              ref={deckRef}
              data-testid="work-jumbo-deck"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={handleTouchEnd}
              className="vl-jumbo-deck"
            >
              {SHOWCASE_PROJECTS.map((project, index) => {
                const isActive = index === activeIndex;

                return (
                  <div
                    key={project.id}
                    ref={(el) => {
                      holderRefs.current[index] = el;
                    }}
                    data-testid={`work-holder-${project.id}`}
                    data-active={isActive ? 'true' : 'false'}
                    onClick={() => {
                      if (!isActive) {
                        goToProject(index);
                      }
                    }}
                    className="vl-jumbo-card-holder"
                  >
                    <article
                      data-testid={`work-card-${project.id}`}
                      className={`vl-project-card group ${
                        isActive ? 'is-active-card' : 'cursor-pointer'
                      }`}
                    >
                      {/* Hero Section Preview Picture */}
                      <a
                        href={project.href}
                        target={project.isExternal ? '_blank' : undefined}
                        rel={project.isExternal ? 'noopener noreferrer' : undefined}
                        onClick={(e) => handleCardActionClick(e, project, index)}
                        aria-label={`Open ${project.name} project preview`}
                        className="vl-project-preview-link"
                      >
                        <div className="vl-project-preview-canvas">
                          {renderProjectPreview(project.id)}
                        </div>
                        <div className="vl-project-preview-sheen" aria-hidden="true" />
                      </a>

                      {/* Brand Name Link Underneath Preview (no domain extension displayed) */}
                      <a
                        href={project.href}
                        target={project.isExternal ? '_blank' : undefined}
                        rel={project.isExternal ? 'noopener noreferrer' : undefined}
                        onClick={(e) => handleCardActionClick(e, project, index)}
                        data-testid={`work-link-${project.id}`}
                        className="vl-project-footer-link"
                      >
                        <div className="vl-project-meta">
                          <span className="vl-project-num">{project.number}</span>
                          <span className="vl-project-name">{project.name}</span>
                          <span className="hidden sm:inline-block text-xs text-[#111111]/45 font-medium pl-1">
                            · {project.category}
                          </span>
                        </div>

                        <div className="vl-project-action-wrap">
                          <span className="vl-project-visit-hint">
                            {project.isExternal ? 'Visit' : 'Explore'}
                          </span>
                          <span className="vl-project-arrow-btn" aria-hidden="true">
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="vl-project-arrow-svg"
                            >
                              <path d="M7 17L17 7" />
                              <path d="M8 7h9v9" />
                            </svg>
                          </span>
                        </div>
                      </a>
                    </article>
                  </div>
                );
              })}
            </div>

            {/* Pagination Dots Below the Carousel */}
            <div
              role="tablist"
              aria-label="Project showcase pagination"
              data-testid="work-pagination-dots"
              className="mt-5 sm:mt-7 flex items-center justify-center gap-2.5"
            >
              {SHOWCASE_PROJECTS.map((project, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show project ${project.number} ${project.name}`}
                    data-testid={`work-dot-${project.id}`}
                    onClick={() => goToProject(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-8 bg-[#1557F5] shadow-[0_0_12px_rgba(21,87,245,0.45)]'
                        : 'w-2.5 bg-[#111111]/20 hover:bg-[#1557F5]/50'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
