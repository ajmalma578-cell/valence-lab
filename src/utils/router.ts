import { SERVICES_DATA, ServiceItem } from '../data/valenceData';

export type AppRoute =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'services' }
  | { page: 'service-detail'; serviceId: string }
  | { page: 'projects' }
  | { page: 'process' }
  | { page: 'contact' };

export type TopLevelSectionId =
  | 'home'
  | 'about'
  | 'services'
  | 'projects'
  | 'process'
  | 'contact';

export function findServiceById(serviceId: string): ServiceItem | undefined {
  return SERVICES_DATA.find((service) => service.id === serviceId);
}

/**
 * Parses a URL hash (e.g. "#services/business-websites", "#/about", "")
 * into a strongly typed AppRoute.
 */
export function parseHashToRoute(rawHash: string): AppRoute {
  const cleaned = rawHash
    .trim()
    .replace(/^#/, '')
    .replace(/^\/+/, '')
    .replace(/\/+$/, '')
    .toLowerCase();

  if (!cleaned || cleaned === 'home') {
    return { page: 'home' };
  }

  if (cleaned === 'about') {
    return { page: 'about' };
  }

  if (cleaned === 'services') {
    return { page: 'services' };
  }

  if (cleaned.startsWith('services/')) {
    const serviceId = cleaned.slice('services/'.length).trim();
    if (serviceId && findServiceById(serviceId)) {
      return { page: 'service-detail', serviceId };
    }
    return { page: 'services' };
  }

  if (cleaned === 'projects') {
    return { page: 'projects' };
  }

  if (cleaned === 'process') {
    return { page: 'process' };
  }

  if (cleaned === 'contact') {
    return { page: 'contact' };
  }

  return { page: 'home' };
}

/**
 * Formats an AppRoute into a canonical URL hash string.
 */
export function routeToHash(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#home';
    case 'about':
      return '#about';
    case 'services':
      return '#services';
    case 'service-detail':
      return `#services/${route.serviceId}`;
    case 'projects':
      return '#projects';
    case 'process':
      return '#process';
    case 'contact':
      return '#contact';
  }
}

/**
 * Maps any AppRoute to the active primary navigation link id.
 */
export function getActiveNavSection(route: AppRoute): string {
  if (route.page === 'service-detail') {
    return 'services';
  }
  return route.page;
}

/**
 * Returns the browser document title for the given route.
 */
export function getRouteTitle(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return 'VALENCE LAB — Digital Solutions Studio';
    case 'about':
      return 'About | VALENCE LAB';
    case 'services':
      return 'Services | VALENCE LAB';
    case 'service-detail': {
      const service = findServiceById(route.serviceId);
      return service
        ? `${service.title} — Services | VALENCE LAB`
        : 'Services | VALENCE LAB';
    }
    case 'projects':
      return 'Projects | VALENCE LAB';
    case 'process':
      return 'Our Process | VALENCE LAB';
    case 'contact':
      return 'Contact | VALENCE LAB';
  }
}

/**
 * Returns the adjacent previous and next services for sequential navigation on Service Detail pages.
 */
export function getAdjacentServices(serviceId: string): {
  previous: ServiceItem;
  next: ServiceItem;
} {
  const index = SERVICES_DATA.findIndex((s) => s.id === serviceId);
  const safeIndex = index >= 0 ? index : 0;
  const total = SERVICES_DATA.length;
  return {
    previous: SERVICES_DATA[(safeIndex - 1 + total) % total],
    next: SERVICES_DATA[(safeIndex + 1) % total],
  };
}
