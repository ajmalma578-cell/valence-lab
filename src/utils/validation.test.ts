import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateContactForm,
  formatInstagramBriefMessage,
  buildInstagramDmUrl,
  filterDemoProjects,
  calculateCardTilt,
  shouldEnableInteractive3D,
  computeParallaxOffset,
  computeServicesStageState,
  computeSwipeFeedback,
  computeCardHoverFeedback,
  computeProjectColumnParallax,
  computeProcessTimelineState,
  computeProcessBulbState,
  computeProjectSwipeProgress,
  resolveProjectSwipeTarget,
} from './validation';
import { DEMO_PROJECTS_DATA, VALENCE_INSTAGRAM_DM_URL } from '../data/valenceData';

test('validateContactForm rejects empty fields with clear messages', () => {
  const result = validateContactForm({
    name: ' ',
    email: '',
    phone: '',
    service: '',
    description: '',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.service);
  assert.ok(result.errors.description);
});

test('validateContactForm rejects malformed email, short phone, and short description', () => {
  const result = validateContactForm({
    name: 'Alex Reed',
    email: 'alex@invalid',
    phone: '123',
    service: 'Business Websites',
    description: 'Too short',
  });

  assert.equal(result.isValid, false);
  assert.equal(result.errors.name, undefined);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.description);
});

test('validateContactForm passes valid input and trims whitespace', () => {
  const result = validateContactForm({
    name: '  Priya Sharma  ',
    email: '  priya@valencelab.example  ',
    phone: '+1 (555) 234-5678',
    service: 'Customised ERP',
    description: 'We need a custom workflow and resource allocation ERP dashboard for our operations team.',
  });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.sanitized.name, 'Priya Sharma');
  assert.equal(result.sanitized.email, 'priya@valencelab.example');
});

test('buildInstagramDmUrl encodes all filled project brief fields into the Instagram DM link', () => {
  const input = {
    name: 'Alex Morgan',
    email: 'alex@studio.io',
    phone: '+1 555 010 2020',
    service: 'E-commerce',
    description: 'Looking to launch a fast modern storefront with product filters.',
  };

  const formatted = formatInstagramBriefMessage(input);
  assert.ok(formatted.includes('Name: Alex Morgan'));
  assert.ok(formatted.includes('Email: alex@studio.io'));
  assert.ok(formatted.includes('Phone: +1 555 010 2020'));
  assert.ok(formatted.includes('Service: E-commerce'));
  assert.ok(formatted.includes('Project Details: Looking to launch a fast modern storefront'));

  const url = buildInstagramDmUrl(VALENCE_INSTAGRAM_DM_URL, input);
  assert.ok(url.startsWith(`${VALENCE_INSTAGRAM_DM_URL}?text=`));
  assert.equal(
    decodeURIComponent(url.slice(`${VALENCE_INSTAGRAM_DM_URL}?text=`.length)),
    formatted
  );
});

test('filterDemoProjects returns all items for All Categories and filters accurately by category', () => {
  const all = filterDemoProjects(DEMO_PROJECTS_DATA, 'All Categories');
  assert.equal(all.length, 4);

  const erpOnly = filterDemoProjects(DEMO_PROJECTS_DATA, 'ERP Dashboard');
  assert.equal(erpOnly.length, 1);
  assert.equal(erpOnly[0].id, 'demo-erp-console');
});

test('calculateCardTilt returns bounded 3D tilt angles from cursor coordinates', () => {
  const rect = { left: 100, top: 100, width: 200, height: 200 };
  const centerTilt = calculateCardTilt(200, 200, rect, 6);
  assert.equal(centerTilt.rotateX, 0);
  assert.equal(centerTilt.rotateY, 0);

  const topLeftTilt = calculateCardTilt(100, 100, rect, 6);
  assert.equal(topLeftTilt.rotateX, 6);
  assert.equal(topLeftTilt.rotateY, -6);
});

test('shouldEnableInteractive3D disables pointer tilt on touch devices or reduced motion', () => {
  assert.equal(shouldEnableInteractive3D(true, false), true);
  assert.equal(shouldEnableInteractive3D(false, false), false);
  assert.equal(shouldEnableInteractive3D(true, true), false);
  assert.equal(shouldEnableInteractive3D(false, true), false);
});

test('computeParallaxOffset clamps progress and returns symmetric offsets', () => {
  assert.equal(computeParallaxOffset(0, 20), -20);
  assert.equal(computeParallaxOffset(0.5, 20), 0);
  assert.equal(computeParallaxOffset(1, 20), 20);
  assert.equal(computeParallaxOffset(2.5, 20), 20);
});

