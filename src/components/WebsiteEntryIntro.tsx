import React, { useEffect, useState, useCallback, useRef } from 'react';
import gsap from 'gsap';
import { MASCOT_WALKING_INTRO_IMAGE } from '../data/valenceData';

type IntroPhase = 'walk' | 'curious' | 'press' | 'reveal' | 'exit' | 'done';

/**
 * Converts the exterior neutral white studio backdrop of the supplied walking cat image
 * into true alpha transparency via a border-connected flood-fill while preserving 100% of
 * the cat's interior white hoodie stripes, white "V" lanyard badge, white paws, and floor shadow.
 */
function createTransparentCatDataUrl(img: HTMLImageElement): string | null {
  try {
    const w = 768;
    const h = Math.round((img.naturalHeight || 1536) * (w / (img.naturalWidth || 2752)));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.drawImage(img, 0, 0, w, h);
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;
    const total = w * h;
    const visited = new Uint8Array(total);
    const queue = new Int32Array(total);
    let head = 0;
    let tail = 0;

    const floorY = Math.floor(h * 0.835);

    const isExteriorBg = (idx: number, y: number): boolean => {
      const p = idx * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
      const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
      const chroma = maxC - minC;

      // Pure neutral studio white backdrop
      if (minC >= 244 && chroma <= 5) {
        return true;
      }
      // Neutral grey studio floor shadow zone below the cat's paws
      if (y >= floorY && minC >= 175 && chroma <= 6) {
        return true;
      }
      return false;
    };

    const enqueue = (x: number, y: number) => {
      const idx = y * w + x;
      if (visited[idx]) return;
      if (isExteriorBg(idx, y)) {
        visited[idx] = 1;
        queue[tail++] = idx;
      }
    };

    for (let x = 0; x < w; x++) {
      enqueue(x, 0);
      enqueue(x, h - 1);
    }
    for (let y = 0; y < h; y++) {
      enqueue(0, y);
      enqueue(w - 1, y);
    }

    while (head < tail) {
      const curr = queue[head++];
      const cx = curr % w;
      const cy = (curr / w) | 0;

      if (cx > 0) enqueue(cx - 1, cy);
      if (cx < w - 1) enqueue(cx + 1, cy);
      if (cy > 0) enqueue(cx, cy - 1);
      if (cy < h - 1) enqueue(cx, cy + 1);
    }

    // Convert visited exterior backdrop pixels to transparent (or subtle alpha shadow on the floor)
    for (let idx = 0; idx < total; idx++) {
      const p = idx * 4;
      if (visited[idx]) {
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const lum = (r + g + b) / 3;
        const cy = (idx / w) | 0;
        if (cy >= floorY && lum < 245) {
          // Preserve soft natural contact shadow on the floor as translucent dark alpha
          data[p] = 17;
          data[p + 1] = 17;
          data[p + 2] = 17;
          data[p + 3] = Math.min(115, Math.max(0, Math.round((246 - lum) * 2.1)));
        } else {
          data[p + 3] = 0;
        }
      } else {
        // Soft 1px anti-aliased feather along the silhouette edge
        const cx = idx % w;
        const cy = (idx / w) | 0;
        if (cx > 0 && cx < w - 1 && cy > 0 && cy < h - 1) {
          const hasBgNeighbor =
            visited[idx - 1] || visited[idx + 1] || visited[idx - w] || visited[idx + w];
          if (hasBgNeighbor) {
            const r = data[p];
            const g = data[p + 1];
            const b = data[p + 2];
            const minC = Math.min(r, g, b);
            const maxC = Math.max(r, g, b);
            if (minC >= 236 && maxC - minC <= 9) {
              data[p + 3] = 95;
            }
          }
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);
    return canvas.toDataURL('image/png');
  } catch {
    return null;
  }
}

export const WebsiteEntryIntro: React.FC = () => {
  const [phase, setPhase] = useState<IntroPhase>(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'done';
    }
    return 'walk';
  });
  const [imageReady, setImageReady] = useState<boolean>(false);
  const [processedCatSrc, setProcessedCatSrc] = useState<string>(MASCOT_WALKING_INTRO_IMAGE);
  const hasProcessedImageRef = useRef<boolean>(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const catCarrierRef = useRef<HTMLDivElement | null>(null);
  const catBodyBounceRef = useRef<HTMLDivElement | null>(null);
  const tailLayerRef = useRef<HTMLDivElement | null>(null);
  const hindLegLayerRef = useRef<HTMLDivElement | null>(null);
  const headLayerRef = useRef<HTMLDivElement | null>(null);
  const frontPawLayerRef = useRef<HTMLDivElement | null>(null);
  const floorShadowRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const killTimeline = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
  }, []);

  const handleSkip = useCallback(() => {
    killTimeline();
    setPhase('done');
  }, [killTimeline]);

  const handleCatImageLoad = useCallback((e: React.SyntheticEvent<HTMLImageElement>) => {
    if (!hasProcessedImageRef.current) {
      hasProcessedImageRef.current = true;
      const transparentUrl = createTransparentCatDataUrl(e.currentTarget);
      if (transparentUrl) {
        setProcessedCatSrc(transparentUrl);
      }
    }
    setImageReady(true);
  }, []);

  // Fallback so the animation starts promptly even if cache onLoad fires early
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fallbackId = window.setTimeout(() => {
      setImageReady(true);
    }, 320);
    return () => window.clearTimeout(fallbackId);
  }, []);

  useEffect(() => {
    if (!imageReady || typeof window === 'undefined') return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) {
      setPhase('done');
      return;
    }

    const carrier = catCarrierRef.current;
    const body = catBodyBounceRef.current;
    const tail = tailLayerRef.current;
    const legs = hindLegLayerRef.current;
    const head = headLayerRef.current;
    const frontPaw = frontPawLayerRef.current;
    const shadow = floorShadowRef.current;

    if (!carrier || !body || !tail || !legs || !head || !frontPaw || !shadow) {
      return;
    }

    const isMobile = window.innerWidth < 768;
    const startX = isMobile ? -window.innerWidth * 0.34 : -Math.min(380, window.innerWidth * 0.36);

    killTimeline();

    const tl = gsap.timeline({
      defaults: { overwrite: 'auto' },
    });
    timelineRef.current = tl;

    // Initial state: Cat positioned on the left, ready to walk in
    gsap.set(carrier, { x: startX, y: 0, opacity: 0 });
    gsap.set(body, { y: 0, rotation: 0, scale: 1 });
    gsap.set(tail, { rotation: -4 });
    gsap.set(legs, { rotation: -5, x: -2 });
    gsap.set(head, { rotation: 0, x: 0, y: 0 });
    gsap.set(frontPaw, { rotation: -4, x: 0, y: 0 });
    gsap.set(shadow, { scaleX: 0.92, opacity: 0.75 });

    // =========================================================================
    // 01 — OPENING SCENE: CAT WALKS IN (0.0s -> 1.25s)
    // =========================================================================
    tl.to(
      carrier,
      {
        opacity: 1,
        duration: 0.22,
        ease: 'power1.out',
      },
      0
    );

    tl.to(
      carrier,
      {
        x: 0,
        duration: 1.25,
        ease: 'power2.out',
      },
      0
    );

    // 4 coordinated walking steps (bounce + stride pitch + legs + front paw + tail + floor shadow)
    const stepDuration = 0.155;
    for (let step = 0; step < 4; step++) {
      const tStart = step * (stepDuration * 2);
      const dir = step % 2 === 0 ? 1 : -1;
      // Gradually damp step amplitude on the 4th step as the cat slows down to stop
      const damp = step === 3 ? 0.55 : 1;

      // Upward mid-stride bounce
      tl.to(
        body,
        {
          y: -8.5 * damp,
          rotation: 1.5 * dir * damp,
          duration: stepDuration,
          ease: 'sine.out',
        },
        tStart
      ).to(
        body,
        {
          y: 0,
          rotation: 0,
          duration: stepDuration,
          ease: 'sine.in',
        },
        tStart + stepDuration
      );

      // Floor shadow compresses slightly when cat bounces up
      tl.to(
        shadow,
        {
          scaleX: 0.85,
          opacity: 0.62,
          duration: stepDuration,
          ease: 'sine.out',
        },
        tStart
      ).to(
        shadow,
        {
          scaleX: 1,
          opacity: 0.9,
          duration: stepDuration,
          ease: 'sine.in',
        },
        tStart + stepDuration
      );

      // Stepping legs & front paw swing in coordinated counter-phase
      tl.to(
        legs,
        {
          rotation: 5.5 * dir * damp,
          x: 2.5 * dir * damp,
          duration: stepDuration * 2,
          ease: 'sine.inOut',
        },
        tStart
      );

      tl.to(
        frontPaw,
        {
          rotation: -5 * dir * damp,
          y: -2.5 * damp,
          duration: stepDuration,
          ease: 'sine.out',
        },
        tStart
      ).to(
        frontPaw,
        {
          rotation: 0,
          y: 0,
          duration: stepDuration,
          ease: 'sine.in',
        },
        tStart + stepDuration
      );

      // Fluffy orange tail counter-sway
      tl.to(
        tail,
        {
          rotation: 6 * dir * damp,
          duration: stepDuration * 2,
          ease: 'sine.inOut',
        },
        tStart
      );
    }

    // =========================================================================
    // 02 — CAT INTERACTION: DISCOVER & PRESS THE ELECTRIC-BLUE SWITCH (1.15s -> 1.95s)
    // =========================================================================
    tl.call(() => setPhase('curious'), [], 1.15);

    // Cat stops, notices the switch, tilts head curiously towards it, and raises front paw
    tl.to(
      head,
      {
        rotation: 4.8,
        x: 3,
        y: 2,
        duration: 0.34,
        ease: 'back.out(1.6)',
      },
      1.22
    );

    tl.to(
      tail,
      {
        rotation: 5,
        duration: 0.34,
        ease: 'power2.out',
      },
      1.22
    );

    tl.to(
      frontPaw,
      {
        rotation: -11,
        x: 2,
        y: -6,
        duration: 0.32,
        ease: 'power2.out',
      },
      1.26
    );

    // Cat gently presses the electric-blue switch with its raised front paw
    tl.to(
      frontPaw,
      {
        rotation: 9.5,
        x: 4,
        y: 8,
        duration: 0.18,
        ease: 'power3.in',
      },
      1.6
    );

    tl.to(
      body,
      {
        rotation: 2.2,
        x: 5,
        y: 4,
        duration: 0.18,
        ease: 'power2.inOut',
      },
      1.6
    );

    // Switch physically depresses and activates electric-blue glow
    tl.call(() => setPhase('press'), [], 1.72);

    // Paw releases slightly after pressing the switch
    tl.to(
      frontPaw,
      {
        rotation: -1,
        x: 1,
        y: 0,
        duration: 0.28,
        ease: 'power2.out',
      },
      1.86
    );

    tl.to(
      [body, head],
      {
        rotation: 0,
        x: 0,
        y: 0,
        duration: 0.32,
        ease: 'power2.out',
      },
      1.88
    );

    // =========================================================================
    // 03 — CINEMATIC BRAND REVEAL (1.92s -> 3.05s)
    // =========================================================================
    tl.call(() => setPhase('reveal'), [], 1.92);

    // Cat steps back gently in depth so the VALENCE LAB logo reveal shines centrally
    tl.to(
      carrier,
      {
        y: -8,
        scale: 0.95,
        duration: 0.52,
        ease: 'power3.out',
      },
      1.94
    );

    // =========================================================================
    // 04 — TRANSITION INTO HOMEPAGE (3.05s -> 3.62s)
    // =========================================================================
    tl.call(() => setPhase('exit'), [], 3.05);

    // Cat glides slightly towards the right edge as the intro dissolves into the homepage
    tl.to(
      carrier,
      {
        x: isMobile ? 18 : 34,
        duration: 0.54,
        ease: 'power2.inOut',
      },
      3.05
    );

    tl.call(() => setPhase('done'), [], 3.62);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleSkip();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      killTimeline();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [imageReady, killTimeline, handleSkip]);

  if (phase === 'done') {
    return null;
  }

  const isSwitchVisible =
    phase === 'curious' || phase === 'press' || phase === 'reveal' || phase === 'exit';
  const isSwitchPressed =
    phase === 'press' || phase === 'reveal' || phase === 'exit';
  const isBrandRevealed = phase === 'reveal' || phase === 'exit';
  const isExiting = phase === 'exit';

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-label="VALENCE LAB Brand Introduction"
      data-testid="valence-entry-intro"
      data-phase={phase}
      className={`vl-entry-overlay ${isExiting ? 'is-exiting' : ''}`}
    >
      {/* 03 — Electric-Blue Light Wave Spreading Across #FAF9F8 Background */}
      <div
        className={`vl-entry-light-spread ${isSwitchPressed ? 'is-active' : ''} ${
          isBrandRevealed ? 'is-expanded' : ''
        }`}
        aria-hidden="true"
      />

      {/* 04 — Subtle Electric-Blue Light Sweep on Homepage Transition */}
      <div
        className={`vl-entry-light-sweep ${isExiting ? 'is-sweeping' : ''}`}
        aria-hidden="true"
      />

      {/* Visible Skip Intro Option (Reveals Homepage Immediately) */}
      <button
        type="button"
        onClick={handleSkip}
        data-testid="skip-entry-intro-btn"
        aria-label="Skip introduction animation"
        className="vl-entry-skip-btn"
      >
        <span>Skip Intro</span>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          className="w-3.5 h-3.5"
          aria-hidden="true"
        >
          <path
            d="M4 3.5L9.5 8L4 12.5M11.5 4V12"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Main Cinematic Stage */}
      <div className="vl-entry-stage">
        {/* Character Walking Stage & Interactive Electric-Blue Switch */}
        <div className="vl-entry-character-rig" aria-hidden="true">
          {/* Walking Cat Carrier (Translates from Left to Centre-Right) */}
          <div ref={catCarrierRef} className="vl-entry-cat-carrier">
            {/* Dynamic 3D Floor Shadow Beneath the Cat */}
            <div
              ref={floorShadowRef}
              className={`vl-entry-floor-shadow ${isSwitchPressed ? 'is-lit' : ''}`}
            />

            {/* Coordinated Walking Body & Articulated Limb Layers (Exact Supplied Cat Reference) */}
            <div ref={catBodyBounceRef} className="vl-entry-cat-actor-walk">
              {/* Base Full Character Image (Preserves exact fur, yellow glasses, blue V headphones, striped hoodie & backpack) */}
              <img
                src={processedCatSrc}
                alt="VALENCE LAB walking orange cat mascot"
                onLoad={handleCatImageLoad}
                className="vl-entry-cat-walk-img"
                draggable={false}
              />

              {/* Articulated Fluffy Tail Layer */}
              <div ref={tailLayerRef} className="vl-cat-part-layer vl-cat-part-tail">
                <img
                  src={processedCatSrc}
                  alt=""
                  className="vl-entry-cat-walk-img"
                  draggable={false}
                />
              </div>

              {/* Articulated Stepping Rear/Mid Legs Layer */}
              <div ref={hindLegLayerRef} className="vl-cat-part-layer vl-cat-part-legs">
                <img
                  src={processedCatSrc}
                  alt=""
                  className="vl-entry-cat-walk-img"
                  draggable={false}
                />
              </div>

              {/* Articulated Head Layer (Turns curiously toward the electric-blue switch) */}
              <div ref={headLayerRef} className="vl-cat-part-layer vl-cat-part-head">
                <img
                  src={processedCatSrc}
                  alt=""
                  className="vl-entry-cat-walk-img"
                  draggable={false}
                />
              </div>

              {/* Articulated Raised Front Paw Layer (Raises and gently presses the switch) */}
              <div ref={frontPawLayerRef} className="vl-cat-part-layer vl-cat-part-paw">
                <img
                  src={processedCatSrc}
                  alt=""
                  className="vl-entry-cat-walk-img"
                  draggable={false}
                />
              </div>
            </div>
          </div>

          {/* 02 — Small Electric-Blue Switch Positioned on the Right Side Under the Cat's Front Paw */}
          <div
            className={`vl-entry-switch-wrap ${isSwitchVisible ? 'is-visible' : ''} ${
              isSwitchPressed ? 'is-pressed' : ''
            }`}
          >
            <span className="vl-entry-switch-glow-aura" />
            <span className="vl-entry-switch-pulse-ring" />
            <span className="vl-entry-switch-pulse-ring-outer" />

            <div className="vl-entry-switch-housing">
              <div className="vl-entry-switch-cap">
                <span className="vl-entry-switch-led" />
              </div>
            </div>
          </div>
        </div>

        {/* 03 — Cinematic Brand Reveal: Official VALENCE LAB Logo + Gentle Blue Glow + Thin Drawing Blue Line */}
        <div
          className={`vl-entry-brand-lockup ${isBrandRevealed ? 'is-revealed' : ''}`}
        >
          <div className="vl-entry-brand-glow" aria-hidden="true" />

          <div className="vl-entry-logo-row">
            <img
              src="/assets/aistudio/image_b1fd9c43.png"
              alt="VALENCE LAB Logo"
              className="vl-entry-logo-mark"
              draggable={false}
            />
            <span className="vl-entry-logo-wordmark">VALENCE LAB</span>
          </div>

          <div className="vl-entry-underline-track" aria-hidden="true">
            <div
              className={`vl-entry-underline-fill ${
                isBrandRevealed ? 'is-drawn' : ''
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
