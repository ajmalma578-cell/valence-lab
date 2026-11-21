import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ORBIT_RINGS,
  SOFTWARE_ORBIT_ICONS,
  computeDepthPresentation,
  getResponsiveEcosystemMetrics,
} from './ecosystem3D';

test('SOFTWARE_ORBIT_ICONS defines exactly 8 software icons distributed across 3 tilted orbital rings', () => {
  assert.equal(SOFTWARE_ORBIT_ICONS.length, 8);
  assert.equal(ORBIT_RINGS.length, 3);

  const ids = SOFTWARE_ORBIT_ICONS.map((icon) => icon.id);
  assert.deepEqual(ids, [
    'website',
    'dashboard',
    'ecommerce',
    'mobile',
    'database',
    'cloud',
    'store',
    'automation',
  ]);

  const orbitsUsed = new Set(SOFTWARE_ORBIT_ICONS.map((icon) => icon.orbitIndex));
  assert.equal(orbitsUsed.size, 3);
});

test('getResponsiveEcosystemMetrics scales orbital radius and icon sizes down for tablet and mobile', () => {
  const desktop = getResponsiveEcosystemMetrics(540);
  const tablet = getResponsiveEcosystemMetrics(420);
  const mobile = getResponsiveEcosystemMetrics(330);

  assert.ok(mobile.orbitScale < tablet.orbitScale);
  assert.ok(tablet.orbitScale < desktop.orbitScale);
  assert.ok(mobile.iconSizePx < tablet.iconSizePx);
  assert.ok(tablet.iconSizePx < desktop.iconSizePx);
  assert.ok(mobile.cameraZ > desktop.cameraZ);
});

test('computeDepthPresentation layers front icons above canvas and back icons behind canvas with perspective scaling', () => {
  const back = computeDepthPresentation(-2.4, 2.4);
  const front = computeDepthPresentation(2.4, 2.4);

  assert.ok(back.zIndex < 10);
  assert.ok(front.zIndex >= 20);
  assert.ok(front.scale > back.scale);
  assert.ok(front.opacity > back.opacity);
});
