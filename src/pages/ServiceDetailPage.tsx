import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  Globe,
  Layers,
  Search,
  ShoppingBag,
  UserCheck,
} from 'lucide-react';
import {
  DEMO_PROJECTS_DATA,
  PROCESS_STEPS_DATA,
  SERVICES_DATA,
  ServiceItem,
  VALENCE_INSTAGRAM_DM_URL,
} from '../data/valenceData';
import { AppRoute, getAdjacentServices, routeToHash } from '../utils/router';
import { SubpageHeader } from '../components/SubpageHeader';
import { CtaBannerSection } from '../components/CtaBannerSection';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onNavigate: (sectionId: string) => void;
  onNavigateRoute: (route: AppRoute) => void;
  onSelectServiceDetail: (service: ServiceItem) => void;
  onPrefillService: (serviceTitle: string) => void;
}

const renderServiceIcon = (iconName: ServiceItem['iconName']) => {
  switch (iconName) {
    case 'globe':
      return <Globe className="w-6 h-6" strokeWidth={1.75} />;
    case 'cpu':
      return <Cpu className="w-6 h-6" strokeWidth={1.75} />;
    case 'shopping-bag':
      return <ShoppingBag className="w-6 h-6" strokeWidth={1.75} />;
    case 'user-check':
      return <UserCheck className="w-6 h-6" strokeWidth={1.75} />;
    case 'search':
      return <Search className="w-6 h-6" strokeWidth={1.75} />;
  }
};

