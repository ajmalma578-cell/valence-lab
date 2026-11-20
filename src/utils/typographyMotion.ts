import type { Variants } from 'framer-motion';

/**
 * Standard cubic-bezier easing curve inspired by high-end creative agency websites:
 * Smooth, natural deceleration without overshoot or bounce.
 */
export const AGENCY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Container variant that triggers staggered child motion on viewport entry.
 */
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

/**
 * Mask-based clip reveal: child translates up from 105% to 0% inside an overflow-hidden wrapper.
 */
export const maskLineVariants: Variants = {
  hidden: { y: '105%' },
  visible: {
    y: '0%',
    transition: {
      duration: 0.52,
      ease: AGENCY_EASE,
    },
  },
};

/**
 * Staggered word mask reveal.
 */
export const maskWordVariants: Variants = {
  hidden: { y: '105%' },
  visible: {
    y: '0%',
    transition: {
      duration: 0.48,
      ease: AGENCY_EASE,
    },
  },
};

/**
 * Line-by-line text entrance with subtle upward glide and opacity fade.
 */
export const lineEntranceVariants: Variants = {
  hidden: { y: '100%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.46,
      ease: AGENCY_EASE,
    },
  },
};

/**
 * Contact section subtle blur-to-sharp animation:
 * Begins with a soft 6px blur and subtle offset, clearing smoothly into crisp focus.
 */
export const blurToSharpVariants: Variants = {
  hidden: { opacity: 0, filter: 'blur(6px)', y: 10 },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: {
      duration: 0.5,
      ease: AGENCY_EASE,
    },
  },
};
