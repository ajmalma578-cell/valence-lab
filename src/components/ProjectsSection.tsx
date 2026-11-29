import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LIVE_PROJECTS_DATA, LiveProjectItem, ProjectDemoItem } from '../data/valenceData';
import { computeProjectSwipeProgress, resolveProjectSwipeTarget } from '../utils/validation';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  onSelectProjectDemo?: (project: ProjectDemoItem) => void;
  onPrefillService?: (serviceTitle: string) => void;
}

const HEADING_WORDS = ['BUILT', 'TO', 'MAKE', 'AN', 'IMPRESSION.'];

export type ShowcaseProjectItem = LiveProjectItem;

export const SHOWCASE_PROJECTS: readonly ShowcaseProjectItem[] = LIVE_PROJECTS_DATA;

export const ProjectsSection: React.FC<ProjectsSectionProps> = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const holderRefs = useRef<(HTMLDivElement | null)[]>([]);
  const swipeBarFillRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [hasSwipedOnce, setHasSwipedOnce] = useState<boolean>(false);

  const activeIndexRef = useRef<number>(0);
  const progressProxyRef = useRef<{ value: number }>({ value: 0 });
  const isDraggingRef = useRef<boolean>(false);
  const scrollSyncLockUntilRef = useRef<number>(0);
  const lastManualSwipeScrollYRef = useRef<number | null>(null);
  const suppressClickUntilRef = useRef<number>(0);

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
   * Mobile (`<768px`) and Tablet (`768px-1023px`), driven smoothly by a single
   * unified fractional `progressIndex` shared across vertical scroll and horizontal swipe.
   */
  const applyMobileTabletStackedTransforms = useCallback(
    (progressIndex: number) => {
      const isTablet = typeof window !== 'undefined' && window.innerWidth >= 640;
      const stackStepX = isTablet ? 34 : 21;
      const stackStepY = isTablet ? 4 : 3;

      const effectiveIndex = Math.max(
        -0.35,
        Math.min(totalProjects - 1 + 0.35, progressIndex)
      );

      for (let i = 0; i < totalProjects; i++) {
        const holder = holderRefs.current[i];
        if (!holder) continue;

        const rel = i - effectiveIndex;

        if (rel < 0) {
          const t = Math.min(1.25, -rel);
          const normT = Math.min(1, t);
          const slideEase = 1 - Math.pow(1 - normT, 1.35);
          const txPercent = -slideEase * 124 - Math.max(0, t - 1) * 30;
          const scale = Math.max(0.88, 1 - slideEase * 0.08);
          const rotZ = -slideEase * 3.6;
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
          const t = rel;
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
          const t = rel - 1;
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
          const t = rel - 2;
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
   * Renders the current card positions for the active viewport mode (Desktop vs Mobile/Tablet)
   * and updates the live mobile horizontal swipe progress bar.
   */
  const renderCurrentFrame = useCallback(() => {
    if (typeof window === 'undefined') return;
    const currentProgress = progressProxyRef.current.value;
    if (window.innerWidth >= 1024) {
      applyDesktopLayeredTransforms(currentProgress);
    } else {
      applyMobileTabletStackedTransforms(currentProgress);
    }

    if (swipeBarFillRef.current) {
      const normalized = Math.max(
        0,
        Math.min(1, currentProgress / Math.max(1, totalProjects - 1))
      );
      const minSegment = 1 / Math.max(1, totalProjects);
      const scaleX = minSegment + normalized * (1 - minSegment);
      swipeBarFillRef.current.style.transform = `scaleX(${scaleX.toFixed(4)})`;
    }

    const nearest = Math.max(
      0,
      Math.min(totalProjects - 1, Math.round(currentProgress))
    );
    if (nearest !== activeIndexRef.current) {
      activeIndexRef.current = nearest;
      setActiveIndex(nearest);
    }
  }, [applyDesktopLayeredTransforms, applyMobileTabletStackedTransforms, totalProjects]);

  /**
   * Navigates to a specific project card index across Desktop, Tablet, and Mobile,
   * springing smoothly from the exact current fractional progress and locking scroll sync
   * so vertical scroll updates never fight horizontal swipe gestures.
   */
  const goToProject = useCallback(
    (targetIndex: number, syncScroll = true) => {
      const clamped = Math.max(0, Math.min(totalProjects - 1, targetIndex));
      activeIndexRef.current = clamped;
      setActiveIndex(clamped);

      const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
      scrollSyncLockUntilRef.current = now + 750;
      if (typeof window !== 'undefined') {
        lastManualSwipeScrollYRef.current = window.scrollY;
      }

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        gsap.killTweensOf(progressProxyRef.current);
        progressProxyRef.current.value = clamped;
        renderCurrentFrame();
      } else {
        gsap.to(progressProxyRef.current, {
          value: clamped,
          duration: 0.44,
          ease: 'power3.out',
          overwrite: 'auto',
          onUpdate: renderCurrentFrame,
        });
      }

      if (syncScroll && typeof window !== 'undefined') {
        const section = sectionRef.current;
        if (section) {
          const rect = section.getBoundingClientRect();
          const sectionTop = window.scrollY + rect.top;
          const stickyOffset = 64;
          const scrollableDistance = Math.max(1, (rect.height - window.innerHeight) * 0.9);
          if (rect.top <= stickyOffset + 120 && rect.bottom >= window.innerHeight * 0.5) {
            const targetProgress = clamped / Math.max(1, totalProjects - 1);
            const targetScrollY = Math.max(
              0,
              sectionTop - stickyOffset + targetProgress * scrollableDistance
            );
            lastManualSwipeScrollYRef.current = targetScrollY;
            window.scrollTo({
              top: targetScrollY,
              behavior: prefersReducedMotion ? 'auto' : 'smooth',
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

    // Shapes continuous scroll progress (0..totalProjects-1) with a reading dwell plateau at each card
    const shapeScrollProgressToIndex = (clampedProgress: number): number => {
      if (clampedProgress <= 0.015) return 0;
      if (clampedProgress >= 0.97) return totalProjects - 1;
      const rawFloat = clampedProgress * (totalProjects - 1);
      const base = Math.min(totalProjects - 2, Math.floor(rawFloat));
      const frac = rawFloat - base;
      const plateau = 0.14;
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

      const drawStart = vh * 0.92;
      const drawEnd = vh * 0.36;
      const rawDraw = (drawStart - rect.top) / Math.max(1, drawStart - drawEnd);
      const clampedDraw = Math.max(0, Math.min(1, rawDraw));
      section.style.setProperty('--underline-progress', clampedDraw.toFixed(3));

      const scrollableDistance = Math.max(1, (rect.height - vh) * 0.9);
      const rawProgress = (stickyOffset - rect.top) / scrollableDistance;

      const now = performance.now();
      const isScrollSyncLocked = now < scrollSyncLockUntilRef.current;
      const preservePreStickySwipe =
        rawProgress <= 0.02 &&
        lastManualSwipeScrollYRef.current !== null &&
        Math.abs(window.scrollY - lastManualSwipeScrollYRef.current) < 48;

      if (
        lastManualSwipeScrollYRef.current !== null &&
        !isScrollSyncLocked &&
        (rawProgress > 0.04 || Math.abs(window.scrollY - lastManualSwipeScrollYRef.current) >= 48)
      ) {
        lastManualSwipeScrollYRef.current = null;
      }

      if (
        rawProgress >= -0.12 &&
        rawProgress <= 1.15 &&
        !isDraggingRef.current &&
        !isScrollSyncLocked &&
        !preservePreStickySwipe
      ) {
        const clampedProgress = Math.max(0, Math.min(1, rawProgress));
        const isMobileOrTablet = window.innerWidth < 1024;
        const shapedTarget = shapeScrollProgressToIndex(clampedProgress);

        if (reducedMotionQuery.matches) {
          progressProxyRef.current.value = Math.round(shapedTarget);
          renderCurrentFrame();
        } else {
          const delta = Math.abs(shapedTarget - progressProxyRef.current.value);
          const controlledDuration = isMobileOrTablet
            ? Math.min(0.68, Math.max(0.36, delta * 0.46))
            : Math.min(0.54, Math.max(0.28, delta * 0.36));

          gsap.to(progressProxyRef.current, {
            value: shapedTarget,
            duration: controlledDuration,
            ease: 'power3.out',
            overwrite: 'auto',
            onUpdate: renderCurrentFrame,
          });

          if (scrollIdleTimerId) {
            window.clearTimeout(scrollIdleTimerId);
          }
          scrollIdleTimerId = window.setTimeout(() => {
            if (isDraggingRef.current || performance.now() < scrollSyncLockUntilRef.current) return;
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

  // Native Non-Passive Mobile & Tablet Horizontal Swipe-to-Scroll Engine
  useEffect(() => {
    const deck = deckRef.current;
    if (!deck || typeof window === 'undefined') return;

    interface SwipeGestureState {
      source: 'touch' | 'pointer';
      pointerId: number | null;
      startX: number;
      startY: number;
      startProgress: number;
      lastX: number;
      lastTime: number;
      velocityPxPerMs: number;
      lockedAxis: 'x' | 'y' | null;
    }

    let gesture: SwipeGestureState | null = null;

    const getSwipeStride = () => {
      const width = deck.clientWidth || window.innerWidth || 375;
      return Math.max(180, Math.min(320, width * 0.62));
    };

    const beginGesture = (
      source: 'touch' | 'pointer',
      clientX: number,
      clientY: number,
      pointerId: number | null
    ) => {
      gsap.killTweensOf(progressProxyRef.current);
      const now = performance.now();
      gesture = {
        source,
        pointerId,
        startX: clientX,
        startY: clientY,
        startProgress: progressProxyRef.current.value,
        lastX: clientX,
        lastTime: now,
        velocityPxPerMs: 0,
        lockedAxis: null,
      };
      isDraggingRef.current = false;
    };

    const moveGesture = (clientX: number, clientY: number, preventDefault: () => void) => {
      if (!gesture) return;
      const dx = clientX - gesture.startX;
      const dy = clientY - gesture.startY;

      if (!gesture.lockedAxis) {
        if (Math.abs(dx) < 7 && Math.abs(dy) < 7) return;
        gesture.lockedAxis = Math.abs(dx) > Math.abs(dy) * 1.1 ? 'x' : 'y';
      }

      if (gesture.lockedAxis === 'y') {
        return;
      }

      preventDefault();
      const now = performance.now();
      const dt = now - gesture.lastTime;
      if (dt > 0) {
        const instantVelocity = (clientX - gesture.lastX) / dt;
        gesture.velocityPxPerMs = gesture.velocityPxPerMs * 0.62 + instantVelocity * 0.38;
        gesture.lastX = clientX;
        gesture.lastTime = now;
      }

      if (!isDraggingRef.current) {
        isDraggingRef.current = true;
        deck.classList.add('is-dragging');
      }

      progressProxyRef.current.value = computeProjectSwipeProgress(
        gesture.startProgress,
        dx,
        getSwipeStride(),
        totalProjects
      );
      renderCurrentFrame();
    };

    const finishGesture = (clientX: number, cancelled = false) => {
      if (!gesture) return;
      const completed = gesture;
      gesture = null;

      deck.classList.remove('is-dragging');
      isDraggingRef.current = false;

      if (completed.lockedAxis !== 'x') return;

      const finalDx = clientX - completed.startX;
      if (Math.abs(finalDx) > 10) {
        suppressClickUntilRef.current = performance.now() + 350;
        setHasSwipedOnce(true);
      }

      if (cancelled) {
        goToProject(Math.round(completed.startProgress), false);
        return;
      }

      const timeSinceLastMove = performance.now() - completed.lastTime;
      const effectiveVelocity = timeSinceLastMove > 120 ? 0 : completed.velocityPxPerMs;

      const targetIndex = resolveProjectSwipeTarget(
        Math.round(completed.startProgress),
        finalDx,
        effectiveVelocity,
        getSwipeStride(),
        totalProjects
      );

      goToProject(targetIndex, true);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (window.innerWidth >= 1024 || e.touches.length !== 1) return;
      const touch = e.touches[0];
      beginGesture('touch', touch.clientX, touch.clientY, null);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!gesture || gesture.source !== 'touch' || e.touches.length !== 1) return;
      const touch = e.touches[0];
      moveGesture(touch.clientX, touch.clientY, () => {
        if (e.cancelable) e.preventDefault();
      });
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!gesture || gesture.source !== 'touch') return;
      const touch = e.changedTouches[0];
      finishGesture(touch ? touch.clientX : gesture.lastX, false);
    };

    const onTouchCancel = (e: TouchEvent) => {
      if (!gesture || gesture.source !== 'touch') return;
      const touch = e.changedTouches[0];
      finishGesture(touch ? touch.clientX : gesture.lastX, true);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (window.innerWidth >= 1024 || e.pointerType === 'touch' || e.button !== 0) return;
      beginGesture('pointer', e.clientX, e.clientY, e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!gesture || gesture.source !== 'pointer' || gesture.pointerId !== e.pointerId) return;
      moveGesture(e.clientX, e.clientY, () => {
        e.preventDefault();
      });
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!gesture || gesture.source !== 'pointer' || gesture.pointerId !== e.pointerId) return;
      finishGesture(e.clientX, false);
    };

    const onPointerCancel = (e: PointerEvent) => {
      if (!gesture || gesture.source !== 'pointer' || gesture.pointerId !== e.pointerId) return;
      finishGesture(e.clientX, true);
    };

    deck.addEventListener('touchstart', onTouchStart, { passive: true });
    deck.addEventListener('touchmove', onTouchMove, { passive: false });
    deck.addEventListener('touchend', onTouchEnd, { passive: true });
    deck.addEventListener('touchcancel', onTouchCancel, { passive: true });

    deck.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);

    return () => {
      deck.classList.remove('is-dragging');
      deck.removeEventListener('touchstart', onTouchStart);
      deck.removeEventListener('touchmove', onTouchMove);
      deck.removeEventListener('touchend', onTouchEnd);
      deck.removeEventListener('touchcancel', onTouchCancel);

      deck.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
    };
  }, [goToProject, renderCurrentFrame, totalProjects]);

  const handleCardActionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    index: number
  ) => {
    if (performance.now() < suppressClickUntilRef.current) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    if (index !== activeIndex) {
      e.preventDefault();
      goToProject(index);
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
                / {String(totalProjects).padStart(2, '0')}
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
              role="region"
              aria-roledescription="carousel"
              aria-label="Featured projects showcase"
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
                      if (performance.now() < suppressClickUntilRef.current) return;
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
                      {/* Live Website Hero Screenshot */}
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => handleCardActionClick(e, index)}
                        aria-label={`Visit ${project.name} live website (${project.displayUrl})`}
                        className="vl-project-preview-link"
                      >
                        <div className="vl-project-preview-canvas">
                          <img
                            src={project.imagePath}
                            alt={`${project.name} — ${project.tagline}`}
                            loading={index < 2 ? 'eager' : 'lazy'}
                            decoding="async"
                            draggable={false}
                            className="w-full h-full object-cover object-top select-none"
                          />
                        </div>
                        <div className="vl-project-preview-sheen" aria-hidden="true" />
                      </a>

                      {/* Project Brand Link Underneath Screenshot */}
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => handleCardActionClick(e, index)}
                        data-testid={`work-link-${project.id}`}
                        className="vl-project-footer-link"
                      >
                        <div className="vl-project-meta min-w-0">
                          <span className="vl-project-num shrink-0">{project.number}</span>
                          <span className="vl-project-name truncate">{project.name}</span>
                          <span className="hidden sm:inline-block text-xs text-[#111111]/45 font-medium pl-1 truncate">
                            · {project.category}
                          </span>
                        </div>

                        <div className="vl-project-action-wrap shrink-0">
                          <span className="vl-project-visit-hint">Visit</span>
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

            {/* Mobile & Tablet Live Horizontal Swipe Progress Rail & Subtle Gesture Cue */}
            <div className="mt-4 lg:hidden flex flex-col gap-2">
              <div
                aria-hidden="true"
                className="w-full h-[2.5px] bg-[#111111]/10 rounded-full overflow-hidden"
              >
                <div
                  ref={swipeBarFillRef}
                  data-testid="work-swipe-progress-fill"
                  className="h-full w-full bg-[#1557F5] origin-left will-change-transform"
                  style={{ transform: `scaleX(${(1 / totalProjects).toFixed(4)})` }}
                />
              </div>

              <div className="flex items-center justify-between gap-3 text-[11px] font-medium tracking-[0.04em] text-[#111111]/55">
                <span className="transition-opacity duration-300 truncate">
                  {hasSwipedOnce
                    ? SHOWCASE_PROJECTS[activeIndex]?.category
                    : 'Swipe horizontally to explore'}
                </span>
                <span className="font-mono-num text-[#111111]/50 shrink-0">
                  {SHOWCASE_PROJECTS[activeIndex]?.displayUrl}
                </span>
              </div>
            </div>

            {/* Pagination Dots Below the Carousel */}
            <div
              role="tablist"
              aria-label="Project showcase pagination"
              data-testid="work-pagination-dots"
              className="mt-2 sm:mt-4 lg:mt-7 flex items-center justify-center gap-0 sm:gap-1"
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
                    className="group min-h-[44px] min-w-[26px] sm:min-w-[32px] px-1 sm:px-1.5 flex items-center justify-center cursor-pointer"
                  >
                    <span
                      className={`block h-2.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-6 sm:w-8 bg-[#1557F5] shadow-[0_0_12px_rgba(21,87,245,0.45)]'
                          : 'w-2 sm:w-2.5 bg-[#111111]/20 group-hover:bg-[#1557F5]/50'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
