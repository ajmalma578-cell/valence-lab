import React, { useEffect, useRef } from 'react';

interface GlassCubeConfig {
  id: string;
  size: number;
  positionClass: string;
  animationClass: string;
  parallaxFactor: number;
  mouseFactor: number;
  mobileVisible: boolean;
}

const FLOATING_GLASS_CUBES: GlassCubeConfig[] = [
  {
    id: 'cube-top-right',
    size: 40,
    positionClass: 'top-[7%] right-[3.5%] sm:right-[4.5%]',
    animationClass: 'vl-hero-cube-spin-a',
    parallaxFactor: -22,
    mouseFactor: 14,
    mobileVisible: true,
  },
  {
    id: 'cube-bottom-left',
    size: 34,
    positionClass: 'bottom-[7%] left-[3.5%]',
    animationClass: 'vl-hero-cube-spin-b',
    parallaxFactor: 18,
    mouseFactor: -12,
    mobileVisible: false,
  },
  {
    id: 'cube-upper-mid',
    size: 26,
    positionClass: 'top-[13%] left-[51%]',
    animationClass: 'vl-hero-cube-spin-c',
    parallaxFactor: -14,
    mouseFactor: 10,
    mobileVisible: false,
  },
];

const GlassCube3D: React.FC<{ size: number; animationClass: string }> = ({
  size,
  animationClass,
}) => {
  const half = size / 2;

  const faceStyle: React.CSSProperties = {
    position: 'absolute',
    width: `${size}px`,
    height: `${size}px`,
    background:
      'linear-gradient(135deg, rgba(255, 255, 255, 0.56) 0%, rgba(250, 249, 248, 0.24) 60%, rgba(21, 87, 245, 0.06) 100%)',
    border: '1px solid rgba(21, 87, 245, 0.34)',
    boxShadow: 'inset 0 0 8px rgba(255, 255, 255, 0.5)',
    backfaceVisibility: 'visible',
  };

  return (
    <div
      className="relative flex flex-col items-center"
      style={{ perspective: '760px' }}
    >
      <div
        className={animationClass}
        style={{
          width: `${size}px`,
          height: `${size}px`,
          position: 'relative',
          transformStyle: 'preserve-3d',
        }}
      >
        <div style={{ ...faceStyle, transform: `translateZ(${half}px)` }} />
        <div
          style={{
            ...faceStyle,
            transform: `rotateY(180deg) translateZ(${half}px)`,
          }}
        />
        <div
          style={{
            ...faceStyle,
            transform: `rotateY(90deg) translateZ(${half}px)`,
          }}
        />
        <div
          style={{
            ...faceStyle,
            transform: `rotateY(-90deg) translateZ(${half}px)`,
          }}
        />
        <div
          style={{
            ...faceStyle,
            transform: `rotateX(90deg) translateZ(${half}px)`,
          }}
        />
        <div
          style={{
            ...faceStyle,
            transform: `rotateX(-90deg) translateZ(${half}px)`,
          }}
        />
      </div>

      {/* Realistic soft ambient shadow cast beneath cube */}
      <div
        aria-hidden="true"
        className="mt-4 rounded-full pointer-events-none"
        style={{
          width: `${Math.round(size * 0.92)}px`,
          height: `${Math.max(6, Math.round(size * 0.2))}px`,
          background:
            'radial-gradient(ellipse at center, rgba(17, 17, 17, 0.12) 0%, rgba(21, 87, 245, 0.08) 48%, transparent 76%)',
          filter: 'blur(4px)',
        }}
      />
    </div>
  );
};

/**
 * Premium Hero Background combining animated SVG contour waves, floating translucent
 * 3D glass cubes, and restrained electric-blue light reflections with gentle scroll
 * parallax and desktop mouse interaction. Strictly pointer-events-none and z-0.
 */
