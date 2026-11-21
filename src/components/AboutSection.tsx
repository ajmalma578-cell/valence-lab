import React, { useState, useEffect, useRef } from 'react';
import { useInteractive3D } from '../utils/useInteractive3D';

interface AboutSectionProps {
  onNavigate: (sectionId: string) => void;
  onPrefillService?: (serviceTitle: string) => void;
  showBlueprint?: boolean;
  isStandalonePage?: boolean;
}

interface EcosystemWindowConfig {
  number: string;
  title: string;
  domain: string;
  enterTransform: string;
  restRotate: string;
  parallaxMultiplier: number;
  staggerClass: string;
  delayMs: number;
}

const ECOSYSTEM_WINDOWS: EcosystemWindowConfig[] = [
  {
    number: '01',
    title: 'Business Websites',
    domain: 'valence.co',
    enterTransform: 'translate3d(-18px, -14px, 0)',
    restRotate: 'rotateX(1.5deg) rotateY(2.2deg)',
    parallaxMultiplier: -10,
    staggerClass: '',
    delayMs: 0,
  },
  {
    number: '02',
    title: 'Customised ERP',
    domain: 'ops.valence.app',
    enterTransform: 'translate3d(18px, -12px, 0)',
    restRotate: 'rotateX(1.5deg) rotateY(-2.2deg)',
    parallaxMultiplier: 14,
    staggerClass: 'sm:mt-7',
    delayMs: 90,
  },
  {
    number: '03',
    title: 'E-commerce',
    domain: 'shop.studio',
    enterTransform: 'translate3d(-16px, 16px, 0)',
    restRotate: 'rotateX(-1.5deg) rotateY(2deg)',
    parallaxMultiplier: 9,
    staggerClass: 'sm:-mt-3',
    delayMs: 170,
  },
  {
    number: '04',
    title: 'Portfolios',
    domain: 'alex.design',
    enterTransform: 'translate3d(16px, 18px, 0)',
    restRotate: 'rotateX(-1.5deg) rotateY(-2deg)',
    parallaxMultiplier: -12,
    staggerClass: 'sm:mt-4',
    delayMs: 250,
  },
];

const BusinessWebsitePreview: React.FC = () => (
  <div className="p-2.5 sm:p-3 bg-white space-y-2 sm:space-y-2.5 text-left select-none">
    {/* Mini Navbar */}
    <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#EAEAEA]">
      <div className="flex items-center gap-1">
        <span className="w-2 h-2 rounded-xs bg-[#111111]" />
        <span className="font-display text-[8px] sm:text-[9px] font-extrabold tracking-tight text-[#111111]">
          MERIDIAN
        </span>
      </div>
      <div className="hidden sm:flex items-center gap-2 text-[7px] text-[#111111]/55 font-medium">
        <span>Solutions</span>
        <span>Clients</span>
        <span className="px-1.5 py-0.5 rounded bg-[#1557F5] text-white font-bold">
          Contact
        </span>
      </div>
      <span className="sm:hidden px-1.5 py-0.5 rounded bg-[#1557F5] text-[7px] text-white font-bold">
        Contact
      </span>
    </div>

    {/* Editorial Hero */}
    <div className="grid grid-cols-12 gap-2 items-center">
      <div className="col-span-8 space-y-1">
        <span className="inline-block text-[6.5px] sm:text-[7px] font-bold uppercase tracking-wider text-[#1557F5]">
          Enterprise Advisory
        </span>
        <p className="font-display text-[9.5px] sm:text-[11px] font-extrabold leading-[1.15] text-[#111111]">
          Strategy built for lasting growth.
        </p>
        <div className="pt-0.5 flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded bg-[#1557F5] text-[7px] font-bold text-white">
            Book Call
          </span>
          <span className="px-1.5 py-0.5 rounded border border-[#EAEAEA] text-[7px] font-semibold text-[#111111]/70">
            Work
          </span>
        </div>
      </div>
      <div className="col-span-4 aspect-4/3 rounded-md bg-[#FAF9F8] border border-[#EAEAEA] p-1.5 flex flex-col justify-between">
        <span className="w-3 h-0.5 rounded-full bg-[#1557F5]" />
        <div className="space-y-1">
          <div className="h-1 w-full rounded-full bg-[#111111]/15" />
          <div className="h-1 w-3/4 rounded-full bg-[#1557F5]/40" />
        </div>
      </div>
    </div>

    {/* Bottom Metric Row */}
    <div className="grid grid-cols-3 gap-1.5 pt-1.5 border-t border-[#EAEAEA]">
      {[
        { k: '140+', v: 'Clients' },
        { k: '99.9%', v: 'Uptime' },
        { k: '14d', v: 'Launch' },
      ].map((m) => (
        <div key={m.v} className="rounded bg-[#FAF9F8] px-1.5 py-1">
          <div className="font-mono-num text-[8px] sm:text-[9px] font-bold text-[#111111]">
            {m.k}
          </div>
          <div className="text-[6.5px] text-[#111111]/50">{m.v}</div>
        </div>
      ))}
    </div>
  </div>
);

