import React, { useEffect, useState } from 'react';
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
  SERVICES_DATA,
  ServiceItem,
  VALENCE_INSTAGRAM_DM_URL,
} from '../data/valenceData';
import { AppRoute, getAdjacentServices, routeToHash } from '../utils/router';
import { SubpageHeader } from '../components/SubpageHeader';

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
      return <Globe className="w-5 h-5" strokeWidth={1.8} />;
    case 'cpu':
      return <Cpu className="w-5 h-5" strokeWidth={1.8} />;
    case 'shopping-bag':
      return <ShoppingBag className="w-5 h-5" strokeWidth={1.8} />;
    case 'user-check':
      return <UserCheck className="w-5 h-5" strokeWidth={1.8} />;
    case 'search':
      return <Search className="w-5 h-5" strokeWidth={1.8} />;
  }
};

const BUSINESS_FUNNEL_STAGES = [
  {
    code: '01',
    title: 'Above-the-Fold Authority',
    detail:
      'Clear value proposition, bold typographic hierarchy, and unmistakable positioning within the first three seconds of arrival.',
    focus: 'Hero framing, fast initial paint, zero clutter',
  },
  {
    code: '02',
    title: 'Capabilities & Proof Flow',
    detail:
      'Structured narrative sections that explain what you deliver and back each claim with tangible case evidence.',
    focus: 'Scannable service architecture & trust signals',
  },
  {
    code: '03',
    title: 'Direct Lead Conversion',
    detail:
      'Frictionless inquiry briefs and direct call-to-action paths engineered for desktop decision-makers and mobile visitors alike.',
    focus: 'Validated intake forms & instant action paths',
  },
] as const;

const ERP_MODULES = [
  {
    code: '01',
    title: 'Role-Based Pipelines',
    summary:
      'Dedicated views for operators, managers, and administrators so every team member sees only the tasks and approvals that matter.',
    specs: [
      'Stage-gated workflow transitions',
      'Permission-aware controls & actions',
      'Clean queue filtering with zero visual noise',
    ],
  },
  {
    code: '02',
    title: 'Resource & Capacity Tables',
    summary:
      'High-legibility tabular grids using aligned numerals, quick filters, and clear status labeling for daily operational clarity.',
    specs: [
      'Tabular numeric alignment across metrics',
      'Instant sorting and multi-field search',
      'Responsive widescreen & tablet field views',
    ],
  },
  {
    code: '03',
    title: 'Automated Checkpoints',
    summary:
      'Replace repetitive spreadsheet handoffs with structured validation rules, automated status updates, and clean audit trails.',
    specs: [
      'Reduced manual data entry across teams',
      'Predictable approval and handoff logic',
      'Maintainable modular frontend architecture',
    ],
  },
] as const;

const ECOMMERCE_JOURNEY = [
  {
    step: '01',
    title: 'Curated Discovery',
    detail:
      'Clean product grids, sharp imagery, and instant category or variant filtering that keep shoppers focused on the merchandise.',
  },
  {
    step: '02',
    title: 'Slide-Over Shopping Bag',
    detail:
      'Live bag management without losing browse context — adjust quantities, inspect totals, and continue shopping smoothly.',
  },
  {
    step: '03',
    title: 'Thumb-Zone Checkout',
    detail:
      'Streamlined mobile-first checkout steps engineered to eliminate unnecessary form friction and reduce cart abandonment.',
  },
] as const;

const PORTFOLIO_PILLARS = [
  {
    index: '01',
    title: 'Poster-Grade Identity',
    detail:
      'Expressive display typography and deliberate negative space that establish creative authority before a single scroll.',
  },
  {
    index: '02',
    title: 'Distraction-Free Case Inspection',
    detail:
      'Indexed work galleries and focused visual frames that put photography, prototypes, and engineering craft center stage.',
  },
  {
    index: '03',
    title: 'Direct Commission Path',
    detail:
      'Clear availability signals, credentials, and one-click project inquiry flows built for founders, recruiters, and clients.',
  },
] as const;