export const HeroContourBackground: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const waveBackRef = useRef<HTMLDivElement | null>(null);
  const waveFrontRef = useRef<HTMLDivElement | null>(null);
  const reflectionLayerRef = useRef<HTMLDivElement | null>(null);
  const cubeLayerRefs = useRef<(HTMLDivElement | null)[]>([]);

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

    const isDesktopInteractive = () =>
      !reducedMotionQuery.matches &&
      finePointerQuery.matches &&
      window.innerWidth >= 1024;

    const applyTransforms = () => {
      rafId = 0;
      if (reducedMotionQuery.matches) {
        isRunning = false;
        return;
      }

      // Smooth damped interpolation for silky, zero-jitter response
      currentMx += (targetMx - currentMx) * 0.065;
      currentMy += (targetMy - currentMy) * 0.065;
      currentScrollRatio += (targetScrollRatio - currentScrollRatio) * 0.1;

      const mx = isDesktopInteractive() ? currentMx : 0;
      const my = isDesktopInteractive() ? currentMy : 0;
      const scrollY = window.innerWidth >= 768 ? currentScrollRatio : 0;

      if (waveBackRef.current) {
        waveBackRef.current.style.transform = `translate3d(${(mx * -12).toFixed(2)}px, ${(
          my * -8 +
          scrollY * 22
        ).toFixed(2)}px, 0)`;
      }

      if (waveFrontRef.current) {
        waveFrontRef.current.style.transform = `translate3d(${(mx * 18).toFixed(2)}px, ${(
          my * 12 +
          scrollY * 36
        ).toFixed(2)}px, 0)`;
      }

      if (reflectionLayerRef.current) {
        reflectionLayerRef.current.style.transform = `translate3d(${(mx * 10).toFixed(2)}px, ${(
          my * 8 +
          scrollY * 16
        ).toFixed(2)}px, 0)`;
      }

      FLOATING_GLASS_CUBES.forEach((cube, index) => {
        const el = cubeLayerRefs.current[index];
        if (!el) return;
        const tx = mx * cube.mouseFactor;
        const ty = my * (cube.mouseFactor * 0.7) + scrollY * cube.parallaxFactor;
        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      });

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
      if (reducedMotionQuery.matches || isRunning) return;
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
      if (reducedMotionQuery.matches) return;
      const rect = root.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = Math.max(-0.2, Math.min(1.2, -rect.top / Math.max(1, vh)));
      targetScrollRatio = progress;
      scheduleFrame();
    };

    const parentSection = root.parentElement;
    parentSection?.addEventListener('mousemove', handleMouseMove, { passive: true });
    parentSection?.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    handleScroll();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      parentSection?.removeEventListener('mousemove', handleMouseMove);
      parentSection?.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-testid="hero-contour-background"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Restrained Soft Electric-Blue Light Reflections */}
      <div
        ref={reflectionLayerRef}
        className="absolute inset-0 will-change-transform"
      >
        {/* Top-left quiet blue atmospheric reflection */}
        <div
          className="absolute -top-28 -left-24 w-[460px] h-[460px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(21, 87, 245, 0.065) 0%, rgba(21, 87, 245, 0.02) 44%, transparent 72%)',
          }}
        />
        {/* Upper-right soft glass studio reflection */}
        <div
          className="absolute -top-20 right-[4%] w-[520px] h-[520px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(21, 87, 245, 0.07) 0%, rgba(234, 234, 234, 0.28) 42%, transparent 74%)',
          }}
        />
        {/* Subtle bottom-center cool reflection */}
        <div
          className="hidden sm:block absolute -bottom-36 left-[34%] w-[480px] h-[340px] rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(21, 87, 245, 0.045) 0%, rgba(21, 87, 245, 0.012) 48%, transparent 74%)',
          }}
        />
      </div>

      {/* 2. Animated SVG Contour Waves (Back Layer) */}
      <div
        ref={waveBackRef}
        className="absolute -inset-x-10 -inset-y-6 will-change-transform"
      >
        <svg
          viewBox="0 0 1440 760"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full vl-hero-wave-drift-slow"
          fill="none"
        >
          <path
            d="M-80 150 C 210 70, 480 230, 770 140 C 1030 60, 1260 190, 1540 120"
            stroke="#1557F5"
            strokeOpacity="0.09"
            strokeWidth="1.15"
          />
          <path
            d="M-80 198 C 240 112, 510 278, 800 186 C 1065 102, 1295 232, 1540 166"
            stroke="#1557F5"
            strokeOpacity="0.065"
            strokeWidth="1"
          />
          <path
            d="M-80 560 C 220 470, 520 640, 820 535 C 1080 445, 1300 580, 1540 500"
            stroke="#1557F5"
            strokeOpacity="0.095"
            strokeWidth="1.15"
          />
          <path
            d="M-80 612 C 250 520, 540 688, 850 584 C 1110 494, 1320 622, 1540 548"
            stroke="#1557F5"
            strokeOpacity="0.06"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* 2B. Animated SVG Contour Waves (Front Layer — hidden simplified strokes on small mobile) */}
      <div
        ref={waveFrontRef}
        className="hidden sm:block absolute -inset-x-12 -inset-y-6 will-change-transform"
      >
        <svg
          viewBox="0 0 1440 760"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full vl-hero-wave-drift-mid"
          fill="none"
        >
          <path
            d="M-100 320 C 180 230, 460 390, 740 296 C 1020 202, 1260 340, 1560 258"
            stroke="#1557F5"
            strokeOpacity="0.08"
            strokeWidth="1.1"
          />
          <path
            d="M-100 368 C 210 280, 490 436, 780 344 C 1055 256, 1290 388, 1560 310"
            stroke="#1557F5"
            strokeOpacity="0.055"
            strokeWidth="1"
          />
          <path
            d="M-100 416 C 240 332, 520 484, 816 392 C 1090 308, 1315 432, 1560 360"
            stroke="#EAEAEA"
            strokeOpacity="0.95"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* 3. Floating Translucent 3D Glass Cubes in Empty Background Regions */}
      {FLOATING_GLASS_CUBES.map((cube, index) => (
        <div
          key={cube.id}
          ref={(el) => {
            cubeLayerRefs.current[index] = el;
          }}
          data-testid={`hero-glass-${cube.id}`}
          className={`absolute will-change-transform ${cube.positionClass} ${
            cube.mobileVisible ? 'block opacity-80 sm:opacity-100 scale-75 sm:scale-100' : 'hidden lg:block'
          }`}
        >
          <GlassCube3D
            size={cube.size}
            animationClass={cube.animationClass}
          />
        </div>
      ))}
    </div>
  );
};