test('computeServicesStageState keeps cat centered and transitions all 4 service steps cleanly', () => {
  const step1 = computeServicesStageState(0, 4);
  assert.equal(step1.activeIndex, 0);
  assert.equal(step1.catPose.translateX, 0);
  assert.equal(step1.cards[0].opacity, 1);
  assert.equal(step1.cards[0].translateX, 0);
  assert.equal(step1.cards[1].opacity, 0);

  const step2 = computeServicesStageState(1 / 3, 4);
  assert.equal(step2.activeIndex, 1);
  assert.equal(step2.catPose.translateX, 0);
  assert.equal(step2.cards[1].opacity, 1);
  assert.equal(step2.cards[1].isActive, true);
  assert.notEqual(step2.catPose.handOffsetY, step1.catPose.handOffsetY);

  const step3 = computeServicesStageState(2 / 3, 4);
  assert.equal(step3.activeIndex, 2);
  assert.equal(step3.catPose.translateX, 0);
  assert.equal(step3.cards[2].opacity, 1);

  const step4 = computeServicesStageState(1, 4);
  assert.equal(step4.activeIndex, 3);
  assert.equal(step4.catPose.translateX, 0);
  assert.equal(step4.cards[3].opacity, 1);
  assert.equal(step4.cards[3].translateX, 0);
});

test('computeServicesStageState provides continuous mobile scroll animation across steps', () => {
  const at15 = computeServicesStageState(0.15, 4);
  assert.equal(at15.activeIndex, 0);
  assert.ok(at15.cards[0].opacity > 0.3);

  const at50 = computeServicesStageState(0.5, 4);
  assert.equal(at50.activeIndex, 2);
  assert.ok(at50.cards[1].opacity > 0.2);
  assert.ok(at50.cards[2].opacity > 0.2);

  const at85 = computeServicesStageState(0.85, 4);
  assert.equal(at85.activeIndex, 3);
  assert.ok(at85.cards[3].opacity > 0.3);
});

test('computeServicesStageState transitions cleanly across all 5 services including SEO Services', () => {
  const step5 = computeServicesStageState(1, 5);
  assert.equal(step5.activeIndex, 4);
  assert.equal(step5.cards.length, 5);
  assert.equal(step5.cards[4].opacity, 1);
  assert.equal(step5.cards[4].isActive, true);
  assert.equal(step5.catPose.gestureLabel, '05 — SEO SERVICES');
});

test('computeSwipeFeedback returns neutral transform at zero drag', () => {
  const result = computeSwipeFeedback(0);
  assert.equal(result.cardTranslateX, 0);
  assert.equal(result.cardRotateZ, 0);
  assert.equal(result.catRotateY, 0);
  assert.equal(result.catRotateZ, 0);
  assert.equal(result.catTranslateX, 0);
  assert.equal(result.isThresholdMet, false);
  assert.equal(result.targetStepDelta, 0);
  assert.equal(result.shadowOpacity, 1);
});

test('computeSwipeFeedback calculates responsive cat and card feedback on left swipe (next step)', () => {
  const result = computeSwipeFeedback(-60);
  assert.equal(result.cardTranslateX, -60);
  assert.ok(result.cardRotateZ < 0);
  assert.ok(result.catRotateY > 0); // Cat turns toward dragged card
  assert.ok(result.catRotateZ < 0); // Cat leans with movement
  assert.equal(result.isThresholdMet, true);
  assert.equal(result.targetStepDelta, 1); // Advances to next service
});

test('computeSwipeFeedback calculates responsive cat and card feedback on right swipe (previous step)', () => {
  const result = computeSwipeFeedback(60);
  assert.equal(result.cardTranslateX, 60);
  assert.ok(result.cardRotateZ > 0);
  assert.ok(result.catRotateY < 0);
  assert.ok(result.catRotateZ > 0);
  assert.equal(result.isThresholdMet, true);
  assert.equal(result.targetStepDelta, -1); // Goes to previous service
});

test('computeSwipeFeedback does not trigger step change below threshold', () => {
  const result = computeSwipeFeedback(-25);
  assert.equal(result.isThresholdMet, false);
  assert.equal(result.targetStepDelta, 0);
});

test('computeCardHoverFeedback returns default neutral state when not hovered', () => {
  const result = computeCardHoverFeedback(false);
  assert.equal(result.isHovered, false);
  assert.equal(result.cardScale, 1);
  assert.equal(result.cardLiftY, 0);
  assert.equal(result.catLookRotateX, 0);
  assert.equal(result.catLookRotateY, 0);
});

test('computeCardHoverFeedback applies card pop-up scale and rotates cat head toward card on hover', () => {
  const result = computeCardHoverFeedback(true, 0, 0);
  assert.equal(result.isHovered, true);
  assert.equal(result.cardScale, 1.045);
  assert.equal(result.cardLiftY, -6);
  assert.equal(result.catLookRotateX, 3.2); // Head rotates down toward card
  assert.equal(result.catLookRotateY, 0);
});

test('computeCardHoverFeedback rotates cat head toward cursor across card', () => {
  const lookRight = computeCardHoverFeedback(true, 0.4, 0);
  assert.ok(lookRight.catLookRotateY > 0);
  assert.ok(lookRight.cardTiltY > 0);

  const lookLeft = computeCardHoverFeedback(true, -0.4, 0);
  assert.ok(lookLeft.catLookRotateY < 0);
  assert.ok(lookLeft.cardTiltY < 0);
});

