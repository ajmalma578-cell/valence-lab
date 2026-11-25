import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import {
  detectCursorVariant,
  getCursorStyles,
  isFinePointerDevice,
  CursorVariant,
} from '../utils/cursorUtils';

export const CustomCursor: React.FC = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const prefersReducedMotion = useReducedMotion();

  // Raw mouse coordinates
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Smooth lagging follower ring with spring physics
  const springX = useSpring(rawX, {
    damping: prefersReducedMotion ? 100 : 28,
    stiffness: prefersReducedMotion ? 1000 : 400,
    mass: 0.45,
  });

  const springY = useSpring(rawY, {
    damping: prefersReducedMotion ? 100 : 28,
    stiffness: prefersReducedMotion ? 1000 : 400,
    mass: 0.45,
  });

  useEffect(() => {
    // Only activate custom cursor on fine-pointer devices (desktops/laptops with mouse/trackpad)
    if (!isFinePointerDevice()) {
      setIsEnabled(false);
      return;
    }

    setIsEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMouseMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      if (!isVisible) {
        setIsVisible(true);
      }

      const detected = detectCursorVariant(e.target as Element | null);
      setVariant(detected);
    };

    const handleMouseDown = () => setIsMouseDown(true);
    const handleMouseUp = () => setIsMouseDown(false);

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [rawX, rawY, isVisible]);

  if (!isEnabled) {
    return null;
  }

  const styles = getCursorStyles(variant, isMouseDown);

  return (
    <div
      aria-hidden="true"
      className="hidden md:block fixed inset-0 pointer-events-none z-[9999] overflow-hidden select-none transition-opacity duration-200"
      style={{ opacity: isVisible ? 1 : 0 }}
    >
      {/* Precision Instant Center Dot */}
      <motion.div
        className="fixed rounded-full pointer-events-none z-[10000]"
        style={{
          x: rawX,
          y: rawY,
          width: styles.dotSize,
          height: styles.dotSize,
          translateX: -styles.dotSize / 2,
          translateY: -styles.dotSize / 2,
          backgroundColor: styles.dotColor,
        }}
        animate={{
          scale: isMouseDown ? 0.8 : 1,
          backgroundColor: styles.dotColor,
        }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
      />

      {/* Smooth Lagging Trailing Follower Ring */}
      <motion.div
        className="fixed rounded-full pointer-events-none flex items-center justify-center border shadow-sm backdrop-blur-[1px]"
        style={{
          x: springX,
          y: springY,
          width: styles.ringSize,
          height: styles.ringSize,
          translateX: -styles.ringSize / 2,
          translateY: -styles.ringSize / 2,
          borderColor: styles.ringBorderColor,
          backgroundColor: styles.ringBgColor,
        }}
        animate={{
          scale: styles.scale,
          borderColor: styles.ringBorderColor,
          backgroundColor: styles.ringBgColor,
          width: styles.ringSize,
          height: styles.ringSize,
        }}
        transition={{
          type: 'spring',
          damping: 26,
          stiffness: 350,
          mass: 0.4,
        }}
      >
        {styles.label && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="font-mono-num text-[8px] font-extrabold tracking-widest text-[#1557F5] select-none uppercase pointer-events-none"
          >
            {styles.label}
          </motion.span>
        )}
      </motion.div>
    </div>
  );
};
