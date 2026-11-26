import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  Globe,
  Search,
  ShoppingBag,
  UserCheck,
} from 'lucide-react';
import {
  SERVICES_DATA,
  ServiceItem,
  VALENCE_INSTAGRAM_DM_URL,
} from '../data/valenceData';
import { AppRoute, routeToHash } from '../utils/router';
import { SubpageHeader } from '../components/SubpageHeader';

interface ServicesPageProps {
  onNavigate: (sectionId: string) => void;
  onNavigateRoute: (route: AppRoute) => void;
  onSelectServiceDetail: (service: ServiceItem) => void;
  onPrefillService: (serviceTitle: string) => void;
}

const GOAL_MATCHER_OPTIONS = [
  {
    goal: 'Launch a flagship company site',
    serviceId: 'business-websites',
    outcome: 'Authoritative positioning and clear lead generation',
  },
  {
    goal: 'Streamline internal operations',
    serviceId: 'customised-erp',
    outcome: 'Custom role-based dashboards and workflow automation',
  },
  {
    goal: 'Sell products online smoothly',
    serviceId: 'ecommerce',
    outcome: 'Fast storefront browsing and frictionless checkout',
  },
  {
    goal: 'Showcase personal or studio work',
    serviceId: 'portfolios',
    outcome: 'Memorable typographic identity and case study depth',
  },
  {
    goal: 'Capture consistent organic search',
    serviceId: 'seo-services',
    outcome: 'Technical SEO, structured schema, and Core Web Vitals',
  },
] as const;