test('computeProjectColumnParallax calculates symmetric opposite offsets for dual columns', () => {
  const center = computeProjectColumnParallax(0.5, 20);
  assert.equal(center.col1Offset, 0);
  assert.equal(center.col2Offset, 0);
  assert.equal(center.bgOffset, 0);

  const top = computeProjectColumnParallax(0, 20);
  assert.equal(top.col1Offset, 20);
  assert.equal(top.col2Offset, -20);
  assert.equal(top.bgOffset, -30);

  const bottom = computeProjectColumnParallax(1, 20);
  assert.equal(bottom.col1Offset, -20);
  assert.equal(bottom.col2Offset, 20);
  assert.equal(bottom.bgOffset, 30);
});

test('computeProcessTimelineState activates stages 01 to 04 sequentially with scroll progress', () => {
  const s0 = computeProcessTimelineState(0, 4);
  assert.equal(s0.activeStepIndex, 0);
  assert.equal(s0.completedCount, 0);
  assert.equal(s0.lineProgress, 0);

  const s1 = computeProcessTimelineState(0.34, 4);
  assert.equal(s1.activeStepIndex, 1);
  assert.equal(s1.completedCount, 1);

  const s2 = computeProcessTimelineState(0.67, 4);
  assert.equal(s2.activeStepIndex, 2);
  assert.equal(s2.completedCount, 2);

  const s3 = computeProcessTimelineState(1, 4);
  assert.equal(s3.activeStepIndex, 3);
  assert.equal(s3.completedCount, 3);
  assert.equal(s3.lineProgress, 1);

  const clamped = computeProcessTimelineState(1.5, 4);
  assert.equal(clamped.lineProgress, 1);
  assert.equal(clamped.activeStepIndex, 3);
});

test('computeProcessBulbState starts OFF at Discover and progressively illuminates through Design, Develop, and Launch', () => {
  const discover = computeProcessBulbState(0.05);
  assert.equal(discover.activeStageIndex, 0);
  assert.equal(discover.filamentGlow, 0);
  assert.equal(discover.haloOpacity, 0);
  assert.equal(discover.raysOpacity, 0);

  const design = computeProcessBulbState(0.32);
  assert.equal(design.activeStageIndex, 1);
  assert.ok(design.filamentGlow > 0 && design.filamentGlow < 0.5);
  assert.ok(design.pulseTravel > 0);
  assert.equal(design.raysOpacity, 0);

  const develop = computeProcessBulbState(0.64);
  assert.equal(develop.activeStageIndex, 2);
  assert.ok(develop.filamentGlow > design.filamentGlow);
  assert.ok(develop.coreIllumination > design.coreIllumination);
  assert.ok(develop.particlesOpacity > 0);

  const launch = computeProcessBulbState(0.98);
  assert.equal(launch.activeStageIndex, 3);
  assert.equal(launch.filamentGlow, 1);
  assert.equal(launch.coreIllumination, 1);
  assert.equal(launch.haloOpacity, 1);
  assert.equal(launch.raysOpacity, 1);
});

test('computeProjectSwipeProgress interpolates continuously across cards and applies rubber-band damping at edges', () => {
  // Swiping left by half a stride from card 0 moves halfway to card 1
  const halfNext = computeProjectSwipeProgress(0, -120, 240, 5);
  assert.equal(halfNext, 0.5);

  // Pulling right past card 0 applies bounded elastic resistance
  const leftEdge = computeProjectSwipeProgress(0, 180, 240, 5);
  assert.ok(leftEdge < 0 && leftEdge >= -0.35);

  // Pulling left past last card (index 4) applies bounded elastic resistance
  const rightEdge = computeProjectSwipeProgress(4, -180, 240, 5);
  assert.ok(rightEdge > 4 && rightEdge <= 4.35);
});

test('resolveProjectSwipeTarget supports short fast flicks, multi-card drags, and boundary clamping', () => {
  // Small accidental touch jitter returns to start card
  assert.equal(resolveProjectSwipeTarget(1, -12, -0.05, 240, 5), 1);

  // Quick left flick (short distance, high velocity) advances cleanly to next card
  assert.equal(resolveProjectSwipeTarget(0, -26, -0.58, 240, 5), 1);

  // Quick right flick moves to previous card
  assert.equal(resolveProjectSwipeTarget(2, 28, 0.62, 240, 5), 1);

  // Strong continuous drag glides across up to 2 cards cleanly
  assert.equal(resolveProjectSwipeTarget(0, -390, -0.35, 240, 5), 2);

  // Boundary clamping prevents out-of-range indices
  assert.equal(resolveProjectSwipeTarget(0, 140, 0.8, 240, 5), 0);
  assert.equal(resolveProjectSwipeTarget(4, -220, -1.2, 240, 5), 4);
});

