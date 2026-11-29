import { DEMO_PROJECTS_DATA, ProjectCategoryFilter, ProjectDemoItem } from '../data/valenceData';

export interface ContactFormInput {
  name: string;
  email: string;
  phone: string;
  service: string;
  description: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  description?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ContactFormErrors;
  sanitized: ContactFormInput;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d][\d\s\-().]{6,22}$/;

export function validateContactForm(input: ContactFormInput): ValidationResult {
  const sanitized: ContactFormInput = {
    name: (input.name || '').trim(),
    email: (input.email || '').trim(),
    phone: (input.phone || '').trim(),
    service: (input.service || '').trim(),
    description: (input.description || '').trim(),
  };

  const errors: ContactFormErrors = {};

  if (!sanitized.name) {
    errors.name = 'Please enter your full name.';
  } else if (sanitized.name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!sanitized.email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(sanitized.email)) {
    errors.email = 'Please enter a valid email address (e.g. name@company.com).';
  }

  if (!sanitized.phone) {
    errors.phone = 'Please enter a contact phone number.';
  } else if (!PHONE_REGEX.test(sanitized.phone)) {
    errors.phone = 'Please enter a valid phone number (7–20 digits).';
  }

  if (!sanitized.service) {
    errors.service = 'Please select the service you are interested in.';
  }

  if (!sanitized.description) {
    errors.description = 'Please provide a brief description of your project.';
  } else if (sanitized.description.length < 15) {
    errors.description = 'Please share at least 15 characters about your project goals.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export function formatInstagramBriefMessage(input: ContactFormInput): string {
  return [
    'Hi VALENCE LAB! I would like to discuss a project:',
    '',
    `Name: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    `Phone: ${input.phone.trim()}`,
    `Service: ${input.service.trim()}`,
    `Project Details: ${input.description.trim()}`,
  ].join('\n');
}

export function buildInstagramDmUrl(baseUrl: string, input: ContactFormInput): string {
  const separator = baseUrl.includes('?') ? '&' : '?';
  const message = formatInstagramBriefMessage(input);
  return `${baseUrl}${separator}text=${encodeURIComponent(message)}`;
}

export function filterDemoProjects(
  projects: ProjectDemoItem[],
  category: ProjectCategoryFilter
): ProjectDemoItem[] {
  if (category === 'All Categories') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function calculateCardTilt(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxDegrees = 6
): { rotateX: number; rotateY: number } {
  if (rect.width <= 0 || rect.height <= 0) {
    return { rotateX: 0, rotateY: 0 };
  }
  const relativeX = (clientX - rect.left) / rect.width - 0.5;
  const relativeY = (clientY - rect.top) / rect.height - 0.5;

  const rotateY = Number((relativeX * maxDegrees * 2).toFixed(2));
  const rotateX = Number((-relativeY * maxDegrees * 2).toFixed(2));

  return { rotateX, rotateY };
}

export function getDefaultProjectsByFilter(category: ProjectCategoryFilter): ProjectDemoItem[] {
  return filterDemoProjects(DEMO_PROJECTS_DATA, category);
}

export function shouldEnableInteractive3D(
  hasFinePointer: boolean,
  prefersReducedMotion: boolean
): boolean {
  return hasFinePointer && !prefersReducedMotion;
}

export function computeParallaxOffset(progress: number, rangePx: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  return Number(((clamped - 0.5) * rangePx * 2).toFixed(2));
}

export interface ProjectColumnParallax {
  col1Offset: number;
  col2Offset: number;
  bgOffset: number;
}

export function computeProjectColumnParallax(progress: number, maxShiftPx = 28): ProjectColumnParallax {
  const clamped = Math.max(0, Math.min(1, progress));
  const normalized = (clamped - 0.5) * 2; // -1 to 1
  return {
    col1Offset: Number((normalized * -maxShiftPx).toFixed(2)),
    col2Offset: Number((normalized * maxShiftPx).toFixed(2)),
    bgOffset: Number((normalized * (maxShiftPx * 1.5)).toFixed(2)),
  };
}

export interface CatPoseTransform {
  translateX: number;
  translateY: number;
  handOffsetY: number;
  rotateX: number;
  rotateZ: number;
  scale: number;
  gestureLabel: string;
}

export interface ServiceCardTransform {
  index: number;
  opacity: number;
  translateX: number;
  translateY: number;
  rotateX: number;
  scale: number;
  isActive: boolean;
}

export interface ServicesStageState {
  activeIndex: number;
  clampedProgress: number;
  catPose: CatPoseTransform;
  cards: ServiceCardTransform[];
}

const STEP_CAT_POSES: CatPoseTransform[] = [
  {
    translateX: 0,
    translateY: 0,
    handOffsetY: 0,
    rotateX: 0,
    rotateZ: 0,
    scale: 1,
    gestureLabel: '01 — BUSINESS WEBSITES',
  },
  {
    translateX: 0,
    translateY: 0,
    handOffsetY: -3,
    rotateX: 1.2,
    rotateZ: -0.7,
    scale: 1.008,
    gestureLabel: '02 — CUSTOMISED ERP',
  },
  {
    translateX: 0,
    translateY: 0,
    handOffsetY: 1.5,
    rotateX: -0.6,
    rotateZ: 0.7,
    scale: 1.012,
    gestureLabel: '03 — E-COMMERCE',
  },
  {
    translateX: 0,
    translateY: 0,
    handOffsetY: -2,
    rotateX: 0.8,
    rotateZ: -0.4,
    scale: 1.005,
    gestureLabel: '04 — PORTFOLIOS',
  },
  {
    translateX: 0,
    translateY: 0,
    handOffsetY: 1,
    rotateX: -0.4,
    rotateZ: 0.5,
    scale: 1.01,
    gestureLabel: '05 — SEO SERVICES',
  },
];

export function computeServicesStageState(
  progress: number,
  totalSteps = 4
): ServicesStageState {
  const clamped = Math.max(0, Math.min(1, progress));
  const maxIdx = Math.max(1, totalSteps - 1);
  const scaled = clamped * maxIdx;
  const activeIndex = Math.min(totalSteps - 1, Math.round(scaled));

  const lowerIdx = Math.floor(scaled);
  const upperIdx = Math.min(totalSteps - 1, lowerIdx + 1);
  const frac = scaled - lowerIdx;

  const poseA = STEP_CAT_POSES[lowerIdx] ?? STEP_CAT_POSES[0];
  const poseB = STEP_CAT_POSES[upperIdx] ?? STEP_CAT_POSES[0];

  const lerp = (a: number, b: number, t: number) =>
    Number((a + (b - a) * t).toFixed(3));

  const catPose: CatPoseTransform = {
    translateX: 0,
    translateY: 0,
    handOffsetY: lerp(poseA.handOffsetY, poseB.handOffsetY, frac),
    rotateX: lerp(poseA.rotateX, poseB.rotateX, frac),
    rotateZ: lerp(poseA.rotateZ, poseB.rotateZ, frac),
    scale: lerp(poseA.scale, poseB.scale, frac),
    gestureLabel: STEP_CAT_POSES[activeIndex]?.gestureLabel ?? STEP_CAT_POSES[0].gestureLabel,
  };

  const cards: ServiceCardTransform[] = Array.from({ length: totalSteps }, (_, index) => {
    const delta = index - scaled; // > 0: upcoming rising into hands, 0: resting in hands, < 0: exiting up
    const absDelta = Math.abs(delta);
    const opacity = Number(Math.max(0, 1 - absDelta * 1.45).toFixed(3));
    const translateX = 0;
    const translateY = Number((catPose.handOffsetY + delta * 18).toFixed(2));
    const rotateX = Number(Math.max(-8, Math.min(8, delta * 7)).toFixed(2));
    const scale = Number(Math.max(0.94, 1 - absDelta * 0.05).toFixed(3));

    return {
      index,
      opacity,
      translateX,
      translateY,
      rotateX,
      scale,
      isActive: index === activeIndex,
    };
  });

  return {
    activeIndex,
    clampedProgress: clamped,
    catPose,
    cards,
  };
}

export interface SwipeFeedback {
  cardTranslateX: number;
  cardRotateZ: number;
  catRotateY: number;
  catRotateZ: number;
  catTranslateX: number;
  shadowOpacity: number;
  shadowTranslateX: number;
  isThresholdMet: boolean;
  targetStepDelta: number;
}

export function computeSwipeFeedback(
  dragOffset: number,
  thresholdPx = 42,
  maxOffsetPx = 160
): SwipeFeedback {
  const clamped = Math.max(-maxOffsetPx, Math.min(maxOffsetPx, dragOffset));
  const normalized = clamped / maxOffsetPx;

  const cardTranslateX = Number(clamped.toFixed(1));
  const cardRotateZ = Number((normalized * 4.5).toFixed(2));

  // Cat turns head/shoulders toward the card and leans with the gesture
  const catRotateY = Number((normalized * -5.5).toFixed(2));
  const catRotateZ = Number((normalized * 3.5).toFixed(2));
  const catTranslateX = Number((normalized * 6).toFixed(2));

  const shadowTranslateX = Number((clamped * 0.45).toFixed(1));
  const shadowOpacity = Number(Math.max(0.2, 1 - Math.abs(normalized) * 0.7).toFixed(2));

  const isThresholdMet = Math.abs(dragOffset) >= thresholdPx;
  const targetStepDelta = !isThresholdMet ? 0 : dragOffset < 0 ? 1 : -1;

  return {
    cardTranslateX,
    cardRotateZ,
    catRotateY,
    catRotateZ,
    catTranslateX,
    shadowOpacity,
    shadowTranslateX,
    isThresholdMet,
    targetStepDelta,
  };
}

export interface CardHoverFeedback {
  isHovered: boolean;
  cardScale: number;
  cardLiftY: number;
  cardTiltX: number;
  cardTiltY: number;
  catLookRotateX: number;
  catLookRotateY: number;
}

export function computeCardHoverFeedback(
  isHovered: boolean,
  relativeX = 0,
  relativeY = 0
): CardHoverFeedback {
  if (!isHovered) {
    return {
      isHovered: false,
      cardScale: 1,
      cardLiftY: 0,
      cardTiltX: 0,
      cardTiltY: 0,
      catLookRotateX: 0,
      catLookRotateY: 0,
    };
  }

  const clampedX = Math.max(-0.5, Math.min(0.5, relativeX));
  const clampedY = Math.max(-0.5, Math.min(0.5, relativeY));

  return {
    isHovered: true,
    cardScale: 1.045, // Subtle hover pop scale
    cardLiftY: -6,    // Pops up toward viewer
    cardTiltX: Number((-clampedY * 5).toFixed(2)),
    cardTiltY: Number((clampedX * 5).toFixed(2)),
    // Mascot's head dips down toward card and follows cursor
    catLookRotateX: 3.2,
    catLookRotateY: Number((clampedX * 4.5).toFixed(2)),
  };
}

export interface ProcessTimelineState {
  clampedProgress: number;
  lineProgress: number;
  activeStepIndex: number;
  completedCount: number;
}

export function computeProcessTimelineState(
  progress: number,
  totalSteps = 4
): ProcessTimelineState {
  const safeTotal = Math.max(1, totalSteps);
  const clamped = Number(Math.max(0, Math.min(1, progress)).toFixed(4));
  const maxIndex = Math.max(1, safeTotal - 1);
  const activeStepIndex = Math.min(
    safeTotal - 1,
    Math.floor(clamped * maxIndex + 0.12)
  );

  return {
    clampedProgress: clamped,
    lineProgress: clamped,
    activeStepIndex,
    completedCount: activeStepIndex,
  };
}

export interface ProcessBulbState {
  clampedProgress: number;
  activeStageIndex: number;
  filamentGlow: number;
  coreIllumination: number;
  haloOpacity: number;
  raysOpacity: number;
  particlesOpacity: number;
  pulseTravel: number;
}

export function computeProcessBulbState(progress: number): ProcessBulbState {
  const clamped = Number(Math.max(0, Math.min(1, progress)).toFixed(4));
  const clamp01 = (v: number) => Number(Math.max(0, Math.min(1, v)).toFixed(3));

  let activeStageIndex = 0;
  if (clamped >= 0.78) {
    activeStageIndex = 3;
  } else if (clamped >= 0.48) {
    activeStageIndex = 2;
  } else if (clamped >= 0.2) {
    activeStageIndex = 1;
  }

  // Stage 01 (0 - 0.18): Switched OFF (0). Smooth ramp through Stages 02 -> 04.
  const filamentGlow =
    clamped <= 0.18 ? 0 : clamp01((clamped - 0.18) / 0.74);

  // Blue-white glass fill ramps softly in Stage 02 and expands strongly in Stage 03-04
  const coreIllumination =
    clamped <= 0.26 ? 0 : clamp01((clamped - 0.26) / 0.7);

  // Soft electric-blue ambient halo
  const haloOpacity =
    clamped <= 0.22 ? 0 : clamp01((clamped - 0.22) / 0.74);

  // Restrained electric-blue rays emerge cleanly toward Launch (Stage 03 -> 04)
  const raysOpacity =
    clamped <= 0.62 ? 0 : clamp01((clamped - 0.62) / 0.36);

  // Subtle rotating blue light particles
  const particlesOpacity =
    clamped <= 0.3 ? 0 : clamp01((clamped - 0.3) / 0.65);

  // Blue light pulse traveling up the stem into filament during Stage 02 — Design
  const pulseTravel =
    clamped <= 0.18 || clamped >= 0.56
      ? 0
      : clamp01((clamped - 0.18) / 0.34);

  return {
    clampedProgress: clamped,
    activeStageIndex,
    filamentGlow,
    coreIllumination,
    haloOpacity,
    raysOpacity,
    particlesOpacity,
    pulseTravel,
  };
}

export function computeProjectSwipeProgress(
  startIndex: number,
  dragDeltaPx: number,
  stridePx: number,
  totalProjects: number
): number {
  const maxIndex = Math.max(0, totalProjects - 1);
  const safeStride = Math.max(120, stridePx);
  const raw = startIndex - dragDeltaPx / safeStride;

  if (raw < 0) {
    const overshoot = -raw;
    const damped = (overshoot * 0.32) / (1 + overshoot * 0.55);
    return Number((-Math.min(0.35, damped)).toFixed(4));
  }

  if (raw > maxIndex) {
    const overshoot = raw - maxIndex;
    const damped = (overshoot * 0.32) / (1 + overshoot * 0.55);
    return Number((maxIndex + Math.min(0.35, damped)).toFixed(4));
  }

  return Number(raw.toFixed(4));
}

export function resolveProjectSwipeTarget(
  startIndex: number,
  dragDeltaPx: number,
  velocityPxPerMs: number,
  stridePx: number,
  totalProjects: number
): number {
  const maxIndex = Math.max(0, totalProjects - 1);
  const safeStart = Math.max(0, Math.min(maxIndex, Math.round(startIndex)));
  const safeStride = Math.max(120, stridePx);

  const absDrag = Math.abs(dragDeltaPx);
  const absVel = Math.abs(velocityPxPerMs);
  const distanceThreshold = Math.min(44, safeStride * 0.17);
  const velocityThreshold = 0.3;

  // Ignore tiny accidental horizontal jitter unless it's a deliberate fast flick
  if (absDrag < distanceThreshold && (absVel < velocityThreshold || absDrag < 18)) {
    return safeStart;
  }

  // Combine actual drag distance with velocity momentum projection
  const momentumPx = absVel >= 0.22 ? velocityPxPerMs * 165 : 0;
  const projectedPx = dragDeltaPx + momentumPx;
  const rawDeltaCards = -projectedPx / safeStride;

  // Guarantee at least 1 card step in the swipe direction once threshold is crossed
  let stepDelta = Math.round(rawDeltaCards);
  if (stepDelta === 0) {
    const dir = projectedPx < 0 ? 1 : -1;
    stepDelta = dir;
  }

  // Cap single-swipe jump to 2 cards so fast flicks feel controlled and predictable
  const boundedDelta = Math.max(-2, Math.min(2, stepDelta));
  return Math.max(0, Math.min(maxIndex, safeStart + boundedDelta));
}

