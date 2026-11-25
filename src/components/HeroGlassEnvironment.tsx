import React, { useEffect, useRef, useState } from 'react';

interface FloatingGlassPanel {
  id: string;
  sizeClass: string;
  positionClass: string;
  animationClass: string;
  parallaxFactor: number;
  mouseFactor: number;
  tabletVisible: boolean;
  reflectionOrigin: string;
}

const HERO_GLASS_PANELS: FloatingGlassPanel[] = [
  {
    id: 'glass-back-left',
    sizeClass: 'w-[37%] h-[52%] rounded-2xl',
    positionClass: 'top-[8%] left-[5%] z-[1]',
    animationClass: 'vl-glass-float-a',
    parallaxFactor: -8,
    mouseFactor: 8,
    tabletVisible: true,
    reflectionOrigin: '25% 22%',
  },
  {
    id: 'glass-mid-right',
    sizeClass: 'w-[35%] h-[46%] rounded-2xl',
    positionClass: 'top-[9%] right-[5%] z-[2]',
    animationClass: 'vl-glass-float-b',
    parallaxFactor: 7,
    mouseFactor: -13,
    tabletVisible: true,
    reflectionOrigin: '72% 28%',
  },
  {
    id: 'glass-front-accent',
    sizeClass: 'w-[28%] h-[27%] rounded-xl',
    positionClass: 'bottom-[19%] right-[7%] z-[3]',
    animationClass: 'vl-glass-float-c',
    parallaxFactor: 5,
    mouseFactor: 18,
    tabletVisible: false,
    reflectionOrigin: '60% 35%',
  },
];

/**
 * Premium 3D Floating Glass Studio Environment scoped strictly inside the Hero Cat Showcase Box.
 * - Desktop (1024px+): 3 translucent glass panels with blue reflections, rotating circular white
 *   platform with thin electric-blue edge, gentle pulse glow, and subtle mouse parallax.
 * - Tablet (768px-1023px): Reduced to 2 panels, slower CSS motion, no mouse parallax.
 * - Mobile (<768px): Static illuminated platform, 1 soft circular blue glow behind cat, and
 *   3 lightweight CSS-animated translucent geometric shapes.
 * - Uses IntersectionObserver to pause CSS animations when outside the viewport.
 */
