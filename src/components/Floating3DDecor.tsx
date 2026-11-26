import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface Cube3DProps {
  size?: number;
  variant?: 'blue' | 'white' | 'blue-wire';
  className?: string;
}

/**
 * Lightweight 6-face CSS 3D cube with slow compositor-only rotation.
 */
export const Cube3D: React.FC<Cube3DProps> = ({
  size = 36,
  variant = 'blue',
  className = '',
}) => {
  const half = size / 2;

  const faceStyleBase =
    variant === 'blue'
      ? 'bg-[#1557F5]/14 border border-[#1557F5]/65'
      : variant === 'blue-wire'
      ? 'bg-white/10 border border-white/55'
      : 'bg-white/85 border border-[#1557F5]/45';

  const faces = [
    `rotateY(0deg) translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ perspective: '600px', width: `${size}px`, height: `${size}px` }}
    >
      <div
        className="relative w-full h-full animate-cube-3d"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {faces.map((transform, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 rounded-md ${faceStyleBase}`}
            style={{ transform }}
          />
        ))}
      </div>
    </div>
  );
};

interface Ring3DProps {
  size?: number;
  variant?: 'blue' | 'white';
  className?: string;
}

/**
 * Thin angled 3D ring using CSS perspective rotation.
 */
export const Ring3D: React.FC<Ring3DProps> = ({
  size = 76,
  variant = 'blue',
  className = '',
}) => {
  const borderColor =
    variant === 'blue' ? 'border-[#1557F5]/45' : 'border-white/35';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ perspective: '500px', width: `${size}px`, height: `${size}px` }}
    >
      <div
        className={`w-full h-full rounded-full border-2 ${borderColor} animate-ring-3d`}
      />
    </div>
  );
};

interface MiniBrowser3DProps {
  className?: string;
  label?: string;
}

/**
 * Small tilted 3D floating website window illustration in crisp white & electric blue.
 */
export const MiniBrowser3D: React.FC<MiniBrowser3DProps> = ({
  className = '',
  label = 'valence.web',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none perspective-container ${className}`}
    >
      <div className="animate-window-float w-36 rounded-xl bg-white border border-[#EAEAEA] shadow-md p-2.5 space-y-2 preserve-3d">
        <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-1.5">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1557F5]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#111111]/25" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#111111]/25" />
          </div>
          <span className="font-mono-num text-[9px] font-bold text-[#111111]/45">
            {label}
          </span>
        </div>
        <div className="h-4 rounded-md bg-[#1557F5]" />
        <div className="grid grid-cols-2 gap-1.5">
          <div className="h-5 rounded-md bg-[#FAF9F8] border border-[#EAEAEA]" />
          <div className="h-5 rounded-md bg-[#FAF9F8] border border-[#EAEAEA]" />
        </div>
      </div>
    </div>
  );
};

interface LayeredCard3DProps {
  className?: string;
  variant?: 'light' | 'on-blue';
}

/**
 * Small layered electric-blue & white stacked UI cards in 3D space.
 */
export const LayeredCard3D: React.FC<LayeredCard3DProps> = ({
  className = '',
  variant = 'light',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none perspective-container ${className}`}
    >
      <div
        className="relative w-20 h-14 animate-mark-float"
        style={{ transform: 'rotateX(16deg) rotateY(-18deg)', transformStyle: 'preserve-3d' }}
      >
        <div
          className={`absolute inset-0 rounded-xl ${
            variant === 'on-blue'
              ? 'bg-white/20 border border-white/40'
              : 'bg-[#1557F5]'
          }`}
          style={{ transform: 'translate3d(6px, 6px, -10px)' }}
        />
        <div
          className={`absolute inset-0 rounded-xl p-2 flex flex-col justify-between ${
            variant === 'on-blue'
              ? 'bg-white/95 border border-white'
              : 'bg-white border border-[#EAEAEA] shadow-sm'
          }`}
          style={{ transform: 'translateZ(6px)' }}
        >
          <div className="w-8 h-1.5 rounded-full bg-[#1557F5]" />
          <div className="w-12 h-1.5 rounded-full bg-[#111111]/15" />
        </div>
      </div>
    </div>
  );
};

interface Parallax3DLayerProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Scroll-driven subtle vertical parallax wrapper using compositor-only transform.
 */
export const Parallax3DLayer: React.FC<Parallax3DLayerProps> = ({
  children,
  offset = 24,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
};
