import React, { useEffect, useRef, useState } from 'react';
import { useInteractive3D } from '../utils/useInteractive3D';

interface ScrollRevealSectionProps {
  children: React.ReactNode;
  immediate?: boolean;
  distancePx?: number;
  delayMs?: number;
  testId?: string;
}

/**
 * Native IntersectionObserver-based entrance animation wrapper for Home page sections.
 * Clears transform once settled so descendant `position: sticky` elements (e.g. Services
 * and Process sections) retain native viewport sticking with zero containing-block issues.
 */
export const ScrollRevealSection: React.FC<ScrollRevealSectionProps> = ({
  children,
  immediate = false,
  distancePx = 28,
  delayMs = 0,
  testId,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { prefersReducedMotion } = useInteractive3D();

  const [isVisible, setIsVisible] = useState<boolean>(
    () => immediate || prefersReducedMotion
  );
  const [hasSettled, setHasSettled] = useState<boolean>(
    () => immediate || prefersReducedMotion
  );

  useEffect(() => {
    if (immediate || prefersReducedMotion) {
      setIsVisible(true);
      setHasSettled(true);
      return;
    }

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      setHasSettled(true);
      return;
    }

    // Reveal immediately if already within or above the viewport on mount
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, prefersReducedMotion]);

  // Clear transform cleanly after the entrance transition finishes so sticky children work natively
  useEffect(() => {
    if (!isVisible || hasSettled) return;
    const timer = window.setTimeout(() => {
      setHasSettled(true);
    }, 760 + delayMs);
    return () => window.clearTimeout(timer);
  }, [isVisible, hasSettled, delayMs]);

  const inlineStyle: React.CSSProperties =
    prefersReducedMotion || hasSettled
      ? { opacity: 1 }
      : {
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${distancePx}px, 0)`,
          transitionProperty: 'opacity, transform',
          transitionDuration: '700ms',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          transitionDelay: `${delayMs}ms`,
        };

  return (
    <div
      ref={containerRef}
      data-testid={testId}
      data-reveal-state={isVisible ? 'visible' : 'hidden'}
      style={inlineStyle}
    >
      {children}
    </div>
  );
};
