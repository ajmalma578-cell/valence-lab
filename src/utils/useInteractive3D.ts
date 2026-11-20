import { useState, useEffect } from 'react';
import { shouldEnableInteractive3D } from './validation';

/**
 * Enables pointer-driven 3D tilt only on desktop-class fine pointers
 * when the user has not enabled reduced-motion preferences.
 */
export function useInteractive3D(): {
  enablePointer3D: boolean;
  prefersReducedMotion: boolean;
} {
  const [enablePointer3D, setEnablePointer3D] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setPrefersReducedMotion(motionQuery.matches);
      setEnablePointer3D(
        shouldEnableInteractive3D(pointerQuery.matches, motionQuery.matches)
      );
    };

    sync();

    pointerQuery.addEventListener('change', sync);
    motionQuery.addEventListener('change', sync);

    return () => {
      pointerQuery.removeEventListener('change', sync);
      motionQuery.removeEventListener('change', sync);
    };
  }, []);

  return { enablePointer3D, prefersReducedMotion };
}
