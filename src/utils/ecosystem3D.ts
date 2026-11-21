export type SoftwareIconId =
  | 'website'
  | 'dashboard'
  | 'ecommerce'
  | 'mobile'
  | 'database'
  | 'cloud'
  | 'store'
  | 'automation';

export interface OrbitIconSpec {
  id: SoftwareIconId;
  ariaLabel: string;
  orbitIndex: 0 | 1 | 2;
  initialAngle: number;
  baseRadius: number;
  speed: number;
}

export interface OrbitRingSpec {
  id: string;
  radius: number;
  tiltX: number;
  tiltY: number;
  tiltZ: number;
  pulseSpeed: number;
  isPrimary: boolean;
}

export interface ResponsiveEcosystemMetrics {
  cameraZ: number;
  cubeScale: number;
  orbitScale: number;
  iconSizePx: number;
  isCompact: boolean;
}

export const ORBIT_RINGS: readonly OrbitRingSpec[] = [
  {
    id: 'orbit-equatorial',
    radius: 2.34,
    tiltX: 0.28,
    tiltY: 0.14,
    tiltZ: -0.22,
    pulseSpeed: 0.42,
    isPrimary: true,
  },
  {
    id: 'orbit-inclined-east',
    radius: 2.48,
    tiltX: 1.02,
    tiltY: 0.44,
    tiltZ: 0.4,
    pulseSpeed: -0.34,
    isPrimary: false,
  },
  {
    id: 'orbit-inclined-west',
    radius: 2.4,
    tiltX: -0.82,
    tiltY: -0.5,
    tiltZ: -0.36,
    pulseSpeed: 0.3,
    isPrimary: false,
  },
] as const;

export const SOFTWARE_ORBIT_ICONS: readonly OrbitIconSpec[] = [
  // Orbit 0 (3 icons evenly spaced 120 deg apart)
  {
    id: 'website',
    ariaLabel: 'Website',
    orbitIndex: 0,
    initialAngle: 0.2,
    baseRadius: ORBIT_RINGS[0].radius,
    speed: 0.22,
  },
  {
    id: 'dashboard',
    ariaLabel: 'Dashboard',
    orbitIndex: 0,
    initialAngle: 0.2 + (Math.PI * 2) / 3,
    baseRadius: ORBIT_RINGS[0].radius,
    speed: 0.22,
  },
  {
    id: 'ecommerce',
    ariaLabel: 'E-commerce',
    orbitIndex: 0,
    initialAngle: 0.2 + (Math.PI * 4) / 3,
    baseRadius: ORBIT_RINGS[0].radius,
    speed: 0.22,
  },
  // Orbit 1 (3 icons evenly spaced 120 deg apart)
  {
    id: 'mobile',
    ariaLabel: 'Mobile Application',
    orbitIndex: 1,
    initialAngle: 0.75,
    baseRadius: ORBIT_RINGS[1].radius,
    speed: -0.18,
  },
  {
    id: 'database',
    ariaLabel: 'Database',
    orbitIndex: 1,
    initialAngle: 0.75 + (Math.PI * 2) / 3,
    baseRadius: ORBIT_RINGS[1].radius,
    speed: -0.18,
  },
  {
    id: 'cloud',
    ariaLabel: 'Cloud Software',
    orbitIndex: 1,
    initialAngle: 0.75 + (Math.PI * 4) / 3,
    baseRadius: ORBIT_RINGS[1].radius,
    speed: -0.18,
  },
  // Orbit 2 (2 icons evenly spaced 180 deg apart)
  {
    id: 'store',
    ariaLabel: 'Online Store',
    orbitIndex: 2,
    initialAngle: 0.45,
    baseRadius: ORBIT_RINGS[2].radius,
    speed: 0.15,
  },
  {
    id: 'automation',
    ariaLabel: 'Automation',
    orbitIndex: 2,
    initialAngle: 0.45 + Math.PI,
    baseRadius: ORBIT_RINGS[2].radius,
    speed: 0.15,
  },
] as const;

export function getResponsiveEcosystemMetrics(
  containerWidth: number
): ResponsiveEcosystemMetrics {
  if (containerWidth < 380) {
    return {
      cameraZ: 10.3,
      cubeScale: 0.82,
      orbitScale: 0.89,
      iconSizePx: 36,
      isCompact: true,
    };
  }
  if (containerWidth < 480) {
    return {
      cameraZ: 9.7,
      cubeScale: 0.94,
      orbitScale: 0.91,
      iconSizePx: 42,
      isCompact: false,
    };
  }
  return {
    cameraZ: 9.3,
    cubeScale: 1.0,
    orbitScale: 1.0,
    iconSizePx: 46,
    isCompact: false,
  };
}

/**
 * Computes normalized depth styling (scale, opacity, front/back layer)
 * from a world-space Z coordinate relative to the central cube.
 */
export function computeDepthPresentation(
  worldZ: number,
  maxRadius: number
): {
  scale: number;
  opacity: number;
  zIndex: number;
} {
  const safeRadius = Math.max(0.5, maxRadius);
  const depthNorm = Math.max(-1, Math.min(1, worldZ / safeRadius)); // -1 (back) to +1 (front)
  const t = (depthNorm + 1) * 0.5; // 0 (back) to 1 (front)

  const scale = Number((0.76 + t * 0.32).toFixed(3));
  const opacity = Number((0.68 + t * 0.32).toFixed(3));
  // Canvas sits at z-index 10; icons behind cube dip beneath canvas, icons in front rise above
  const zIndex = worldZ >= -0.08 ? 20 + Math.round(t * 8) : 2 + Math.round(t * 6);

  return { scale, opacity, zIndex };
}