const CustomErpPreview: React.FC = () => (
  <div className="bg-white grid grid-cols-12 min-h-[114px] sm:min-h-[126px] text-left select-none">
    {/* Mini Sidebar */}
    <div className="col-span-3 bg-[#FAF9F8] border-r border-[#EAEAEA] p-2 flex flex-col justify-between">
      <div className="space-y-1.5">
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1557F5]" />
          <span className="font-display text-[7px] font-extrabold text-[#111111]">ERP</span>
        </div>
        <div className="space-y-1 pt-0.5">
          <div className="h-2.5 rounded bg-[#1557F5] px-1 flex items-center">
            <span className="h-0.5 w-5 rounded-full bg-white" />
          </div>
          <div className="h-2 rounded bg-white border border-[#EAEAEA]" />
          <div className="h-2 rounded bg-white border border-[#EAEAEA]" />
          <div className="h-2 rounded bg-white border border-[#EAEAEA]" />
        </div>
      </div>
      <div className="h-1.5 w-3/4 rounded-full bg-[#111111]/15" />
    </div>

    {/* Main Dashboard Pane */}
    <div className="col-span-9 p-2 sm:p-2.5 space-y-2">
      <div className="grid grid-cols-3 gap-1">
        <div className="rounded border border-[#EAEAEA] bg-[#FAF9F8] p-1">
          <div className="text-[6px] text-[#111111]/50">Orders</div>
          <div className="font-mono-num text-[8.5px] font-bold text-[#111111]">1,284</div>
        </div>
        <div className="rounded border border-[#1557F5]/30 bg-[#1557F5]/5 p-1">
          <div className="text-[6px] text-[#1557F5] font-semibold">Fulfilled</div>
          <div className="font-mono-num text-[8.5px] font-bold text-[#1557F5]">96.4%</div>
        </div>
        <div className="rounded border border-[#EAEAEA] bg-[#FAF9F8] p-1">
          <div className="text-[6px] text-[#111111]/50">Queue</div>
          <div className="font-mono-num text-[8.5px] font-bold text-[#111111]">18</div>
        </div>
      </div>

      {/* Mini Trend Chart */}
      <div className="rounded border border-[#EAEAEA] bg-[#FAF9F8] px-1.5 py-1">
        <svg viewBox="0 0 140 28" className="w-full h-6" fill="none" aria-hidden="true">
          <path
            d="M2 23L22 18L42 20L66 11L92 14L116 6L138 3"
            stroke="#1557F5"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="116" cy="6" r="2.2" fill="#1557F5" />
          <circle cx="138" cy="3" r="2.2" fill="#111111" />
        </svg>
      </div>

      {/* Mini Status Table */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[7px] px-1.5 py-0.5 rounded bg-[#FAF9F8]">
          <span className="font-mono-num font-semibold text-[#111111]">#INV-409</span>
          <span className="px-1 rounded bg-[#1557F5]/10 text-[#1557F5] font-bold">Synced</span>
        </div>
        <div className="flex items-center justify-between text-[7px] px-1.5 py-0.5 rounded bg-[#FAF9F8]">
          <span className="font-mono-num font-semibold text-[#111111]">#INV-410</span>
          <span className="text-[#111111]/60 font-medium">Review</span>
        </div>
      </div>
    </div>
  </div>
);

const EcommercePreview: React.FC = () => (
  <div className="p-2.5 sm:p-3 bg-white space-y-2 text-left select-none">
    {/* Storefront Top Bar */}
    <div className="flex items-center justify-between pb-1.5 border-b border-[#EAEAEA]">
      <span className="font-display text-[8px] sm:text-[9px] font-extrabold tracking-widest text-[#111111]">
        ATELIER
      </span>
      <div className="flex items-center gap-1.5">
        <span className="hidden sm:inline-block w-12 h-2.5 rounded-full bg-[#FAF9F8] border border-[#EAEAEA]" />
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#111111] text-[6.5px] font-bold text-white">
          Bag <span className="text-[#1557F5]">2</span>
        </span>
      </div>
    </div>

    {/* 2-Column Product Cards */}
    <div className="grid grid-cols-2 gap-2">
      <div className="rounded-lg border border-[#EAEAEA] p-1.5 space-y-1.5 bg-[#FAF9F8]">
        <div className="aspect-5/3 rounded bg-white border border-[#EAEAEA] flex items-center justify-center">
          <div className="w-6 h-6 rounded-full border-2 border-[#111111]/80 flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-[#1557F5]" />
          </div>
        </div>
        <div className="flex items-baseline justify-between gap-1">
          <span className="text-[7.5px] font-bold text-[#111111] truncate">Desk Lamp</span>
          <span className="font-mono-num text-[7.5px] font-bold text-[#1557F5]">$120</span>
        </div>
        <div className="w-full py-0.5 rounded bg-[#1557F5] text-center text-[6.5px] font-bold text-white">
          Add to Bag
        </div>
      </div>

      <div className="rounded-lg border border-[#EAEAEA] p-1.5 space-y-1.5 bg-[#FAF9F8]">
        <div className="aspect-5/3 rounded bg-white border border-[#EAEAEA] flex items-center justify-center">
          <div className="w-7 h-4 rounded-sm bg-[#111111]" />
        </div>
        <div className="flex items-baseline justify-between gap-1">
          <span className="text-[7.5px] font-bold text-[#111111] truncate">Audio Dock</span>
          <span className="font-mono-num text-[7.5px] font-bold text-[#111111]">$89</span>
        </div>
        <div className="w-full py-0.5 rounded bg-white border border-[#EAEAEA] text-center text-[6.5px] font-bold text-[#111111]">
          Quick View
        </div>
      </div>
    </div>
  </div>
);

const PortfolioPreview: React.FC = () => (
  <div className="p-2.5 sm:p-3 bg-white space-y-2 text-left select-none">
    {/* Editorial Header */}
    <div className="flex items-start justify-between gap-2 pb-1.5 border-b border-[#EAEAEA]">
      <div>
        <p className="font-display text-[9.5px] sm:text-[11px] font-extrabold tracking-tight text-[#111111] leading-none">
          ALEX REID
        </p>
        <p className="text-[7px] text-[#111111]/55 mt-0.5">Design Engineer</p>
      </div>
      <span className="inline-flex items-center gap-1 text-[6.5px] font-bold text-[#1557F5]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#1557F5]" />
        Available
      </span>
    </div>

    {/* Selected Work Showcase */}
    <div className="grid grid-cols-2 gap-2">
      <div className="rounded-lg overflow-hidden border border-[#EAEAEA] bg-[#111111] p-2 flex flex-col justify-between min-h-[66px]">
        <div className="flex items-center justify-between">
          <span className="font-mono-num text-[6.5px] text-white/60">01</span>
          <span className="w-2 h-2 rounded-full bg-[#1557F5]" />
        </div>
        <div>
          <p className="font-display text-[8px] font-bold text-white leading-tight">
            Kinetik OS
          </p>
          <p className="text-[6.5px] text-white/60">Product System</p>
        </div>
      </div>

      <div className="rounded-lg overflow-hidden border border-[#EAEAEA] bg-[#FAF9F8] p-2 flex flex-col justify-between min-h-[66px]">
        <div className="flex items-center justify-between">
          <span className="font-mono-num text-[6.5px] text-[#1557F5] font-bold">02</span>
          <span className="w-3 h-0.5 bg-[#111111]" />
        </div>
        <div>
          <p className="font-display text-[8px] font-bold text-[#111111] leading-tight">
            Mono Type
          </p>
          <p className="text-[6.5px] text-[#111111]/55">Brand Identity</p>
        </div>
      </div>
    </div>
  </div>
);

const renderWindowPreview = (index: number) => {
  switch (index) {
    case 0:
      return <BusinessWebsitePreview />;
    case 1:
      return <CustomErpPreview />;
    case 2:
      return <EcommercePreview />;
    default:
      return <PortfolioPreview />;
  }
};

export const AboutSection: React.FC<AboutSectionProps> = ({
  onNavigate,
  isStandalonePage = false,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const rafIdRef = useRef<number>(0);

  const [isVisible, setIsVisible] = useState(false);
  const [hasSettled, setHasSettled] = useState(false);
  const [isInViewport, setIsInViewport] = useState(false);
  const [scrollFactor, setScrollFactor] = useState(0); // -1 to 1 across viewport travel
  const [lineDrawProgress, setLineDrawProgress] = useState(0); // 0 to 1 progressive SVG stroke draw
  const [isDesktopViewport, setIsDesktopViewport] = useState(true);

  const { prefersReducedMotion } = useInteractive3D();

  useEffect(() => {
    if (prefersReducedMotion) {
      setHasSettled(true);
      return;
    }
    if (!isVisible) return;
    const timer = window.setTimeout(() => setHasSettled(true), 700);
    return () => window.clearTimeout(timer);
  }, [isVisible, prefersReducedMotion]);

  // Track viewport size so mobile reduces/disables parallax cleanly
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsDesktopViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // IntersectionObserver for viewport entrance and scroll-listener gating
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      setIsInViewport(true);
      setLineDrawProgress(1);
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          if (prefersReducedMotion) {
            setLineDrawProgress(1);
          }
          revealObserver.disconnect();
        }
      },
      { threshold: 0.14 }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        setIsInViewport(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0 }
    );

    revealObserver.observe(el);
    activeObserver.observe(el);

    return () => {
      revealObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [prefersReducedMotion]);

  // Smooth scroll-linked parallax and progressive SVG connector line draw via requestAnimationFrame
  useEffect(() => {
    if (prefersReducedMotion) {
      setScrollFactor(0);
      setLineDrawProgress(1);
      return;
    }
    if (!isInViewport) return;

    const updateOnScroll = () => {
      rafIdRef.current = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Normalized vertical position (-1 entering bottom -> 0 centered -> 1 leaving top)
      const sectionCenter = rect.top + rect.height * 0.5;
      const centeredNormalized = (vh * 0.5 - sectionCenter) / Math.max(1, vh * 0.65);
      const clampedParallax = Math.max(-1, Math.min(1, centeredNormalized));

      // Progressive line draw: starts drawing as section enters lower viewport, completes by center
      const drawStart = vh * 0.92;
      const drawEnd = vh * 0.28;
      const rawDraw = (drawStart - rect.top) / Math.max(1, drawStart - drawEnd);
      const clampedDraw = Math.max(0.18, Math.min(1, rawDraw));

      setScrollFactor((prev) =>
        Math.abs(prev - clampedParallax) > 0.006 ? clampedParallax : prev
      );
      setLineDrawProgress((prev) =>
        Math.abs(prev - clampedDraw) > 0.006 ? clampedDraw : prev
      );
    };

    const handleScroll = () => {
      if (!rafIdRef.current) {
        rafIdRef.current = window.requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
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
  }, [isInViewport, prefersReducedMotion]);

  const effectiveDraw = prefersReducedMotion
    ? 1
    : isVisible
    ? Math.max(0.25, lineDrawProgress)
    : 0;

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
            </div>

            {/* Existing Architectural Principles */}
            <div className="pt-6 border-t border-[#EAEAEA] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <h3 className="font-display text-base font-bold text-[#111111]">
                  Built for Real Outcomes
                </h3>
                <p className="text-sm text-[#111111]/70 leading-relaxed">
                  Whether launching a first company website or streamlining internal operations
                  with a custom ERP interface, every layout is built for clarity and speed.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-base font-bold text-[#111111]">
                  Distinctive Brand Craft
                </h3>
                <p className="text-sm text-[#111111]/70 leading-relaxed">
                  We pair bold typography and clean white space with responsive engineering so
                  your digital presence stands out immediately.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Minimal Interconnected Digital Ecosystem (4 Floating Browser Mockups) */}
          <div
            data-testid="about-digital-ecosystem"
            className="lg:col-span-7 relative py-2 sm:py-4"
            style={{ perspective: '1200px' }}
          >
            {/* Thin Curved SVG Ecosystem Connections Behind Browser Windows */}
            <svg
              aria-hidden="true"
              viewBox="0 0 640 460"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full z-0"
            >
              {/* Light Grey Structural Curves (#EAEAEA) */}
              <path
                d="M 160 112 C 260 66, 380 82, 480 132"
                stroke="#EAEAEA"
                strokeWidth="1.5"
              />
              <path
                d="M 136 178 C 110 238, 122 292, 166 334"
                stroke="#EAEAEA"
                strokeWidth="1.5"
              />
              <path
                d="M 504 196 C 526 254, 514 310, 476 346"
                stroke="#EAEAEA"
                strokeWidth="1.5"
              />
              <path
                d="M 176 352 C 276 396, 386 384, 472 348"
                stroke="#EAEAEA"
                strokeWidth="1.5"
              />
              {/* Subtle Cross-Ecosystem Filaments Meeting Central Node */}
              <path
                d="M 255 155 C 295 190, 310 218, 320 232 C 332 248, 360 278, 412 312"
                stroke="#EAEAEA"
                strokeWidth="1.25"
                strokeDasharray="4 4"
              />
              <path
                d="M 398 164 C 362 195, 336 218, 320 232 C 304 246, 274 276, 232 308"
                stroke="#EAEAEA"
                strokeWidth="1.25"
                strokeDasharray="4 4"
              />

              {/* Progressively Drawn Electric Blue Curves (#1557F5) */}
              <path
                d="M 160 112 C 260 66, 380 82, 480 132"
                stroke="#1557F5"
                strokeWidth="1.5"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={Number((1 - effectiveDraw).toFixed(3))}
                className={prefersReducedMotion ? '' : 'transition-[stroke-dashoffset] duration-300 ease-out'}
              />
              <path
                d="M 136 178 C 110 238, 122 292, 166 334"
                stroke="#1557F5"
                strokeWidth="1.5"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={Number((1 - Math.max(0, (effectiveDraw - 0.1) / 0.9)).toFixed(3))}
                className={prefersReducedMotion ? '' : 'transition-[stroke-dashoffset] duration-300 ease-out'}
              />
              <path
                d="M 504 196 C 526 254, 514 310, 476 346"
                stroke="#1557F5"
                strokeWidth="1.5"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={Number((1 - Math.max(0, (effectiveDraw - 0.18) / 0.82)).toFixed(3))}
                className={prefersReducedMotion ? '' : 'transition-[stroke-dashoffset] duration-300 ease-out'}
              />
              <path
                d="M 176 352 C 276 396, 386 384, 472 348"
                stroke="#1557F5"
                strokeWidth="1.5"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={Number((1 - Math.max(0, (effectiveDraw - 0.25) / 0.75)).toFixed(3))}
                className={prefersReducedMotion ? '' : 'transition-[stroke-dashoffset] duration-300 ease-out'}
              />
              <path
                d="M 255 155 C 295 190, 310 218, 320 232 C 332 248, 360 278, 412 312"
                stroke="#1557F5"
                strokeOpacity="0.45"
                strokeWidth="1.25"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={Number((1 - Math.max(0, (effectiveDraw - 0.12) / 0.88)).toFixed(3))}
                className={prefersReducedMotion ? '' : 'transition-[stroke-dashoffset] duration-300 ease-out'}
              />

              {/* Circular Connection Nodes */}
              {[
                { cx: 320, cy: 90, threshold: 0.35 },
                { cx: 120, cy: 256, threshold: 0.45 },
                { cx: 516, cy: 268, threshold: 0.55 },
                { cx: 326, cy: 374, threshold: 0.65 },
                { cx: 320, cy: 232, threshold: 0.5, isHub: true },
              ].map((node, idx) => {
                const isLit = effectiveDraw >= node.threshold;
                return (
                  <g
                    key={idx}
                    className={prefersReducedMotion ? '' : 'transition-opacity duration-300 ease-out'}
                    style={{ opacity: isLit ? 1 : 0.25 }}
                  >
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r={node.isHub ? 9 : 6.5}
                      fill="#1557F5"
                      fillOpacity={node.isHub ? '0.12' : '0.08'}
                    />
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r={node.isHub ? 4 : 3}
                      fill="#FFFFFF"
                      stroke="#1557F5"
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}
            </svg>

            {/* 4 Realistic Floating Browser-Window Mockups (2x2 Balanced Composition on Mobile & Desktop) */}
            <div className="relative z-10 grid grid-cols-2 gap-3 sm:gap-5 lg:gap-6 items-start">
              {ECOSYSTEM_WINDOWS.map((win, index) => {
                const parallaxY =
                  prefersReducedMotion || !isDesktopViewport
                    ? 0
                    : Number((scrollFactor * win.parallaxMultiplier).toFixed(2));

                const settledTransform =
                  prefersReducedMotion
                    ? 'none'
                    : isDesktopViewport
                    ? `translate3d(0, ${parallaxY}px, 0) ${win.restRotate}`
                    : 'translate3d(0, 0, 0)';

                return (
                  <article
                    key={win.number}
                    data-testid={`ecosystem-window-${win.number}`}
                    className={`${win.staggerClass} group rounded-xl sm:rounded-2xl bg-white border border-[#EAEAEA] hover:border-[#1557F5]/65 shadow-[0_14px_34px_-18px_rgba(17,17,17,0.16)] hover:shadow-[0_20px_40px_-18px_rgba(21,87,245,0.2)] overflow-hidden ${
                      prefersReducedMotion
                        ? ''
                        : hasSettled
                        ? 'transition-[transform,border-color,box-shadow] duration-200 ease-out'
                        : 'transition-[opacity,transform,border-color,box-shadow] duration-500 ease-out'
                    }`}
                    style={{
                      opacity: isVisible || prefersReducedMotion ? 1 : 0,
                      transform:
                        isVisible || prefersReducedMotion
                          ? settledTransform
                          : win.enterTransform,
                      transitionDelay:
                        !hasSettled && !prefersReducedMotion ? `${win.delayMs}ms` : '0ms',
                      willChange: prefersReducedMotion ? undefined : 'transform, opacity',
                    }}
                  >
                    {/* Authentic Minimal Browser Window Top Chrome */}
                    <div className="px-2.5 sm:px-3 py-1.5 sm:py-2 bg-[#FAF9F8] border-b border-[#EAEAEA] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1" aria-hidden="true">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#1557F5]" />
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#EAEAEA]" />
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#EAEAEA]" />
                      </div>
                      <span className="font-mono-num text-[9px] sm:text-[10px] text-[#111111]/55 truncate">
                        {win.domain}
                      </span>
                      <span className="font-mono-num text-[9px] sm:text-[10px] font-bold text-[#1557F5] shrink-0">
                        {win.number}
                      </span>
                    </div>

                    {/* Realistic Website Interface Preview */}
                    {renderWindowPreview(index)}

                    {/* Subtle Footer Label Strip */}
                    <div className="px-2.5 sm:px-3 py-1.5 bg-[#FAF9F8] border-t border-[#EAEAEA] flex items-center justify-between gap-2">
                      <span className="font-display text-[10px] sm:text-xs font-bold text-[#111111] truncate">
                        {win.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#1557F5]/65 group-hover:bg-[#1557F5] transition-colors shrink-0"
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
