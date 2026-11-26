import React, { useEffect, useState, useCallback, useRef } from 'react';
import gsap from 'gsap';
import { MASCOT_WALKING_INTRO_IMAGE } from '../data/valenceData';

type IntroPhase = 'walk' | 'curious' | 'press' | 'reveal' | 'exit' | 'done';

interface DecomposedMascotSprites {
  bodySrc: string;
  tailSrc: string;
  frontPawSrc: string;
  aspectRatio: number;
}

// Module-level flag ensures intro plays once per initial page load and never replays on SPA navigation
let hasCompletedIntroInPageSession = false;

/**
 * Performs border-connected alpha matting with white-fringe color decontamination,
 * tight silhouette cropping, and zero-ghosting anatomical separation of:
 *   1) Fluffy striped tail (tucked cleanly behind the dark backpack)
 *   2) Main cohesive body (glasses, blue "V" headphones, striped hoodie, lanyard, backpack, stepping legs)
 *   3) Raised front paw (tucked cleanly inside the blue-and-white striped sleeve cuff)
 */
function decomposeWalkingMascot(img: HTMLImageElement): DecomposedMascotSprites | null {
  try {
    const natW = img.naturalWidth || 1672;
    const natH = img.naturalHeight || 941;

    // Tight crop around the walking cat silhouette (removes empty right 36% studio canvas)
    const cropX0 = Math.floor(natW * 0.055);
    const cropY0 = Math.floor(natH * 0.01);
    const cropW = Math.floor(natW * 0.585);
    const cropH = Math.floor(natH * 0.92);

    // High-resolution working canvas for crisp Retina presentation
    const w = 860;
    const h = Math.round((cropH / cropW) * w);

    const srcCanvas = document.createElement('canvas');
    srcCanvas.width = w;
    srcCanvas.height = h;
    const srcCtx = srcCanvas.getContext('2d', { willReadFrequently: true });
    if (!srcCtx) return null;

    srcCtx.drawImage(img, cropX0, cropY0, cropW, cropH, 0, 0, w, h);
    const srcImgData = srcCtx.getImageData(0, 0, w, h);
    const data = srcImgData.data;
    const total = w * h;

    // 1. Border-connected flood fill to isolate exterior white studio backdrop & floor reflection
    const isBg = new Uint8Array(total);
    const queue = new Int32Array(total);
    let qHead = 0;
    let qTail = 0;

    // Floor contact line in cropped coordinates (paws touch studio floor around origY = 0.892)
    const lowerFloorZoneY = Math.floor(h * 0.89);
    const floorShadowLineY = Math.floor(h * 0.922);
    const floorReflectionCutoffY = Math.floor(h * 0.958);

    const qualifiesAsExteriorBg = (idx: number, y: number): boolean => {
      const p = idx * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
      const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
      const chroma = maxC - minC;

      // Pure/near-pure neutral studio white backdrop
      if (minC >= 238 && chroma <= 8) {
        return true;
      }
      // Subtle grey studio reflection/shadow on the floor plane beneath the paws
      if (y >= lowerFloorZoneY && minC >= 152 && chroma <= 12) {
        return true;
      }
      // Neutral dark studio shadow crease directly on the floor plane between/beside paws
      if (y >= floorShadowLineY && chroma <= 16) {
        return true;
      }
      // Anything below the paw sole contact line is pure glossy studio floor reflection
      if (y >= floorReflectionCutoffY) {
        return true;
      }
      return false;
    };

    const enqueue = (x: number, y: number) => {
      const idx = y * w + x;
      if (isBg[idx]) return;
      if (qualifiesAsExteriorBg(idx, y)) {
        isBg[idx] = 1;
        queue[qTail++] = idx;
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

    while (qHead < qTail) {
      const curr = queue[qHead++];
      const cx = curr % w;
      const cy = (curr / w) | 0;
      if (cx > 0) enqueue(cx - 1, cy);
      if (cx < w - 1) enqueue(cx + 1, cy);
      if (cy > 0) enqueue(cx, cy - 1);
      if (cy < h - 1) enqueue(cx, cy + 1);
    }

    // 2. Compute smooth anti-aliased alpha + white-fringe decontamination along fur silhouette
    const alphaMap = new Uint8Array(total);
    for (let idx = 0; idx < total; idx++) {
      const cy = (idx / w) | 0;
      if (isBg[idx] || cy >= floorReflectionCutoffY) {
        alphaMap[idx] = 0;
      } else if (cy >= floorReflectionCutoffY - 6) {
        // Soft 6px sole feather right at the floor contact line for seamless grounding
        const t = (floorReflectionCutoffY - cy) / 6;
        alphaMap[idx] = Math.round(255 * t);
      } else {
        alphaMap[idx] = 255;
      }
    }

    // Also remove any stray isolated neutral floor-shadow specks in the floor strip (y >= floorShadowLineY)
    for (let y = floorShadowLineY; y < floorReflectionCutoffY; y++) {
      const rowOffset = y * w;
      for (let x = 0; x < w; x++) {
        const idx = rowOffset + x;
        if (alphaMap[idx] === 0) continue;
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        if (maxC - minC <= 18) {
          alphaMap[idx] = 0;
        }
      }
    }

    // 2-pixel soft matte pass along exterior boundary so orange fur edges have zero white halo
    for (let pass = 0; pass < 2; pass++) {
      const snapshot = alphaMap.slice();
      for (let y = 1; y < h - 1; y++) {
        const rowOffset = y * w;
        for (let x = 1; x < w - 1; x++) {
          const idx = rowOffset + x;
          if (snapshot[idx] === 0) continue;

          const bgNeighbors =
            (snapshot[idx - 1] === 0 ? 1 : 0) +
            (snapshot[idx + 1] === 0 ? 1 : 0) +
            (snapshot[idx - w] === 0 ? 1 : 0) +
            (snapshot[idx + w] === 0 ? 1 : 0);

          if (bgNeighbors === 0) continue;

          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const minC = Math.min(r, g, b);
          const maxC = Math.max(r, g, b);
          const chroma = maxC - minC;

          // Bright near-white semi-transparent fur fringe -> compute true alpha against #FFFFFF
          if (minC >= 210 && chroma <= 32) {
            const whiteness = (minC - 210) / 45; // 0..1
            const newAlpha = Math.max(
              0,
              Math.min(255, Math.round((1 - whiteness * (pass === 0 ? 0.92 : 0.65)) * 255))
            );
            alphaMap[idx] = Math.min(alphaMap[idx], newAlpha);

            // Color decontamination (un-premultiply white backdrop from edge pixel)
            if (newAlpha > 20 && newAlpha < 250) {
              const a = newAlpha / 255;
              data[p] = Math.max(0, Math.min(255, Math.round((r - 255 * (1 - a)) / a)));
              data[p + 1] = Math.max(0, Math.min(255, Math.round((g - 255 * (1 - a)) / a)));
              data[p + 2] = Math.max(0, Math.min(255, Math.round((b - 255 * (1 - a)) / a)));
            }
          }
        }
      }
    }

    // 3. Separate cleanly into 3 zero-ghosting canvases: Tail (behind), Body (center), Front Paw (tucked in sleeve)
    const bodyCanvas = document.createElement('canvas');
    bodyCanvas.width = w;
    bodyCanvas.height = h;
    const bodyCtx = bodyCanvas.getContext('2d');

    const tailCanvas = document.createElement('canvas');
    tailCanvas.width = w;
    tailCanvas.height = h;
    const tailCtx = tailCanvas.getContext('2d');

    const pawCanvas = document.createElement('canvas');
    pawCanvas.width = w;
    pawCanvas.height = h;
    const pawCtx = pawCanvas.getContext('2d');

    if (!bodyCtx || !tailCtx || !pawCtx) return null;

    const bodyData = bodyCtx.createImageData(w, h);
    const tailData = tailCtx.createImageData(w, h);
    const pawData = pawCtx.createImageData(w, h);

    // Helper: write pixel with scaled alpha into target ImageData
    const putPx = (target: Uint8ClampedArray, p: number, r: number, g: number, b: number, a: number) => {
      target[p] = r;
      target[p + 1] = g;
      target[p + 2] = b;
      target[p + 3] = a;
    };

    for (let y = 0; y < h; y++) {
      // Normalized coordinates in original full 16:9 image space for exact landmark boundaries
      const origY = 0.01 + (y / h) * 0.92;
      const rowOffset = y * w;

      for (let x = 0; x < w; x++) {
        const idx = rowOffset + x;
        const a = alphaMap[idx];
        if (a === 0) continue;

        const origX = 0.055 + (x / w) * 0.585;
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const lum = (r + g + b) / 3;
        const warmth = r - b;

        // --- A. TAIL CLASSIFICATION (Tucked behind dark backpack) ---
        // Left of backpack curve & above hind leg: bright orange/cream tail fur goes to tail layer;
        // dark charcoal backpack pixels always stay on body layer (in front of tail!).
        const tailMaxX = origY < 0.35 ? 0.275 : 0.275 - (origY - 0.35) * 0.33;
        const isDarkBackpack = lum < 112 && warmth < 24;
        const inTailRegion = origY <= 0.605 && origX <= tailMaxX && !isDarkBackpack;
        // Slight underlap right behind the backpack edge so tail rotation never opens a gap
        const inTailUnderlap =
          origY >= 0.35 && origY <= 0.605 && origX > tailMaxX && origX <= tailMaxX + 0.014 && !isDarkBackpack;

        if (inTailRegion) {
          putPx(tailData.data, p, r, g, b, a);
          continue;
        }
        if (inTailUnderlap) {
          putPx(tailData.data, p, r, g, b, Math.round(a * 0.85));
          putPx(bodyData.data, p, r, g, b, a);
          continue;
        }

        // --- B. RAISED FRONT PAW CLASSIFICATION (Tucked inside blue-and-white striped sleeve cuff) ---
        // Diagonal boundary aligned cleanly along the lower-right cuff lip from (0.556, 0.605) -> (0.492, 0.695)
        const cuffSignedDist = (origX - 0.526) * 0.81 + (origY - 0.654) * 0.586;
        const isCoolSleeve = b >= r - 8 || (lum > 208 && warmth < 16);
        const inPawBox = origX >= 0.485 && origX <= 0.635 && origY >= 0.60 && origY <= 0.84;

        if (inPawBox && cuffSignedDist > 0.008 && !isCoolSleeve) {
          putPx(pawData.data, p, r, g, b, a);
          continue;
        }
        // Soft 1.2% cuff seam overlap: paw wrist extends gently behind sleeve cuff (zero gap on lift/press)
        if (inPawBox && cuffSignedDist > -0.009 && cuffSignedDist <= 0.008) {
          if (!isCoolSleeve) {
            const blend = Math.max(0, Math.min(1, (cuffSignedDist + 0.009) / 0.017));
            putPx(pawData.data, p, r, g, b, Math.round(a * Math.min(1, blend + 0.45)));
            putPx(bodyData.data, p, r, g, b, Math.round(a * (1 - blend)));
            continue;
          } else {
            // Keep sleeve cuff crisp on top of paw wrist
            putPx(bodyData.data, p, r, g, b, a);
            continue;
          }
        }

        // --- C. MAIN BODY (Head, glasses, V headphones, striped hoodie, lanyard, backpack, stepping legs) ---
        putPx(bodyData.data, p, r, g, b, a);
      }
    }

    bodyCtx.putImageData(bodyData, 0, 0);
    tailCtx.putImageData(tailData, 0, 0);
    pawCtx.putImageData(pawData, 0, 0);

    return {
      bodySrc: bodyCanvas.toDataURL('image/png'),
      tailSrc: tailCanvas.toDataURL('image/png'),
      frontPawSrc: pawCanvas.toDataURL('image/png'),
      aspectRatio: w / h,
    };
  } catch {
    return null;
  }
}

interface WebsiteEntryIntroProps {
  onHeroRevealReady?: () => void;
}

export const WebsiteEntryIntro: React.FC<WebsiteEntryIntroProps> = ({
  onHeroRevealReady,
}) => {
  const [phase, setPhase] = useState<IntroPhase>(() => {
    if (typeof window === 'undefined') return 'done';
    if (hasCompletedIntroInPageSession) return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hasCompletedIntroInPageSession = true;
      return 'done';
    }
    return 'walk';
  });

  const [sprites, setSprites] = useState<DecomposedMascotSprites | null>(null);
  const [fallbackReady, setFallbackReady] = useState<boolean>(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const catCarrierRef = useRef<HTMLDivElement | null>(null);
  const catBodyRef = useRef<HTMLDivElement | null>(null);
  const tailLayerRef = useRef<HTMLDivElement | null>(null);
  const frontPawLayerRef = useRef<HTMLDivElement | null>(null);
  const floorShadowRef = useRef<HTMLDivElement | null>(null);
  const switchWrapRef = useRef<HTMLDivElement | null>(null);
  const brandLockupRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const hasNotifiedHeroRef = useRef<boolean>(false);

  const notifyHeroRevealReady = useCallback(() => {
    if (hasNotifiedHeroRef.current) return;
    hasNotifiedHeroRef.current = true;
    onHeroRevealReady?.();
  }, [onHeroRevealReady]);

  const killTimeline = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
  }, []);

  const finishIntro = useCallback(() => {
    killTimeline();
    hasCompletedIntroInPageSession = true;
    notifyHeroRevealReady();
    setPhase('done');
  }, [killTimeline, notifyHeroRevealReady]);

  // If intro starts already completed (e.g. reduced-motion or repeat session), release hero immediately
  useEffect(() => {
    if (phase === 'done') {
      notifyHeroRevealReady();
    }
  }, [phase, notifyHeroRevealReady]);

  // Lock page scroll while entry animation is playing
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (phase === 'done') {
      document.body.style.overflow = '';
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [phase]);

  // Preload & decompose the supplied walking orange cat image cleanly offscreen before Frame 1
  useEffect(() => {
    if (phase === 'done' || typeof window === 'undefined') return;

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';

    img.onload = () => {
      if (cancelled) return;
      const decomposed = decomposeWalkingMascot(img);
      if (decomposed) {
        setSprites(decomposed);
      } else {
        setFallbackReady(true);
      }
    };

    img.onerror = () => {
      if (!cancelled) {
        setFallbackReady(true);
      }
    };

    img.src = MASCOT_WALKING_INTRO_IMAGE;

    // Safety fallback so slow networks never stall the opening animation
    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) {
        setFallbackReady(true);
      }
    }, 650);

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
    };
  }, [phase]);

  const isSceneReady = Boolean(sprites || fallbackReady);

  // Master GSAP Cinematic Choreography (3.55s total)
  useEffect(() => {
    if (!isSceneReady || phase === 'done' || typeof window === 'undefined') return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) {
      finishIntro();
      return;
    }

    const carrier = catCarrierRef.current;
    const body = catBodyRef.current;
    const tail = tailLayerRef.current;
    const frontPaw = frontPawLayerRef.current;
    const shadow = floorShadowRef.current;

    if (!carrier || !body || !shadow) return;

    const isMobile = window.innerWidth < 768;
    const startX = isMobile
      ? -Math.min(230, window.innerWidth * 0.42)
      : -Math.min(360, window.innerWidth * 0.3);

    killTimeline();

    const tl = gsap.timeline({
      defaults: { overwrite: 'auto' },
    });
    timelineRef.current = tl;

    // Initial resting state off to the left
    gsap.set(carrier, { x: startX, y: 0, scale: 1, opacity: 0 });
    gsap.set(body, { y: 0, x: 0, rotation: 0, rotateY: 0, scaleX: 1, scaleY: 1 });
    if (tail) gsap.set(tail, { rotation: -6 });
    if (frontPaw) gsap.set(frontPaw, { rotation: -5, x: 0, y: 0 });
    gsap.set(shadow, { scaleX: 0.9, scaleY: 1, opacity: 0 });

    // =========================================================================
    // 01 — OPENING SCENE: CAT WALKS IN SMOOTHLY FROM LEFT (0.00s -> 1.24s)
    // =========================================================================
    tl.to(
      carrier,
      {
        opacity: 1,
        duration: 0.24,
        ease: 'power1.out',
      },
      0
    );

    tl.to(
      shadow,
      {
        opacity: 0.88,
        duration: 0.26,
        ease: 'power1.out',
      },
      0
    );

    // Smooth walking translation with subtle natural deceleration into a stop
    tl.to(
      carrier,
      {
        x: 0,
        duration: 1.22,
        ease: 'power2.out',
      },
      0
    );

    // 4 rhythmic, weighted 12-Principles walking strides (arc + squash/stretch + tail wag + paw swing)
    const halfStep = 0.148;
    for (let step = 0; step < 4; step++) {
      const t0 = step * (halfStep * 2);
      const dir = step % 2 === 0 ? 1 : -1;
      const damp = step === 3 ? 0.46 : step === 2 ? 0.84 : 1;

      // Apex of stride: upward lift + slight vertical stretch + forward push pitch
      tl.to(
        body,
        {
          y: -10.5 * damp,
          rotation: (dir > 0 ? 2.1 : -1.3) * damp,
          scaleY: 1 + 0.022 * damp,
          scaleX: 1 - 0.015 * damp,
          duration: halfStep,
          ease: 'sine.out',
        },
        t0
      )
        // Footfall contact: cushioned landing squash
        .to(
          body,
          {
            y: 1.2 * damp,
            rotation: 0,
            scaleY: 1 - 0.028 * damp,
            scaleX: 1 + 0.024 * damp,
            duration: halfStep * 0.78,
            ease: 'sine.in',
          },
          t0 + halfStep
        )
        // Rebound back to neutral
        .to(
          body,
          {
            y: 0,
            scaleY: 1,
            scaleX: 1,
            duration: halfStep * 0.22,
            ease: 'power1.out',
          },
          t0 + halfStep * 1.78
        );

      // Synchronized 3D floor shadow compresses & softens during upward step arc
      tl.to(
        shadow,
        {
          scaleX: 1 - 0.16 * damp,
          opacity: 0.54,
          duration: halfStep,
          ease: 'sine.out',
        },
        t0
      ).to(
        shadow,
        {
          scaleX: 1 + 0.03 * damp,
          opacity: 0.92,
          duration: halfStep,
          ease: 'sine.in',
        },
        t0 + halfStep
      );

      // Zero-ghosting fluffy tail wags naturally in counter-phase behind the backpack
      if (tail) {
        tl.to(
          tail,
          {
            rotation: 9.5 * dir * damp,
            duration: halfStep * 2,
            ease: 'sine.inOut',
          },
          t0
        );
      }

      // Zero-ghosting raised front paw swings smoothly inside the striped hoodie sleeve
      if (frontPaw) {
        tl.to(
          frontPaw,
          {
            rotation: -7.5 * dir * damp,
            y: -3.2 * damp,
            duration: halfStep,
            ease: 'sine.out',
          },
          t0
        ).to(
          frontPaw,
          {
            rotation: 2.5 * dir * damp,
            y: 0,
            duration: halfStep,
            ease: 'sine.in',
          },
          t0 + halfStep
        );
      }
    }

    // =========================================================================
    // 02 — CAT INTERACTION: DISCOVER & PRESS THE ELECTRIC-BLUE SWITCH (1.16s -> 1.98s)
    // =========================================================================
    tl.call(() => setPhase('curious'), [], 1.16);

    // Cat notices the switch rising on the right, tilts curiously toward it with gentle 3D turn
    tl.to(
      body,
      {
        rotation: 2.8,
        rotateY: -5.5,
        x: 3,
        y: 1.5,
        scaleX: 1,
        scaleY: 1,
        duration: 0.34,
        ease: 'back.out(1.4)',
      },
      1.22
    );

    if (tail) {
      tl.to(
        tail,
        {
          rotation: 12,
          duration: 0.34,
          ease: 'back.out(1.7)',
        },
        1.22
      );
    }

    // Anticipation: cat lifts its front paw high right above the electric-blue switch
    if (frontPaw) {
      tl.to(
        frontPaw,
        {
          rotation: -18,
          x: -1,
          y: -9,
          duration: 0.32,
          ease: 'power2.out',
        },
        1.26
      );
    }

    // Press action: paw arcs decisively downward onto the tactile electric-blue switch dome
    if (frontPaw) {
      tl.to(
        frontPaw,
        {
          rotation: 13.5,
          x: 4,
          y: 10.5,
          duration: 0.16,
          ease: 'power3.in',
        },
        1.6
      );
    }

    tl.to(
      body,
      {
        rotation: 4.2,
        rotateY: -3,
        x: 6,
        y: 4.5,
        scaleY: 0.975,
        scaleX: 1.018,
        duration: 0.16,
        ease: 'power2.in',
      },
      1.6
    );

    // Physical switch click + electric-blue floor ripple + radial studio glow
    tl.call(() => setPhase('press'), [], 1.73);

    // Follow-through: paw releases cleanly and cat settles into a poised relaxed stance
    if (frontPaw) {
      tl.to(
        frontPaw,
        {
          rotation: -2,
          x: 0,
          y: 0,
          duration: 0.34,
          ease: 'power2.out',
        },
        1.84
      );
    }

    tl.to(
      body,
      {
        rotation: 0,
        rotateY: 0,
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1,
        duration: 0.38,
        ease: 'power2.out',
      },
      1.86
    );

    if (tail) {
      tl.to(
        tail,
        {
          rotation: -3,
          duration: 0.44,
          ease: 'sine.inOut',
        },
        1.84
      ).to(
        tail,
        {
          rotation: 5,
          duration: 0.52,
          ease: 'sine.inOut',
        },
        2.3
      );
    }

    // =========================================================================
    // 03 — CINEMATIC BRAND REVEAL (1.94s -> 2.98s)
    // =========================================================================
    tl.call(() => setPhase('reveal'), [], 1.94);

    // Cat settles slightly upward & gently scales back to frame the VALENCE LAB lockup
    tl.to(
      carrier,
      {
        y: -12,
        scale: 0.93,
        duration: 0.58,
        ease: 'power3.out',
      },
      1.96
    );

    // =========================================================================
    // 04 — SMOOTH TRANSITION INTO HOMEPAGE (2.98s -> 3.55s)
    // =========================================================================
    tl.call(
      () => {
        setPhase('exit');
        notifyHeroRevealReady();
      },
      [],
      2.98
    );

    // Cat glides gracefully toward the right edge as the studio dissolves cleanly into the hero
    tl.to(
      carrier,
      {
        x: isMobile ? 26 : 48,
        duration: 0.56,
        ease: 'power2.inOut',
      },
      2.98
    );

    tl.call(() => finishIntro(), [], 3.56);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishIntro();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      killTimeline();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSceneReady, phase === 'done', killTimeline, finishIntro, notifyHeroRevealReady]);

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
      aria-modal="true"
      aria-label="VALENCE LAB Brand Introduction"
      data-testid="valence-entry-intro"
      data-phase={phase}
      className={`vl-entry-overlay ${isExiting ? 'is-exiting' : ''}`}
    >
      {/* Subtle 3D Studio Cyclorama Floor Horizon */}
      <div className="vl-entry-studio-floor" aria-hidden="true" />

      {/* 03 — Subtle Electric-Blue Light Wave Spreading Across #FAF9F8 Background */}
      <div
        className={`vl-entry-light-spread ${isSwitchPressed ? 'is-active' : ''} ${
          isBrandRevealed ? 'is-expanded' : ''
        }`}
        aria-hidden="true"
      />

      {/* 04 — Luminous Electric-Blue Diagonal Light Sweep on Homepage Transition */}
      <div
        className={`vl-entry-light-sweep ${isExiting ? 'is-sweeping' : ''}`}
        aria-hidden="true"
      />

      {/* Visible Skip Intro Option (Reveals Homepage Immediately) */}
      <button
        type="button"
        onClick={finishIntro}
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
        {/* Character Walking Stage & 3D Architectural Electric-Blue Switch */}
        <div className="vl-entry-character-rig" aria-hidden="true">
          {/* Walking Cat Carrier (Translates from Left to Center-Right) */}
          <div ref={catCarrierRef} className="vl-entry-cat-carrier">
            {/* Synchronized 3D Studio Floor Contact Shadow Beneath the Cat */}
            <div
              ref={floorShadowRef}
              className={`vl-entry-floor-shadow ${isSwitchPressed ? 'is-lit' : ''}`}
            />

            {/* Cohesive 3D Character Actor with Zero-Ghosting Separated Tail & Front Paw */}
            <div ref={catBodyRef} className="vl-entry-cat-actor-walk">
              {sprites ? (
                <>
                  {/* Layer 1 (Behind Backpack): Articulated Fluffy Orange Tail */}
                  <div ref={tailLayerRef} className="vl-cat-part-layer vl-cat-part-tail">
                    <img
                      src={sprites.tailSrc}
                      alt=""
                      className="vl-entry-cat-walk-img"
                      draggable={false}
                    />
                  </div>

                  {/* Layer 2 (Behind Sleeve Cuff): Articulated Raised Front Paw */}
                  <div ref={frontPawLayerRef} className="vl-cat-part-layer vl-cat-part-paw">
                    <img
                      src={sprites.frontPawSrc}
                      alt=""
                      className="vl-entry-cat-walk-img"
                      draggable={false}
                    />
                  </div>

                  {/* Layer 3 (Front Cohesive Body): Head, Glasses, Blue V Headphones, Hoodie, Lanyard, Backpack & Legs */}
                  <img
                    src={sprites.bodySrc}
                    alt="VALENCE LAB walking orange cat mascot"
                    className="vl-entry-cat-walk-img vl-cat-part-body"
                    draggable={false}
                  />
                </>
              ) : (
                <img
                  src={MASCOT_WALKING_INTRO_IMAGE}
                  alt="VALENCE LAB walking orange cat mascot"
                  className="vl-entry-cat-walk-img vl-entry-cat-walk-fallback"
                  draggable={false}
                />
              )}
            </div>
          </div>

          {/* 02 — Tactile 3D Electric-Blue Studio Switch Positioned Right Beneath the Cat's Front Paw */}
          <div
            ref={switchWrapRef}
            className={`vl-entry-switch-wrap ${isSwitchVisible ? 'is-visible' : ''} ${
              isSwitchPressed ? 'is-pressed' : ''
            }`}
          >
            {/* 3D Perspective Studio Floor Ripple Waves */}
            <span className="vl-entry-switch-floor-ripple" />
            <span className="vl-entry-switch-floor-ripple-outer" />

            {/* Soft Ambient Glow Aura */}
            <span className="vl-entry-switch-glow-aura" />

            {/* Grounded Contact Shadow Under Pedestal */}
            <span className="vl-entry-switch-base-shadow" />

            {/* Crisp White & Electric-Blue Architectural Switch Assembly */}
            <div className="vl-entry-switch-pedestal">
              <div className="vl-entry-switch-rim" />
              <div className="vl-entry-switch-plunger">
                <span className="vl-entry-switch-specular" />
              </div>
            </div>
          </div>
        </div>

        {/* 03 — Cinematic Brand Reveal: Official VALENCE LAB Logo + Soft Blue Glow + Drawing Electric-Blue Line */}
        <div
          ref={brandLockupRef}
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
            <span className="vl-entry-wordmark-mask">
              <span className="vl-entry-logo-wordmark">VALENCE LAB</span>
            </span>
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