const renderServiceIcon = (iconName: ServiceItem['iconName']) => {
  switch (iconName) {
    case 'globe':
      return <Globe className="w-5 h-5" strokeWidth={1.75} />;
    case 'cpu':
      return <Cpu className="w-5 h-5" strokeWidth={1.75} />;
    case 'shopping-bag':
      return <ShoppingBag className="w-5 h-5" strokeWidth={1.75} />;
    case 'user-check':
      return <UserCheck className="w-5 h-5" strokeWidth={1.75} />;
    case 'search':
      return <Search className="w-5 h-5" strokeWidth={1.75} />;
  }
};

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigateRoute,
  onSelectServiceDetail,
  onPrefillService,
}) => {
  const [matchedServiceId, setMatchedServiceId] = useState<string>(
    GOAL_MATCHER_OPTIONS[0].serviceId
  );

  const matchedOption =
    GOAL_MATCHER_OPTIONS.find((opt) => opt.serviceId === matchedServiceId) ??
    GOAL_MATCHER_OPTIONS[0];
  const matchedService =
    SERVICES_DATA.find((s) => s.id === matchedServiceId) ?? SERVICES_DATA[0];

  return (
    <div className="bg-[#FAF9F8]">
      <SubpageHeader
        breadcrumbs={[
          { label: 'Home', route: { page: 'home' } },
          { label: 'Services' },
        ]}
        onNavigateRoute={onNavigateRoute}
      />

      {/* 1. Asymmetric Hero + Interactive Goal-to-Capability Matcher */}
      <section className="bg-[#FAF9F8] border-b border-[#EAEAEA] pt-12 pb-14 md:pt-16 md:pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1557F5]">
                <span>VALENCE LAB Capabilities</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">01 — 05</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] leading-[1.06] headline-balance">
                Five focused disciplines built around business outcomes.
              </h1>

              <p className="text-base sm:text-lg text-[#111111]/72 leading-relaxed max-w-2xl">
                Every capability below has its own dedicated architecture, deliverables,
                and engineering plan. Choose a goal on the right or explore the full
                capability directory below.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={VALENCE_INSTAGRAM_DM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1557F5] text-white text-xs font-bold tracking-wide hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Discuss Your Scope</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={routeToHash({ page: 'projects' })}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute({ page: 'projects' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#111111] text-[#111111] text-xs font-bold tracking-wide hover:border-[#1557F5] hover:text-[#1557F5] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Inspect Live Work</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Interactive Goal Matcher */}
            <aside className="lg:col-span-5 bg-white border border-[#EAEAEA] p-6 sm:p-7 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#1557F5]">
                  Quick Capability Finder
                </p>
                <h2 className="font-display text-lg font-extrabold text-[#111111]">
                  What are you looking to achieve?
                </h2>
              </div>

              <div className="space-y-1.5" role="radiogroup" aria-label="Select your project goal">
                {GOAL_MATCHER_OPTIONS.map((option) => {
                  const isActive = option.serviceId === matchedServiceId;
                  return (
                    <button
                      key={option.serviceId}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => setMatchedServiceId(option.serviceId)}
                      className={`w-full text-left px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                        isActive
                          ? 'bg-[#1557F5] text-white'
                          : 'bg-[#FAF9F8] border border-[#EAEAEA] text-[#111111]/80 hover:border-[#1557F5] hover:text-[#1557F5]'
                      }`}
                    >
                      <span className="truncate">{option.goal}</span>
                      <ArrowRight
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? 'text-white' : 'text-[#111111]/30'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-[#EAEAEA] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#111111]/55">
                    Recommended Discipline · {matchedService.number}
                  </p>
                  <p className="font-display text-base font-extrabold text-[#111111] truncate">
                    {matchedService.title}
                  </p>
                  <p className="text-xs text-[#111111]/65 mt-0.5">
                    {matchedOption.outcome}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectServiceDetail(matchedService)}
                  className="px-4 py-2.5 bg-[#1557F5] text-white text-xs font-bold hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open Page
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Architectural Full-Width Capability Directory (Editorial Rows — Not Generic Cards) */}
      <section aria-label="VALENCE LAB Services Directory" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#1557F5]">
                Complete Capability Index
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
                Inspect each discipline in detail.
              </h2>
            </div>
            <p className="text-xs text-[#111111]/60">
              Each service page includes dedicated architecture specs
            </p>
          </div>

          <div className="border-t border-[#EAEAEA] divide-y divide-[#EAEAEA] bg-white border-x border-b">
            {SERVICES_DATA.map((service) => {
              const isHighlighted = service.id === matchedServiceId;
              return (
                <article
                  key={service.id}
                  data-testid={`services-page-card-${service.id}`}
                  className={`group p-7 sm:p-9 lg:p-10 transition-colors ${
                    isHighlighted ? 'bg-[#FAF9F8]' : 'bg-white hover:bg-[#FAF9F8]/70'
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Index & Title */}
                    <div className="lg:col-span-4 space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="font-mono-num text-sm font-bold text-[#1557F5]">
                          {service.number}
                        </span>
                        <span aria-hidden="true" className="text-[#111111]/25">
                          /
                        </span>
                        <span className="text-xs text-[#111111]/55">
                          {service.deliverables.length} Core Deliverables
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#FAF9F8] border border-[#EAEAEA] text-[#1557F5] group-hover:bg-[#1557F5] group-hover:text-white group-hover:border-[#1557F5] transition-colors flex items-center justify-center shrink-0">
                          {renderServiceIcon(service.iconName)}
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
                          <a
                            href={routeToHash({
                              page: 'service-detail',
                              serviceId: service.id,
                            })}
                            onClick={(e) => {
                              e.preventDefault();
                              onSelectServiceDetail(service);
                            }}
                            className="hover:text-[#1557F5] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1557F5]"
                          >
                            {service.title}
                          </a>
                        </h3>
                      </div>

                      <p className="text-xs text-[#111111]/65 leading-relaxed">
                        <span className="font-semibold text-[#111111]">Ideal for: </span>
                        {service.idealFor}
                      </p>
                    </div>

                    {/* Middle Summary & Deliverables */}
                    <div className="lg:col-span-5 space-y-5">
                      <p className="text-sm sm:text-base text-[#111111]/78 leading-relaxed">
                        {service.summary}
                      </p>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 pt-2 border-t border-[#EAEAEA]">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#111111]/85"
                          >
                            <Check className="w-4 h-4 text-[#1557F5] mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Right Actions */}
                    <div className="lg:col-span-3 flex flex-row lg:flex-col items-stretch justify-start lg:justify-center gap-3 lg:pt-1">
                      <a
                        href={routeToHash({
                          page: 'service-detail',
                          serviceId: service.id,
                        })}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectServiceDetail(service);
                        }}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#1557F5] text-white text-xs font-bold tracking-wide hover:bg-[#111111] transition-colors whitespace-nowrap"
                      >
                        <span>View Service Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => onPrefillService(service.title)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white border border-[#EAEAEA] text-[#111111] text-xs font-bold tracking-wide hover:border-[#1557F5] hover:text-[#1557F5] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Request Brief</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Side-by-Side Discipline Comparison Table */}
      <section className="py-14 md:py-20 border-t border-[#EAEAEA] bg-[#FAF9F8]">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold text-[#1557F5]">
              At a Glance
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
              Compare technical focus across all five services.
            </h2>
          </div>

          <div className="overflow-x-auto border border-[#EAEAEA] bg-white">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="bg-[#FAF9F8] border-b border-[#EAEAEA] text-xs font-semibold text-[#111111]/60">
                  <th className="py-3.5 px-5">No.</th>
                  <th className="py-3.5 px-5">Discipline</th>
                  <th className="py-3.5 px-5">Primary Focus</th>
                  <th className="py-3.5 px-5">Core Standard</th>
                  <th className="py-3.5 px-5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA] text-sm">
                {SERVICES_DATA.map((service) => (
                  <tr
                    key={service.id}
                    className="hover:bg-[#FAF9F8]/80 transition-colors"
                  >
                    <td className="py-4 px-5 font-mono-num text-xs font-bold text-[#1557F5]">
                      {service.number}
                    </td>
                    <td className="py-4 px-5 font-display font-bold text-[#111111] whitespace-nowrap">
                      {service.title}
                    </td>
                    <td className="py-4 px-5 text-[#111111]/75">
                      {service.deliverables[0]} &amp; {service.deliverables[1]}
                    </td>
                    <td className="py-4 px-5 text-[#111111]/70">
                      {service.architectureHighlights[0]}
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onSelectServiceDetail(service)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1557F5] hover:text-[#111111] transition-colors cursor-pointer"
                      >
                        <span>Inspect</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Process & Project Bridge */}
      <section className="bg-white border-t border-[#EAEAEA] py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-semibold text-[#1557F5]">
              Structured Execution
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
              Not sure which combination fits your business?
            </h2>
            <p className="text-sm text-[#111111]/70">
              Share your goals and we will map the exact architecture, deliverables, and
              launch roadmap together.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={routeToHash({ page: 'process' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute({ page: 'process' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-white border-2 border-[#111111] text-[#111111] text-xs font-bold tracking-wide hover:border-[#1557F5] hover:text-[#1557F5] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Our 4-Stage Process</span>
            </a>
            <a
              href={routeToHash({ page: 'contact' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute({ page: 'contact' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1557F5] text-white text-xs font-bold tracking-wide hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