const SEO_AUDIT_BLUEPRINT = [
  {
    label: 'Technical Foundation',
    detail:
      'XML sitemaps, robots directives, canonical hierarchy, and crawl budget efficiency.',
  },
  {
    label: 'Structured Data & Semantics',
    detail:
      'JSON-LD Organisation, Service, and Product schemas alongside clean HTML5 heading trees.',
  },
  {
    label: 'Core Web Vitals Tuning',
    detail:
      'Optimised LCP image loading, zero layout shift (CLS), and lightweight script execution.',
  },
  {
    label: 'Search Intent & Local SEO',
    detail:
      'Keyword mapping aligned with high-intent customer queries, metadata tuning, and visibility reporting.',
  },
] as const;

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  service,
  onNavigate,
  onNavigateRoute,
  onSelectServiceDetail,
  onPrefillService,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [service.id]);

  const relatedDemo = DEMO_PROJECTS_DATA.find(
    (demo) => demo.serviceId === service.id
  );
  const { previous, next } = getAdjacentServices(service.id);

  return (
    <div className="bg-[#FAF9F8]">
      <SubpageHeader
        backLabel="All Services"
        backRoute={{ page: 'services' }}
        breadcrumbs={[
          { label: 'Home', route: { page: 'home' } },
          { label: 'Services', route: { page: 'services' } },
          { label: service.title },
        ]}
        onNavigateRoute={onNavigateRoute}
      />

      {/* Quick Service Switcher Bar */}
      <div className="border-b border-[#EAEAEA] bg-white">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-2 overflow-x-auto">
          {SERVICES_DATA.map((item) => {
            const isCurrent = item.id === service.id;
            return (
              <a
                key={item.id}
                href={routeToHash({
                  page: 'service-detail',
                  serviceId: item.id,
                })}
                aria-current={isCurrent ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectServiceDetail(item);
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-none text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  isCurrent
                    ? 'bg-[#1557F5] text-white'
                    : 'text-[#111111]/70 hover:text-[#1557F5] hover:bg-[#FAF9F8]'
                }`}
              >
                <span
                  className={`font-mono-num text-[11px] ${
                    isCurrent ? 'text-white/80' : 'text-[#1557F5]'
                  }`}
                >
                  {item.number}
                </span>
                <span>{item.shortTitle}</span>
              </a>
            );
          })}
        </div>
      </div>

      {/* Service Detail Hero */}
      <section className="pt-12 pb-12 md:pt-16 md:pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-none bg-white border border-[#EAEAEA] text-[#1557F5] flex items-center justify-center shrink-0">
                  {renderServiceIcon(service.iconName)}
                </div>
                <div className="font-mono-num text-xs font-bold tracking-wider uppercase text-[#1557F5]">
                  SERVICE {service.number} · VALENCE LAB
                </div>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] leading-[1.06] headline-balance">
                {service.title}
              </h1>

              <p className="text-lg sm:text-xl text-[#111111]/80 leading-relaxed max-w-2xl">
                {service.summary}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={VALENCE_INSTAGRAM_DM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-none bg-[#1557F5] text-white text-sm font-bold tracking-wide hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>START YOUR PROJECT</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => onPrefillService(service.title)}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-none bg-white border-2 border-[#111111] text-[#111111] text-sm font-bold tracking-wide hover:border-[#1557F5] hover:text-[#1557F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>REQUEST TAILORED BRIEF</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Ideal-For Summary Panel */}
            <aside className="lg:col-span-4 rounded-none bg-white border border-[#EAEAEA] p-7 space-y-5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1557F5]">
                Best Suited For
              </div>
              <p className="text-sm sm:text-base text-[#111111]/85 leading-relaxed">
                {service.idealFor}
              </p>
              <div className="pt-4 border-t border-[#EAEAEA] grid grid-cols-2 gap-4">
                <div>
                  <div className="font-mono-num text-xl font-extrabold text-[#111111]">
                    {service.deliverables.length}
                  </div>
                  <div className="text-xs text-[#111111]/60 mt-0.5">
                    Core Deliverables
                  </div>
                </div>
                <div>
                  <div className="font-mono-num text-xl font-extrabold text-[#1557F5]">
                    04
                  </div>
                  <div className="text-xs text-[#111111]/60 mt-0.5">
                    Delivery Stages
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Deliverables & Architecture Breakdown */}
      <section className="py-12 md:py-16 border-t border-[#EAEAEA] bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Core Deliverables */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1557F5]">
                SCOPE &amp; OUTPUT
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                What You Receive
              </h2>
            </div>

            <ol className="divide-y divide-[#EAEAEA] border border-[#EAEAEA] rounded-none overflow-hidden bg-[#FAF9F8]">
              {service.deliverables.map((item, idx) => (
                <li
                  key={item}
                  className="px-6 py-5 flex items-start gap-4 bg-[#FAF9F8]"
                >
                  <span className="font-mono-num text-xs font-bold text-[#1557F5] pt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-base font-bold text-[#111111]">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Technical Architecture Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1557F5]">
                ENGINEERING STANDARDS
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                Architecture &amp; Craft
              </h2>
            </div>

            <div className="space-y-4">
              {service.architectureHighlights.map((highlight) => (
                <div
                  key={highlight}
                  className="rounded-none border border-[#EAEAEA] bg-[#FAF9F8] p-5 flex items-start gap-3.5"
                >
                  <div className="w-7 h-7 rounded-none bg-[#1557F5] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <p className="text-sm sm:text-base font-medium text-[#111111]/85 leading-relaxed">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reference Architecture Specification (Demo Project or SEO Blueprint) */}
      <section className="py-14 md:py-20 border-t border-[#EAEAEA] bg-[#FAF9F8]">
        <div className="max-w-7xl mx-auto px-6">
          {relatedDemo ? (
            <div className="rounded-none bg-white border border-[#EAEAEA] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 bg-[#FAF9F8] border-b lg:border-b-0 lg:border-r border-[#EAEAEA] p-6 sm:p-8 flex items-center justify-center">
                {!imgError ? (
                  <img
                    src={relatedDemo.imagePath}
                    alt={`${relatedDemo.title} reference layout`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-auto max-h-[340px] object-cover rounded-none border border-[#EAEAEA]"
                  />
                ) : (
                  <div className="w-full aspect-4/3 rounded-none bg-white border border-[#EAEAEA] flex flex-col items-center justify-center p-6 text-center space-y-2">
                    <Layers className="w-8 h-8 text-[#1557F5]" />
                    <p className="font-display text-sm font-bold text-[#111111]">
                      {relatedDemo.title}
                    </p>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10 space-y-6">
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#1557F5]">
                    REFERENCE ARCHITECTURE · {relatedDemo.category}
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111]">
                    {relatedDemo.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed">
                    {relatedDemo.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#EAEAEA]">
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#111111]/50">
                      Layout System
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#111111]">
                      {relatedDemo.interactiveSpecs.layoutSystem}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#111111]/50">
                      Primary User Flow
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#111111]">
                      {relatedDemo.interactiveSpecs.primaryFlow}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#111111]/50">
                      Responsive Target
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#111111]">
                      {relatedDemo.interactiveSpecs.responsiveTarget}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#EAEAEA] space-y-3">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#111111]/50">
                    Key System Modules
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {relatedDemo.keyModules.map((mod) => (
                      <li
                        key={mod}
                        className="rounded-none bg-[#FAF9F8] border border-[#EAEAEA] px-4 py-3 text-xs font-medium text-[#111111]/85"
                      >
                        {mod}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-none bg-white border border-[#EAEAEA] p-7 sm:p-10 space-y-8">
              <div className="space-y-2 max-w-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-[#1557F5]">
                  SEARCH ENGINEERING BLUEPRINT
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111]">
                  Technical SEO &amp; Organic Visibility Framework
                </h2>
                <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed">
                  Every SEO engagement combines crawl-level technical fixes with structured
                  metadata and fast performance so search engines index and rank your pages
                  consistently.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {SEO_AUDIT_BLUEPRINT.map((block, index) => (
                  <div
                    key={block.label}
                    className="rounded-none bg-[#FAF9F8] border border-[#EAEAEA] p-5 space-y-2.5"
                  >
                    <span className="font-mono-num text-xs font-bold text-[#1557F5]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#111111]">
                      {block.label}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#111111]/70 leading-relaxed">
                      {block.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Compact Delivery Process Overview */}
      <section className="py-12 md:py-16 border-t border-[#EAEAEA] bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1557F5]">
                DELIVERY WORKFLOW
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111]">
                From Idea to Online in Four Stages
              </h2>
            </div>

            <a
              href={routeToHash({ page: 'process' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute({ page: 'process' });
              }}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1557F5] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Full Process</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS_DATA.map((step) => (
              <div
                key={step.number}
                className="rounded-none border border-[#EAEAEA] bg-[#FAF9F8] p-6 space-y-2.5"
              >
                <div className="font-mono-num text-xs font-bold text-[#1557F5]">
                  {step.number}
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#111111]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#111111]/75 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Previous / Next Service Navigation */}
      <section
        aria-label="Adjacent services navigation"
        className="border-t border-[#EAEAEA] bg-[#FAF9F8] py-8"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href={routeToHash({
              page: 'service-detail',
              serviceId: previous.id,
            })}
            onClick={(e) => {
              e.preventDefault();
              onSelectServiceDetail(previous);
            }}
            className="group rounded-none bg-white border border-[#EAEAEA] hover:border-[#1557F5] p-5 flex items-center gap-4 transition-colors"
          >
            <div className="w-10 h-10 rounded-none bg-[#FAF9F8] border border-[#EAEAEA] text-[#111111] group-hover:bg-[#1557F5] group-hover:text-white group-hover:border-[#1557F5] flex items-center justify-center transition-colors shrink-0">
              <ArrowLeft className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#111111]/50">
                Previous Service
              </div>
              <div className="font-display text-base font-bold text-[#111111] group-hover:text-[#1557F5] transition-colors truncate">
                {previous.number} — {previous.title}
              </div>
            </div>
          </a>

          <a
            href={routeToHash({
              page: 'service-detail',
              serviceId: next.id,
            })}
            onClick={(e) => {
              e.preventDefault();
              onSelectServiceDetail(next);
            }}
            className="group rounded-none bg-white border border-[#EAEAEA] hover:border-[#1557F5] p-5 flex items-center justify-between gap-4 text-right transition-colors"
          >
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#111111]/50">
                Next Service
              </div>
              <div className="font-display text-base font-bold text-[#111111] group-hover:text-[#1557F5] transition-colors truncate">
                {next.number} — {next.title}
              </div>
            </div>
            <div className="w-10 h-10 rounded-none bg-[#FAF9F8] border border-[#EAEAEA] text-[#111111] group-hover:bg-[#1557F5] group-hover:text-white group-hover:border-[#1557F5] flex items-center justify-center transition-colors shrink-0">
              <ArrowRight className="w-4 h-4" />
            </div>
          </a>
        </div>
      </section>

      <CtaBannerSection onNavigate={onNavigate} />
    </div>
  );
};
