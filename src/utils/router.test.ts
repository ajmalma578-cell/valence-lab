import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseHashToRoute,
  routeToHash,
  getActiveNavSection,
  getRouteTitle,
  getAdjacentServices,
} from './router';
import { SERVICES_DATA } from '../data/valenceData';

test('parseHashToRoute resolves empty and #home hashes to home', () => {
  assert.deepEqual(parseHashToRoute(''), { page: 'home' });
  assert.deepEqual(parseHashToRoute('#'), { page: 'home' });
  assert.deepEqual(parseHashToRoute('#home'), { page: 'home' });
  assert.deepEqual(parseHashToRoute('#/home/'), { page: 'home' });
});

test('parseHashToRoute resolves top-level subpages', () => {
  assert.deepEqual(parseHashToRoute('#about'), { page: 'about' });
  assert.deepEqual(parseHashToRoute('#services'), { page: 'services' });
  assert.deepEqual(parseHashToRoute('#projects'), { page: 'projects' });
  assert.deepEqual(parseHashToRoute('#process'), { page: 'process' });
  assert.deepEqual(parseHashToRoute('#contact'), { page: 'contact' });
});

test('parseHashToRoute resolves every valid service detail route', () => {
  for (const service of SERVICES_DATA) {
    assert.deepEqual(parseHashToRoute(`#services/${service.id}`), {
      page: 'service-detail',
      serviceId: service.id,
    });
  }
});

test('parseHashToRoute falls back gracefully on invalid service id or unknown hash', () => {
  assert.deepEqual(parseHashToRoute('#services/nonexistent-service'), {
    page: 'services',
  });
  assert.deepEqual(parseHashToRoute('#unknown-route'), { page: 'home' });
});

test('routeToHash formats routes canonically', () => {
  assert.equal(routeToHash({ page: 'home' }), '#home');
  assert.equal(routeToHash({ page: 'about' }), '#about');
  assert.equal(routeToHash({ page: 'services' }), '#services');
  assert.equal(
    routeToHash({ page: 'service-detail', serviceId: 'customised-erp' }),
    '#services/customised-erp'
  );
  assert.equal(routeToHash({ page: 'projects' }), '#projects');
  assert.equal(routeToHash({ page: 'process' }), '#process');
  assert.equal(routeToHash({ page: 'contact' }), '#contact');
});

test('getActiveNavSection maps service-detail to services', () => {
  assert.equal(
    getActiveNavSection({ page: 'service-detail', serviceId: 'seo-services' }),
    'services'
  );
  assert.equal(getActiveNavSection({ page: 'about' }), 'about');
  assert.equal(getActiveNavSection({ page: 'contact' }), 'contact');
});

test('getRouteTitle returns descriptive titles per subpage', () => {
  assert.equal(
    getRouteTitle({ page: 'service-detail', serviceId: 'ecommerce' }),
    'E-commerce — Services | VALENCE LAB'
  );
  assert.equal(getRouteTitle({ page: 'about' }), 'About | VALENCE LAB');
  assert.equal(getRouteTitle({ page: 'process' }), 'Our Process | VALENCE LAB');
});

test('getAdjacentServices wraps around cleanly at boundaries', () => {
  const firstId = SERVICES_DATA[0].id;
  const lastId = SERVICES_DATA[SERVICES_DATA.length - 1].id;

  const fromFirst = getAdjacentServices(firstId);
  assert.equal(fromFirst.previous.id, lastId);
  assert.equal(fromFirst.next.id, SERVICES_DATA[1].id);

  const fromLast = getAdjacentServices(lastId);
  assert.equal(fromLast.previous.id, SERVICES_DATA[SERVICES_DATA.length - 2].id);
  assert.equal(fromLast.next.id, firstId);
});
