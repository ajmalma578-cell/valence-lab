import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers,
  LayoutGrid,
  Monitor,
  Smartphone,
} from 'lucide-react';
import {
  DEMO_PROJECTS_DATA,
  ProjectDemoItem,
  SERVICES_DATA,
  ServiceItem,
  VALENCE_INSTAGRAM_DM_URL,
} from '../data/valenceData';
import { AppRoute, routeToHash } from '../utils/router';
import { SubpageHeader } from '../components/SubpageHeader';

interface ProjectsPageProps {
  onNavigate: (sectionId: string) => void;
  onNavigateRoute: (route: AppRoute) => void;
  onSelectServiceDetail: (service: ServiceItem) => void;
  onPrefillService?: (serviceTitle: string) => void;
}

type ArchiveFilter =
  | 'all'
  | 'live'
  | 'Business Website'
  | 'ERP Dashboard'
  | 'E-commerce Website'
  | 'Personal Portfolio';

interface LiveLaunchItem {
  id: 'herbunic' | 'leapx';
  number: string;
  name: string;
  discipline: string;
  filterKey: 'E-commerce Website' | 'Business Website';
  serviceId: string;
  href: string;
  tagline: string;
  description: string;
  highlights: readonly string[];
}

const LIVE_LAUNCHES: readonly LiveLaunchItem[] = [
  {
    id: 'herbunic',
    number: '01',
    name: 'herbunic',
    discipline: 'Botanical E-Commerce',
    filterKey: 'E-commerce Website',
    serviceId: 'ecommerce',
    href: 'https://herbunic.com',
    tagline: 'Rooted in Pure Herbal Rituals.',
    description:
      'Direct-to-consumer storefront crafted for botanical hair care formulations, pairing warm editorial restraint with mobile-first product discovery and rapid checkout.',
    highlights: [
      'Editorial product discovery & ritual framing',
      'Streamlined mobile shopping & bag flow',
      'Clean typography balanced with natural tones',
    ],
  },
  {
    id: 'leapx',
    number: '02',
    name: 'leapx',
    discipline: 'Digital Growth Studio',
    filterKey: 'Business Website',
    serviceId: 'business-websites',
    href: 'https://leapx.studio',
    tagline: 'Build Faster. Scale Smarter.',
    description:
      'High-contrast corporate flagship and lead architecture designed for a growth studio, emphasizing conversion clarity, rapid scanability, and bold geometric hierarchy.',
    highlights: [
      'Structured proposition-to-inquiry narrative flow',
      'High-contrast electric-blue action hierarchy',
      'Responsive grid calibrated across all viewports',
    ],
  },
] as const;