const SEO_AUDIT_PILLARS = [
  {
    code: '01',
    label: 'Technical Foundation',
    summary:
      'Eliminate crawl barriers so search engines index every valuable page cleanly.',
    checks: [
      'XML sitemaps & clean robots directives',
      'Canonical URL hygiene & redirect integrity',
      'Clean semantic HTML5 landmark structure',
    ],
  },
  {
    code: '02',
    label: 'Structured Data & Semantics',
    summary:
      'Give search engines explicit context about your brand, services, and offerings.',
    checks: [
      'JSON-LD Organisation, Service & Product markup',
      'Disciplined H1–H3 heading hierarchy',
      'OpenGraph & search snippet metadata tuning',
    ],
  },
  {
    code: '03',
    label: 'Core Web Vitals Tuning',
    summary:
      'Fast, visually stable pages earn stronger rankings and higher visitor retention.',
    checks: [
      'Optimized Largest Contentful Paint (LCP)',
      'Zero Cumulative Layout Shift (CLS)',
      'Lightweight asset delivery & responsive sizing',
    ],
  },
  {
    code: '04',
    label: 'Search Intent & Local SEO',
    summary:
      'Align landing pages with the exact queries high-intent customers use.',
    checks: [
      'Keyword-to-page architecture mapping',
      'Clear service-intent copy & internal linking',
      'Ongoing ranking visibility & performance tracking',
    ],
  },
] as const;

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  service,
  onNavigateRoute,
  onSelectServiceDetail,
  onPrefillService,
}) => {
  const [imgError, setImgError] = useState(false);
  const [activeTabIdx, setActiveTabIdx] = useState(0);

  useEffect(() => {
    setImgError(false);
    setActiveTabIdx(0);
  }, [service.id]);

  const relatedDemo = DEMO_PROJECTS_DATA.find(
    (demo) => demo.serviceId === service.id
  );
  const { previous, next } = getAdjacentServices(service.id);

  const renderPrimaryActions = () => (
    <div className="flex flex-wrap items-center gap-3.5 pt-2">
      <a
        href={VALENCE_INSTAGRAM_DM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1557F5] text-white text-xs font-bold tracking-wide hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0"
      >
        <span>Start Your Project</span>
        <ArrowUpRight className="w-4 h-4" />
      </a>

      <button
        type="button"
        onClick={() => onPrefillService(service.title)}
        className="inline-flex items-center gap-2 px-6 py-3.5 bg-white border-2 border-[#111111] text-[#111111] text-xs font-bold tracking-wide hover:border-[#1557F5] hover:text-[#1557F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <span>Request Tailored Brief</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );

  // =========================================================================
  // BESPOKE PER-SERVICE HERO & INTERACTIVE DOMAIN MODULE
  // =========================================================================
  const renderTailoredServiceBody = () => {
    switch (service.id) {
      // ---------------------------------------------------------------------
      // 01 · BUSINESS WEBSITES — Editorial Split Hero + Conversion Funnel Explorer
      // ---------------------------------------------------------------------
      case 'business-websites': {
        const activeStage = BUSINESS_FUNNEL_STAGES[activeTabIdx] ?? BUSINESS_FUNNEL_STAGES[0];
        return (
          <>
            <section className="pt-12 pb-14 md:pt-16 md:pb-20 bg-[#FAF9F8]">
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                  <div className="space-y-5">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-[#1557F5]">
                      <span className="font-mono-num">Service {service.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>Corporate Web Architecture</span>
                    </div>

                    <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] leading-[1.06] headline-balance">
                      Corporate websites engineered to earn immediate trust.
                    </h1>

                    <p className="text-base sm:text-lg text-[#111111]/75 leading-relaxed max-w-2xl">
                      {service.summary}
                    </p>
                  </div>

                  {renderPrimaryActions()}
                </div>

                {/* Editorial Spec Card — Unified VALENCE LAB Theme */}
                <aside className="lg:col-span-5 bg-white border border-[#EAEAEA] text-[#111111] p-7 sm:p-9 flex flex-col justify-between space-y-6">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#1557F5]">
                      Built For
                    </p>
                    <p className="text-sm sm:text-base text-[#111111]/80 leading-relaxed">
                      {service.idealFor}
                    </p>
                  </div>

                  <div className="border-t border-[#EAEAEA] pt-5 space-y-3">
                    <p className="text-xs font-semibold text-[#111111]/55">
                      Included Deliverables
                    </p>
                    <ul className="space-y-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm font-medium text-[#111111]"
                        >
                          <Check className="w-4 h-4 text-[#1557F5] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </aside>
              </div>
            </section>

            {/* Interactive Conversion Flow Explorer */}
            <section className="py-14 md:py-20 bg-white border-t border-[#EAEAEA]">
              <div className="max-w-7xl mx-auto px-6 space-y-8">
                <div className="space-y-2 max-w-2xl">
                  <p className="text-xs font-semibold text-[#1557F5]">
                    Conversion Narrative Flow
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
                    How we guide visitors from first scroll to direct inquiry.
                  </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5 border border-[#EAEAEA] divide-y divide-[#EAEAEA]">
                    {BUSINESS_FUNNEL_STAGES.map((stage, idx) => {
                      const isSelected = idx === activeTabIdx;
                      return (
                        <button
                          key={stage.code}
                          type="button"
                          onClick={() => setActiveTabIdx(idx)}
                          className={`w-full text-left px-5 py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#1557F5] text-white'
                              : 'bg-[#FAF9F8] text-[#111111] hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`font-mono-num text-xs font-bold ${
                                isSelected ? 'text-white/80' : 'text-[#1557F5]'
                              }`}
                            >
                              {stage.code}
                            </span>
                            <span className="font-display text-sm font-bold">
                              {stage.title}
                            </span>
                          </div>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </button>
                      );
                    })}
                  </div>

                  <div className="lg:col-span-7 bg-[#FAF9F8] border border-[#EAEAEA] p-7 sm:p-9 space-y-5">
                    <div className="font-mono-num text-xs font-bold text-[#1557F5]">
                      Stage {activeStage.code} · {activeStage.focus}
                    </div>
                    <h3 className="font-display text-2xl font-extrabold text-[#111111]">
                      {activeStage.title}
                    </h3>
                    <p className="text-base text-[#111111]/78 leading-relaxed">
                      {activeStage.detail}
                    </p>
                    <div className="pt-4 border-t border-[#EAEAEA] space-y-2">
                      <p className="text-xs font-semibold text-[#111111]/55">
                        Architecture Standards
                      </p>
                      <ul className="space-y-2">
                        {service.architectureHighlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2.5 text-sm text-[#111111]/85"
                          >
                            <Check className="w-4 h-4 text-[#1557F5] mt-0.5 shrink-0" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        );
      }

      // ---------------------------------------------------------------------
      // 02 · CUSTOMISED ERP — Operations Console Hero + Module Explorer
      // ---------------------------------------------------------------------
      case 'customised-erp': {
        const activeModule = ERP_MODULES[activeTabIdx] ?? ERP_MODULES[0];
        return (
          <>
            <section className="bg-[#FAF9F8] text-[#111111] pt-12 pb-16 md:pt-18 md:pb-22 border-b border-[#EAEAEA]">
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-[#1557F5]">
                    <span className="font-mono-num">Service {service.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>Tailored Operational Software</span>
                  </div>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] leading-[1.06] headline-balance">
                    Customised ERP consoles shaped around your exact workflow.
                  </h1>

                  <p className="text-base sm:text-lg text-[#111111]/75 leading-relaxed max-w-2xl">
                    {service.summary}
                  </p>

                  {renderPrimaryActions()}
                </div>

                {/* Tabular ERP Capabilities Readout */}
                <div className="lg:col-span-5 border border-[#EAEAEA] bg-white divide-y divide-[#EAEAEA]">
                  {service.deliverables.map((item, idx) => (
                    <div
                      key={item}
                      className="px-6 py-4 flex items-center justify-between gap-4"
                    >
                      <span className="font-mono-num text-xs font-bold text-[#1557F5]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-sm font-bold text-[#111111] flex-1">
                        {item}
                      </span>
                      <Check className="w-4 h-4 text-[#1557F5] shrink-0" />
                    </div>
                  ))}
                  <div className="px-6 py-4 text-xs text-[#111111]/70 bg-[#FAF9F8]/60 leading-relaxed">
                    <span className="font-semibold text-[#111111]">Best suited for: </span>
                    {service.idealFor}
                  </div>
                </div>
              </div>
            </section>

            {/* Interactive ERP System Module Switcher */}
            <section className="py-14 md:py-20 bg-white border-b border-[#EAEAEA]">
              <div className="max-w-7xl mx-auto px-6 space-y-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="space-y-2 max-w-2xl">
                    <p className="text-xs font-semibold text-[#1557F5]">
                      Interactive Module Architecture
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
                      Inspect core operational system layers.
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {ERP_MODULES.map((mod, idx) => (
                      <button
                        key={mod.code}
                        type="button"
                        onClick={() => setActiveTabIdx(idx)}
                        className={`px-4 py-2.5 text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                          idx === activeTabIdx
                            ? 'bg-[#1557F5] border-[#1557F5] text-white'
                            : 'bg-[#FAF9F8] border-[#EAEAEA] text-[#111111]/75 hover:border-[#1557F5] hover:text-[#1557F5]'
                        }`}
                      >
                        {mod.code} · {mod.title}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-[#FAF9F8] border border-[#EAEAEA] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-6 space-y-3">
                    <span className="font-mono-num text-xs font-bold text-[#1557F5]">
                      Module {activeModule.code}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111]">
                      {activeModule.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed">
                      {activeModule.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-6 space-y-3 pt-4 lg:pt-0 lg:pl-8 border-t lg:border-t-0 lg:border-l border-[#EAEAEA]">
                    <p className="text-xs font-semibold text-[#111111]/55">
                      Engineering Specifications
                    </p>
                    <ul className="space-y-3">
                      {activeModule.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#111111]"
                        >
                          <Check className="w-4 h-4 text-[#1557F5] mt-0.5 shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </>
        );
      }

      // ---------------------------------------------------------------------
      // 03 · E-COMMERCE — Lookbook Visual Split Hero + Shopper Journey Strip
      // ---------------------------------------------------------------------
      case 'ecommerce': {
        return (
          <>
            <section className="bg-[#FAF9F8] border-b border-[#EAEAEA] pt-12 pb-14 md:pt-16 md:pb-20">
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6 space-y-6">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-[#1557F5]">
                    <span className="font-mono-num">Service {service.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>Digital Retail &amp; Storefronts</span>
                  </div>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] leading-[1.06] headline-balance">
                    Storefronts designed for effortless discovery and checkout.
                  </h1>

                  <p className="text-base sm:text-lg text-[#111111]/75 leading-relaxed">
                    {service.summary}
                  </p>

                  {renderPrimaryActions()}

                  <p className="text-xs text-[#111111]/60 pt-2">
                    <span className="font-semibold text-[#111111]">Ideal for: </span>
                    {service.idealFor}
                  </p>
                </div>

                {/* Front-and-Center Visual Lookbook Stage */}
                <div className="lg:col-span-6">
                  <div className="bg-white border border-[#EAEAEA] p-4 sm:p-6 space-y-3">
                    {relatedDemo && !imgError ? (
                      <img
                        src={relatedDemo.imagePath}
                        alt={`${relatedDemo.title} storefront preview`}
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full aspect-4/3 object-cover border border-[#EAEAEA]"
                      />
                    ) : (
                      <div className="w-full aspect-4/3 bg-[#FAF9F8] border border-[#EAEAEA] flex flex-col items-center justify-center gap-2">
                        <ShoppingBag className="w-8 h-8 text-[#1557F5]" />
                        <span className="font-display text-sm font-bold text-[#111111]">
                          Modern E-commerce Storefront
                        </span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-xs text-[#111111]/60">
                      <span className="font-semibold text-[#111111]">
                        Curated Retail Architecture
                      </span>
                      <span>Mobile-First Thumb Navigation</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Three-Step Shopper Journey */}
            <section className="py-14 md:py-20 bg-white border-b border-[#EAEAEA]">
              <div className="max-w-7xl mx-auto px-6 space-y-8">
                <div className="space-y-2 max-w-2xl">
                  <p className="text-xs font-semibold text-[#1557F5]">
                    End-to-End Shopping Experience
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
                    Every touchpoint calibrated to convert browsers into buyers.
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#EAEAEA] bg-[#FAF9F8]">
                  {ECOMMERCE_JOURNEY.map((stage) => (
                    <div
                      key={stage.step}
                      className="p-7 sm:p-8 border-r border-b border-[#EAEAEA] space-y-3"
                    >
                      <span className="font-mono-num text-xs font-bold text-[#1557F5]">
                        Step {stage.step}
                      </span>
                      <h3 className="font-display text-xl font-extrabold text-[#111111]">
                        {stage.title}
                      </h3>
                      <p className="text-sm text-[#111111]/72 leading-relaxed">
                        {stage.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Storefront Deliverables & Highlights */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                  <div className="bg-[#FAF9F8] border border-[#EAEAEA] p-7 space-y-4">
                    <h3 className="font-display text-lg font-extrabold text-[#111111]">
                      Storefront Deliverables
                    </h3>
                    <ul className="space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#111111]"
                        >
                          <Check className="w-4 h-4 text-[#1557F5] mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#FAF9F8] border border-[#EAEAEA] p-7 space-y-4">
                    <h3 className="font-display text-lg font-extrabold text-[#111111]">
                      Commerce Engineering Standards
                    </h3>
                    <ul className="space-y-2.5">
                      {service.architectureHighlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#111111]/80"
                        >
                          <span
                            aria-hidden="true"
                            className="font-mono-num text-xs font-bold text-[#1557F5] mt-0.5 shrink-0"
                          >
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </>
        );
      }

      // ---------------------------------------------------------------------
      // 04 · PORTFOLIOS — Poster-Typography Manifesto Hero + Editorial Craft Split
      // ---------------------------------------------------------------------
      case 'portfolios': {
        return (
          <>
            <section className="pt-14 pb-16 md:pt-20 md:pb-24 bg-[#FAF9F8] border-b border-[#EAEAEA]">
              <div className="max-w-7xl mx-auto px-6 space-y-10">
                <div className="space-y-5 max-w-4xl">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-[#1557F5]">
                    <span className="font-mono-num">Service {service.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>Personal Identity &amp; Creative Showcases</span>
                  </div>

                  <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#111111] leading-[1.03] headline-balance">
                    Signature portfolios that make your craft unforgettable.
                  </h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-[#EAEAEA] items-start">
                  <p className="lg:col-span-6 text-base sm:text-lg text-[#111111]/75 leading-relaxed">
                    {service.summary}
                  </p>
                  <div className="lg:col-span-6 flex flex-col sm:flex-row lg:justify-end gap-3">
                    {renderPrimaryActions()}
                  </div>
                </div>
              </div>
            </section>

            {/* Editorial Portfolio Pillars + Showcase */}
            <section className="py-16 md:py-22 bg-white border-b border-[#EAEAEA]">
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5 space-y-6">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#1557F5]">
                      Editorial Direction
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
                      Built around clarity, restraint, and character.
                    </h2>
                  </div>

                  <div className="divide-y divide-[#EAEAEA] border-y border-[#EAEAEA]">
                    {PORTFOLIO_PILLARS.map((pillar) => (
                      <div key={pillar.index} className="py-5 space-y-1.5">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono-num text-xs font-bold text-[#1557F5]">
                            {pillar.index}
                          </span>
                          <h3 className="font-display text-base font-extrabold text-[#111111]">
                            {pillar.title}
                          </h3>
                        </div>
                        <p className="text-sm text-[#111111]/72 leading-relaxed">
                          {pillar.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-[#111111]/65 leading-relaxed">
                    <span className="font-semibold text-[#111111]">Ideal for: </span>
                    {service.idealFor}
                  </p>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  {relatedDemo && !imgError ? (
                    <div className="bg-[#FAF9F8] border border-[#EAEAEA] p-5 sm:p-6">
                      <img
                        src={relatedDemo.imagePath}
                        alt={`${relatedDemo.title} portfolio preview`}
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-auto object-cover border border-[#EAEAEA]"
                      />
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="bg-[#FAF9F8] border border-[#EAEAEA] p-6 space-y-3">
                      <p className="text-xs font-semibold text-[#1557F5]">
                        What You Receive
                      </p>
                      <ul className="space-y-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm font-medium text-[#111111]"
                          >
                            <Check className="w-4 h-4 text-[#1557F5] mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-[#FAF9F8] border border-[#EAEAEA] p-6 space-y-3">
                      <p className="text-xs font-semibold text-[#1557F5]">
                        Craft Highlights
                      </p>
                      <ul className="space-y-2">
                        {service.architectureHighlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-[#111111]/80"
                          >
                            <span
                              aria-hidden="true"
                              className="font-mono-num text-xs font-bold text-[#1557F5] mt-0.5 shrink-0"
                            >
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        );
      }

      // ---------------------------------------------------------------------
      // 05 · SEO SERVICES — Search Engineering Hero + Interactive 4-Pillar Audit Inspector
      // ---------------------------------------------------------------------
      case 'seo-services':
      default: {
        const activePillar = SEO_AUDIT_PILLARS[activeTabIdx] ?? SEO_AUDIT_PILLARS[0];
        return (
          <>
            <section className="bg-[#FAF9F8] text-[#111111] pt-12 pb-16 md:pt-18 md:pb-22 border-b border-[#EAEAEA]">
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
                <div className="lg:col-span-8 space-y-5">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-[#1557F5]">
                    <span className="font-mono-num">Service {service.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>Search Engineering &amp; Organic Growth</span>
                  </div>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] leading-[1.06] headline-balance">
                    Technical SEO built to capture high-intent search demand.
                  </h1>

                  <p className="text-base sm:text-lg text-[#111111]/75 leading-relaxed max-w-2xl">
                    {service.summary}
                  </p>

                  {renderPrimaryActions()}
                </div>

                <aside className="lg:col-span-4 border border-[#EAEAEA] bg-white p-6 sm:p-7 space-y-4">
                  <p className="text-xs font-semibold text-[#1557F5]">
                    Core Focus Areas
                  </p>
                  <ul className="space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm font-semibold text-[#111111]"
                      >
                        <Check className="w-4 h-4 text-[#1557F5] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </aside>
              </div>
            </section>

            {/* Interactive 4-Pillar Technical SEO Framework */}
            <section className="py-16 md:py-22 bg-white border-b border-[#EAEAEA]">
              <div className="max-w-7xl mx-auto px-6 space-y-8">
                <div className="space-y-2 max-w-2xl">
                  <p className="text-xs font-semibold text-[#1557F5]">
                    Interactive Audit Blueprint
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
                    Inspect the four technical pillars behind durable rankings.
                  </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-4 border border-[#EAEAEA] divide-y divide-[#EAEAEA]">
                    {SEO_AUDIT_PILLARS.map((pillar, idx) => {
                      const isSelected = idx === activeTabIdx;
                      return (
                        <button
                          key={pillar.code}
                          type="button"
                          onClick={() => setActiveTabIdx(idx)}
                          className={`w-full text-left px-5 py-4 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#1557F5] text-white'
                              : 'bg-[#FAF9F8] text-[#111111] hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`font-mono-num text-xs font-bold shrink-0 ${
                                isSelected ? 'text-white/80' : 'text-[#1557F5]'
                              }`}
                            >
                              {pillar.code}
                            </span>
                            <span className="font-display text-sm font-bold truncate">
                              {pillar.label}
                            </span>
                          </div>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </button>
                      );
                    })}
                  </div>

                  <div className="lg:col-span-8 bg-[#FAF9F8] border border-[#EAEAEA] p-7 sm:p-10 space-y-6">
                    <div className="space-y-2 pb-5 border-b border-[#EAEAEA]">
                      <div className="font-mono-num text-xs font-bold text-[#1557F5]">
                        Pillar {activePillar.code} · {activePillar.label}
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111]">
                        {activePillar.label}
                      </h3>
                      <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed">
                        {activePillar.summary}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <p className="text-xs font-semibold text-[#111111]/55">
                        Included Engineering Checks
                      </p>
                      <ul className="space-y-3">
                        {activePillar.checks.map((check) => (
                          <li
                            key={check}
                            className="flex items-start gap-2.5 text-sm font-medium text-[#111111]"
                          >
                            <Check className="w-4 h-4 text-[#1557F5] mt-0.5 shrink-0" />
                            <span>{check}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="pt-4 border-t border-[#EAEAEA] text-xs sm:text-sm text-[#111111]/70">
                      <span className="font-bold text-[#111111]">Ideal for: </span>
                      {service.idealFor}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </>
        );
      }
    }
  };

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

      {/* Quick Service Switcher Bar — Unified VALENCE LAB Theme */}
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
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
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

      {/* Tailored Per-Service Hero & Domain Workbench */}
      {renderTailoredServiceBody()}

      {/* Reference Architecture Spotlight (shown for Business Websites & Customised ERP where visual isn't already in hero) */}
      {relatedDemo &&
        service.id !== 'ecommerce' &&
        service.id !== 'portfolios' && (
          <section className="py-14 md:py-18 bg-[#FAF9F8] border-t border-[#EAEAEA]">
            <div className="max-w-7xl mx-auto px-6">
              <div className="bg-white border border-[#EAEAEA] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
                <div className="lg:col-span-5 bg-[#FAF9F8] border-b lg:border-b-0 lg:border-r border-[#EAEAEA] p-6 sm:p-8 flex items-center justify-center">
                  {!imgError ? (
                    <img
                      src={relatedDemo.imagePath}
                      alt={`${relatedDemo.title} reference layout`}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-auto max-h-[320px] object-cover border border-[#EAEAEA]"
                    />
                  ) : (
                    <div className="w-full aspect-4/3 bg-white border border-[#EAEAEA] flex flex-col items-center justify-center gap-2 p-6 text-center">
                      <Layers className="w-8 h-8 text-[#1557F5]" />
                      <span className="font-display text-sm font-bold text-[#111111]">
                        {relatedDemo.title}
                      </span>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-7 p-7 sm:p-10 space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#1557F5]">
                      {renderServiceIcon(service.iconName)}
                      <span>Reference Architecture · {relatedDemo.category}</span>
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
                      <p className="text-[11px] font-semibold text-[#111111]/55">
                        Layout System
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-[#111111]">
                        {relatedDemo.interactiveSpecs.layoutSystem}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[11px] font-semibold text-[#111111]/55">
                        Primary User Flow
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-[#111111]">
                        {relatedDemo.interactiveSpecs.primaryFlow}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[11px] font-semibold text-[#111111]/55">
                        Responsive Target
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-[#111111]">
                        {relatedDemo.interactiveSpecs.responsiveTarget}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

      {/* Previous / Next Service Navigation */}
      <section
        aria-label="Adjacent services navigation"
        className="border-t border-[#EAEAEA] bg-white py-10"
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
            className="group bg-[#FAF9F8] border border-[#EAEAEA] hover:border-[#1557F5] p-5 flex items-center gap-4 transition-colors"
          >
            <div className="w-10 h-10 bg-white border border-[#EAEAEA] text-[#111111] group-hover:bg-[#1557F5] group-hover:text-white group-hover:border-[#1557F5] flex items-center justify-center transition-colors shrink-0">
              <ArrowLeft className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-medium text-[#111111]/55">
                Previous Service
              </div>
              <div className="font-display text-base font-bold text-[#111111] group-hover:text-[#1557F5] transition-colors truncate">
                {previous.number} · {previous.title}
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
            className="group bg-[#FAF9F8] border border-[#EAEAEA] hover:border-[#1557F5] p-5 flex items-center justify-between gap-4 text-right transition-colors"
          >
            <div className="min-w-0 flex-1">
              <div className="text-xs font-medium text-[#111111]/55">
                Next Service
              </div>
              <div className="font-display text-base font-bold text-[#111111] group-hover:text-[#1557F5] transition-colors truncate">
                {next.number} · {next.title}
              </div>
            </div>
            <div className="w-10 h-10 bg-white border border-[#EAEAEA] text-[#111111] group-hover:bg-[#1557F5] group-hover:text-white group-hover:border-[#1557F5] flex items-center justify-center transition-colors shrink-0">
              <ArrowRight className="w-4 h-4" />
            </div>
          </a>
        </div>
      </section>
    </div>
  );
};