export const HeroGlassEnvironment: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const platformParallaxRef = useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === 'undefined') return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    let targetMx = 0;
    let targetMy = 0;
    let currentMx = 0;
    let currentMy = 0;
    let targetScrollRatio = 0;
    let currentScrollRatio = 0;
    let rafId = 0;
    let isRunning = false;
    let currentlyVisible = true;

    const isDesktopInteractive = () =>
      currentlyVisible &&
      !reducedMotionQuery.matches &&
      finePointerQuery.matches &&
      window.innerWidth >= 1024;

    const applyTransforms = () => {
      rafId = 0;
      if (reducedMotionQuery.matches || !currentlyVisible) {
        isRunning = false;
        return;
      }

      currentMx += (targetMx - currentMx) * 0.08;
      currentMy += (targetMy - currentMy) * 0.08;
      currentScrollRatio += (targetScrollRatio - currentScrollRatio) * 0.1;

      const mx = isDesktopInteractive() ? currentMx : 0;
      const my = isDesktopInteractive() ? currentMy : 0;
      const scrollY = window.innerWidth >= 768 ? currentScrollRatio : 0;

      HERO_GLASS_PANELS.forEach((panel, index) => {
        const el = layerRefs.current[index];
        if (!el) return;
        const tx = mx * panel.mouseFactor;
        const ty = my * (panel.mouseFactor * 0.65) + scrollY * panel.parallaxFactor;
        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      });

      if (platformParallaxRef.current) {
        const ptx = mx * 5;
        const pty = my * 3;
        platformParallaxRef.current.style.transform = `translate3d(${ptx.toFixed(2)}px, ${pty.toFixed(2)}px, 0)`;
      }

      const stillSettling =
        Math.abs(targetMx - currentMx) > 0.002 ||
        Math.abs(targetMy - currentMy) > 0.002 ||
        Math.abs(targetScrollRatio - currentScrollRatio) > 0.002;

      if (stillSettling) {
        rafId = window.requestAnimationFrame(applyTransforms);
      } else {
        isRunning = false;
      }
    };

    const scheduleFrame = () => {
      if (reducedMotionQuery.matches || !currentlyVisible || isRunning) return;
      isRunning = true;
      rafId = window.requestAnimationFrame(applyTransforms);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDesktopInteractive()) return;
      const rect = root.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      targetMx = Math.max(-0.5, Math.min(0.5, relX)) * 2;
      targetMy = Math.max(-0.5, Math.min(0.5, relY)) * 2;
      scheduleFrame();
    };

    const handleMouseLeave = () => {
      targetMx = 0;
      targetMy = 0;
      scheduleFrame();
    };

    const handleScroll = () => {
      if (reducedMotionQuery.matches || !currentlyVisible) return;
      const rect = root.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = Math.max(-0.2, Math.min(1.0, (vh * 0.5 - rect.top) / Math.max(1, vh)));
      targetScrollRatio = progress;
      scheduleFrame();
    };

    // Pause animations automatically when the hero showcase leaves the viewport
    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              currentlyVisible = entry.isIntersecting;
              setIsInView(entry.isIntersecting);
              if (entry.isIntersecting) {
                scheduleFrame();
              }
            },
            { threshold: 0.05 }
          )
        : null;

    intersectionObserver?.observe(root);

    // Track pointer movement across the mascot showcase box & hero section
    const heroSection = root.closest('section') ?? root.parentElement;
    heroSection?.addEventListener('mousemove', handleMouseMove, { passive: true });
    heroSection?.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    handleScroll();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      intersectionObserver?.disconnect();
      heroSection?.removeEventListener('mousemove', handleMouseMove);
      heroSection?.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-testid="hero-glass-environment"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden select-none bg-[#FAF9F8] ${
        isInView ? '' : 'vl-env-paused'
      }`}
    >
      {/* Subtle bright studio backdrop gradient matching #FAF9F8 / #FFFFFF */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, #FFFFFF 0%, #FAF9F8 64%, rgba(234, 234, 234, 0.55) 100%)',
        }}
      />

      {/* Ambient electric-blue studio aura behind the cat (always subtle, clean) */}
      <div
        className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 w-[78%] h-[78%] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(21, 87, 245, 0.11) 0%, rgba(21, 87, 245, 0.035) 48%, transparent 74%)',
        }}
      />

      {/* === DESKTOP & TABLET (md+): 3D Floating Translucent White Glass Panels === */}
      {HERO_GLASS_PANELS.map((panel, index) => (
        <div
          key={panel.id}
          ref={(el) => {
            layerRefs.current[index] = el;
          }}
          data-testid={`hero-glass-panel-${panel.id}`}
          className={`absolute will-change-transform ${panel.sizeClass} ${panel.positionClass} ${
            panel.tabletVisible ? 'hidden md:block' : 'hidden lg:block'
          }`}
          style={{ perspective: '900px' }}
        >
          <div
            className={`relative w-full h-full rounded-[inherit] will-change-transform ${panel.animationClass}`}
            style={{
              background:
                'linear-gradient(145deg, rgba(255, 255, 255, 0.78) 0%, rgba(250, 249, 248, 0.42) 55%, rgba(21, 87, 245, 0.09) 100%)',
              border: '1px solid rgba(234, 234, 234, 0.95)',
              boxShadow:
                '0 18px 38px -12px rgba(21, 87, 245, 0.14), 0 8px 20px -10px rgba(17, 17, 17, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
            }}
          >
            {/* Subtle blue light reflection sheen across glass surface */}
            <div
              className="absolute inset-0 rounded-[inherit]"
              style={{
                background: `radial-gradient(circle at ${panel.reflectionOrigin}, rgba(21, 87, 245, 0.16) 0%, rgba(255, 255, 255, 0.35) 38%, transparent 72%)`,
              }}
            />
            {/* Thin crisp specular edge highlight */}
            <div
              className="absolute inset-x-3 top-0 h-[1.5px] rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(21, 87, 245, 0.42) 50%, transparent 100%)',
              }}
            />
          </div>
        </div>
      ))}

      {/* === MOBILE (<768px): Lightweight CSS Translucent Shapes (No Complex 3D Panels) === */}
      <div className="md:hidden absolute inset-0 z-[1]">
        {/* Small translucent floating shape 1 (top-left) */}
        <div
          data-testid="hero-mobile-shape-1"
          className="absolute top-[10%] left-[7%] w-12 h-14 rounded-xl vl-mobile-shape-float-a"
          style={{
            background:
              'linear-gradient(135deg, rgba(255, 255, 255, 0.85) 0%, rgba(21, 87, 245, 0.08) 100%)',
            border: '1px solid rgba(21, 87, 245, 0.25)',
            boxShadow: '0 8px 18px -6px rgba(21, 87, 245, 0.12)',
          }}
        />
        {/* Small translucent floating shape 2 (top-right) */}
        <div
          data-testid="hero-mobile-shape-2"
          className="absolute top-[14%] right-[7%] w-10 h-10 rounded-full vl-mobile-shape-float-b"
          style={{
            background:
              'linear-gradient(145deg, rgba(255, 255, 255, 0.85) 0%, rgba(21, 87, 245, 0.11) 100%)',
            border: '1px solid rgba(21, 87, 245, 0.28)',
            boxShadow: '0 8px 18px -6px rgba(21, 87, 245, 0.12)',
          }}
        />
        {/* Small translucent floating shape 3 (mid-right lower) */}
        <div
          data-testid="hero-mobile-shape-3"
          className="absolute bottom-[28%] right-[6%] w-11 h-11 rounded-lg vl-mobile-shape-float-c"
          style={{
            background:
              'linear-gradient(135deg, rgba(255, 255, 255, 0.82) 0%, rgba(21, 87, 245, 0.09) 100%)',
            border: '1px solid rgba(234, 234, 234, 0.95)',
            boxShadow: '0 8px 16px -6px rgba(21, 87, 245, 0.10)',
          }}
        />
      </div>

      {/* === CIRCULAR WHITE PLATFORM BENEATH THE CAT === */}
      {/* Gentle electric-blue light pulse beneath the platform */}
      <div
        className="absolute left-1/2 bottom-[3%] -translate-x-1/2 w-[78%] h-[16%] rounded-full vl-pulse-glow z-[3]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(21, 87, 245, 0.28) 0%, rgba(21, 87, 245, 0.10) 48%, transparent 74%)',
        }}
      />

      {/* Desktop & Tablet (md+): Slowly Rotating Circular White Platform with Thin Electric-Blue Edge */}
      <div
        ref={platformParallaxRef}
        data-testid="hero-platform-desktop"
        className="hidden md:flex absolute left-1/2 bottom-[-19%] -translate-x-1/2 w-[76%] aspect-square items-center justify-center z-[4] will-change-transform"
        style={{ perspective: '900px' }}
      >
        <div
          className="w-full h-full flex items-center justify-center"
          style={{
            transform: 'rotateX(74deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="relative w-full h-full rounded-full vl-platform-spin"
            style={{
              background:
                'radial-gradient(circle at center, #FFFFFF 0%, #FAF9F8 64%, #EAEAEA 94%, #FFFFFF 100%)',
              border: '2px solid rgba(21, 87, 245, 0.85)',
              boxShadow:
                '0 0 26px rgba(21, 87, 245, 0.34), inset 0 0 18px rgba(21, 87, 245, 0.12), 0 14px 28px rgba(17, 17, 17, 0.08)',
            }}
          >
            {/* Subtle rotating specular highlight arc so the slow rotation reads gracefully */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  'conic-gradient(from 0deg, rgba(21, 87, 245, 0.35) 0deg, transparent 55deg, transparent 180deg, rgba(21, 87, 245, 0.22) 215deg, transparent 270deg, transparent 360deg)',
                WebkitMaskImage:
                  'radial-gradient(circle, transparent 62%, #000 66%, #000 100%)',
                maskImage:
                  'radial-gradient(circle, transparent 62%, #000 66%, #000 100%)',
              }}
            />
            {/* Inner thin geometric circle detail */}
            <div className="absolute inset-[14%] rounded-full border border-[#1557F5]/25" />
          </div>
        </div>
      </div>

      {/* Mobile (<768px): Static Circular White Platform with Subtle Blue Illuminated Edge */}
      <div
        data-testid="hero-platform-mobile"
        className="md:hidden absolute left-1/2 bottom-[7%] -translate-x-1/2 w-[78%] h-[13%] rounded-[100%] z-[4]"
        style={{
          background:
            'radial-gradient(ellipse at center, #FFFFFF 0%, #FAF9F8 65%, #EAEAEA 100%)',
          border: '1.5px solid rgba(21, 87, 245, 0.78)',
          boxShadow:
            '0 0 18px rgba(21, 87, 245, 0.26), inset 0 0 10px rgba(21, 87, 245, 0.10)',
        }}
      />
    </div>
  );
};