const FILTER_TABS: readonly { id: ArchiveFilter; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'live', label: 'Live Launches' },
  { id: 'Business Website', label: 'Business Websites' },
  { id: 'E-commerce Website', label: 'E-Commerce' },
  { id: 'ERP Dashboard', label: 'ERP Systems' },
  { id: 'Personal Portfolio', label: 'Portfolios' },
];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onNavigateRoute,
  onSelectServiceDetail,
  onPrefillService,
}) => {
  const [activeFilter, setActiveFilter] = useState<ArchiveFilter>('all');
  const [selectedDemoId, setSelectedDemoId] = useState<string>(
    DEMO_PROJECTS_DATA[0].id
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleLiveLaunches = LIVE_LAUNCHES.filter((item) => {
    if (activeFilter === 'all' || activeFilter === 'live') return true;
    return item.filterKey === activeFilter;
  });

  const visibleDemos = DEMO_PROJECTS_DATA.filter((item) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'live') return false;
    return item.category === activeFilter;
  });

  const activeDemo: ProjectDemoItem =
    visibleDemos.find((d) => d.id === selectedDemoId) ??
    visibleDemos[0] ??
    DEMO_PROJECTS_DATA[0];

  const handleRequestSimilar = (serviceId: string) => {
    const matched = SERVICES_DATA.find((s) => s.id === serviceId);
    if (matched && onPrefillService) {
      onPrefillService(matched.title);
      return;
    }
    onNavigateRoute({ page: 'contact' });
  };

  return (
    <div className="bg-[#FAF9F8]">
      <SubpageHeader
        breadcrumbs={[
          { label: 'Home', route: { page: 'home' } },
          { label: 'Projects' },
        ]}
        onNavigateRoute={onNavigateRoute}
      />

      {/* 1. Editorial Exhibition Masthead + Working Filter Bar */}
      <section className="pt-12 pb-10 md:pt-16 md:pb-12 border-b border-[#EAEAEA] bg-[#FAF9F8]">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1557F5]">
                <span>VALENCE LAB Exhibition Archive</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">
                  {LIVE_LAUNCHES.length} Live Launches · {DEMO_PROJECTS_DATA.length}{' '}
                  Reference Architectures
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] leading-[1.06] headline-balance">
                Selected launches &amp; engineered prototypes.
              </h1>

              <p className="text-base sm:text-lg text-[#111111]/72 leading-relaxed max-w-2xl">
                Explore live client launches alongside our interactive architectural
                blueprints across corporate web, e-commerce, custom ERP consoles, and
                personal portfolios.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={VALENCE_INSTAGRAM_DM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1557F5] text-white text-xs font-bold tracking-wide hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Commission a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Interactive Segmented Category Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1557F5] text-white'
                      : 'bg-white border border-[#EAEAEA] text-[#111111]/70 hover:border-[#1557F5] hover:text-[#1557F5]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Flagship Live Launches (2-Column Editorial Exhibition Spread) */}
      {visibleLiveLaunches.length > 0 && (
        <section className="py-14 md:py-18 bg-white border-b border-[#EAEAEA]">
          <div className="max-w-7xl mx-auto px-6 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#1557F5]">
                  01. Live Production Launches
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
                  Shipped client sites live on the web.
                </h2>
              </div>
              <p className="text-xs text-[#111111]/55">
                Click any launch to open the live production site
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {visibleLiveLaunches.map((launch) => (
                <article
                  key={launch.id}
                  className="group border border-[#EAEAEA] bg-[#FAF9F8] flex flex-col justify-between overflow-hidden hover:border-[#1557F5] transition-colors"
                >
                  {/* Architectural Browser Stage — Unified VALENCE LAB Theme */}
                  <div className="p-6 sm:p-8 border-b border-[#EAEAEA] min-h-[240px] flex flex-col justify-between bg-[#FAF9F8] text-[#111111]">
                    <div className="flex items-center justify-between text-xs pb-4 border-b border-[#EAEAEA]">
                      <span className="font-display font-extrabold tracking-tight text-sm text-[#111111]">
                        {launch.name}
                      </span>
                      <span className="font-mono-num text-[#111111]/60">
                        {launch.href.replace('https://', '')}
                      </span>
                    </div>

                    <div className="py-6 space-y-2.5 max-w-md">
                      <p className="text-xs font-semibold text-[#1557F5]">
                        {launch.discipline}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-[1.1] tracking-tight text-[#111111]">
                        {launch.tagline}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#EAEAEA] text-xs">
                      <span className="text-[#111111]/60 font-mono-num">
                        Live Production · {launch.number}
                      </span>
                      <a
                        href={launch.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-bold text-[#1557F5] hover:text-[#111111] transition-colors"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Case Summary */}
                  <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between bg-white">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-xs text-[#111111]/55">
                        <span className="font-mono-num font-bold text-[#1557F5]">
                          {launch.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{launch.discipline}</span>
                      </div>

                      <p className="text-sm text-[#111111]/75 leading-relaxed">
                        {launch.description}
                      </p>

                      <ul className="space-y-2 pt-2 border-t border-[#EAEAEA]">
                        {launch.highlights.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#111111]/85"
                          >
                            <Check className="w-4 h-4 text-[#1557F5] mt-0.5 shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-5 border-t border-[#EAEAEA] flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={launch.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 bg-[#1557F5] text-white text-xs font-bold tracking-wide hover:bg-[#111111] transition-colors whitespace-nowrap"
                      >
                        <span>Open {launch.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleRequestSimilar(launch.serviceId)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1557F5] hover:text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Build Similar</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. Interactive Reference Architecture Gallery + Live Spec Inspector */}
      {visibleDemos.length > 0 && (
        <section className="py-16 md:py-24 bg-[#FAF9F8]">
          <div className="max-w-7xl mx-auto px-6 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs font-semibold text-[#1557F5]">
                  02. Interactive Reference Architectures
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
                  Select a prototype to inspect its technical system specs.
                </h2>
              </div>
              <p className="text-xs font-mono-num text-[#111111]/55">
                Showing {visibleDemos.length} of {DEMO_PROJECTS_DATA.length} blueprints
              </p>
            </div>

            {/* Prototype Thumbnail Selector Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {visibleDemos.map((demo, idx) => {
                const isSelected = demo.id === activeDemo.id;
                const hasImgErr = Boolean(failedImages[demo.id]);
                return (
                  <button
                    key={demo.id}
                    type="button"
                    onClick={() => setSelectedDemoId(demo.id)}
                    aria-pressed={isSelected}
                    className={`group text-left bg-white border transition-colors flex flex-col overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557F5] ${
                      isSelected
                        ? 'border-[#1557F5] ring-1 ring-[#1557F5]'
                        : 'border-[#EAEAEA] hover:border-[#111111]'
                    }`}
                  >
                    <div className="aspect-4/3 w-full bg-[#FAF9F8] border-b border-[#EAEAEA] overflow-hidden relative">
                      {!hasImgErr ? (
                        <img
                          src={demo.imagePath}
                          alt={demo.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [demo.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center gap-2">
                          <Layers className="w-6 h-6 text-[#1557F5]" />
                          <span className="text-xs font-bold text-[#111111]">
                            {demo.category}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-[11px] font-medium text-[#111111]/55">
                          <span className="font-mono-num font-bold text-[#1557F5]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{demo.category}</span>
                        </div>
                        <h3 className="font-display text-base font-extrabold text-[#111111] leading-snug">
                          {demo.title}
                        </h3>
                      </div>

                      <div className="pt-3 text-xs font-bold text-[#1557F5] flex items-center justify-between">
                        <span>{isSelected ? 'Inspecting Spec' : 'Inspect Blueprint'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Blueprint Deep-Dive Panel */}
            <div className="bg-white border border-[#EAEAEA] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
              <div className="lg:col-span-5 bg-[#FAF9F8] border-b lg:border-b-0 lg:border-r border-[#EAEAEA] p-6 sm:p-8 flex items-center justify-center">
                {!failedImages[activeDemo.id] ? (
                  <img
                    src={activeDemo.imagePath}
                    alt={`${activeDemo.title} architectural showcase`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [activeDemo.id]: true,
                      }))
                    }
                    className="w-full h-auto max-h-[340px] object-cover border border-[#EAEAEA]"
                  />
                ) : (
                  <div className="w-full aspect-4/3 bg-white border border-[#EAEAEA] flex flex-col items-center justify-center gap-2 p-6 text-center">
                    <Layers className="w-8 h-8 text-[#1557F5]" />
                    <span className="font-display text-sm font-bold text-[#111111]">
                      {activeDemo.title}
                    </span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10 space-y-7 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#1557F5]">
                    <span>{activeDemo.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#111111]/60 font-normal">
                      {activeDemo.architectureStack}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                    {activeDemo.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed">
                    {activeDemo.summary}
                  </p>
                </div>

                {/* Spec Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 py-5 border-y border-[#EAEAEA]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111111]/55">
                      <LayoutGrid className="w-3.5 h-3.5 text-[#1557F5]" />
                      <span>Layout System</span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#111111]">
                      {activeDemo.interactiveSpecs.layoutSystem}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111111]/55">
                      <Monitor className="w-3.5 h-3.5 text-[#1557F5]" />
                      <span>Primary Flow</span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#111111]">
                      {activeDemo.interactiveSpecs.primaryFlow}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111111]/55">
                      <Smartphone className="w-3.5 h-3.5 text-[#1557F5]" />
                      <span>Responsive Target</span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#111111]">
                      {activeDemo.interactiveSpecs.responsiveTarget}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-semibold text-[#111111]/55">
                    Key System Modules
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {activeDemo.keyModules.map((mod) => (
                      <li
                        key={mod}
                        className="bg-[#FAF9F8] border border-[#EAEAEA] px-4 py-3 text-xs font-medium text-[#111111]/85"
                      >
                        {mod}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => handleRequestSimilar(activeDemo.serviceId)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1557F5] text-white text-xs font-bold tracking-wide hover:bg-[#111111] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Build Something Similar</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {(() => {
                    const matchedService = SERVICES_DATA.find(
                      (s) => s.id === activeDemo.serviceId
                    );
                    if (!matchedService) return null;
                    return (
                      <a
                        href={routeToHash({
                          page: 'service-detail',
                          serviceId: matchedService.id,
                        })}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectServiceDetail(matchedService);
                        }}
                        className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#111111] text-[#111111] text-xs font-bold tracking-wide hover:border-[#1557F5] hover:text-[#1557F5] transition-colors whitespace-nowrap"
                      >
                        <span>Explore {matchedService.shortTitle}</span>
                      </a>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Capabilities Cross-Navigation Strip */}
      <section className="py-14 border-t border-[#EAEAEA] bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#111111]">
              Explore capabilities by service discipline
            </h2>
            <a
              href={routeToHash({ page: 'services' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute({ page: 'services' });
              }}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#1557F5] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Full Services Directory</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#EAEAEA]">
            {SERVICES_DATA.map((service) => (
              <a
                key={service.id}
                href={routeToHash({
                  page: 'service-detail',
                  serviceId: service.id,
                })}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectServiceDetail(service);
                }}
                className="group bg-[#FAF9F8] hover:bg-white border-r border-b border-[#EAEAEA] p-5 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-1.5">
                  <span className="font-mono-num text-xs font-bold text-[#1557F5]">
                    {service.number}
                  </span>
                  <h3 className="font-display text-base font-extrabold text-[#111111] group-hover:text-[#1557F5] transition-colors">
                    {service.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111111]/60 group-hover:text-[#1557F5] transition-colors">
                  <span>Inspect</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
