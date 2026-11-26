import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { AboutEcosystem3D } from '../components/AboutEcosystem3D';
import { SubpageHeader } from '../components/SubpageHeader';
import {
  SERVICES_DATA,
  ServiceItem,
  VALENCE_INSTAGRAM_DM_URL,
  WHY_CHOOSE_US_DATA,
} from '../data/valenceData';
import { AppRoute, routeToHash } from '../utils/router';
import { useInteractive3D } from '../utils/useInteractive3D';

interface AboutPageProps {
  onNavigate: (sectionId: string) => void;
  onNavigateRoute: (route: AppRoute) => void;
  onSelectServiceDetail: (service: ServiceItem) => void;
  onPrefillService: (serviceTitle: string) => void;
}

const STUDIO_PILLARS = [
  {
    index: '01',
    title: 'Clarity Before Decoration',
    detail:
      'Every grid, headline, and interaction earns its place by helping your audience understand what you offer and act on it.',
  },
  {
    index: '02',
    title: 'Built for Real-World Speed',
    detail:
      'Clean semantic markup, responsive screen systems, and lightweight motion ensure fast first paint on mobile and desktop.',
  },
  {
    index: '03',
    title: 'Engineered Around Your Workflow',
    detail:
      'Whether a flagship site or an internal ERP platform, we shape software around how your business actually operates.',
  },
] as const;

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigateRoute,
  onSelectServiceDetail,
}) => {
  const { prefersReducedMotion } = useInteractive3D();
  const [selectedBlueprintId, setSelectedBlueprintId] = useState<string>(
    SERVICES_DATA[0].id
  );

  const activeService =
    SERVICES_DATA.find((service) => service.id === selectedBlueprintId) ??
    SERVICES_DATA[0];

  return (
    <div className="bg-[#FAF9F8]">
      <SubpageHeader
        breadcrumbs={[
          { label: 'Home', route: { page: 'home' } },
          { label: 'About' },
        ]}
        onNavigateRoute={onNavigateRoute}
      />

      {/* 1. Editorial Studio Monograph Hero (Distinct layout, unified VALENCE LAB theme) */}
      <section className="bg-[#FAF9F8] text-[#111111] pt-14 pb-16 md:pt-20 md:pb-24 border-b border-[#EAEAEA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1557F5] tracking-wide">
                <span>About VALENCE LAB</span>
                <span aria-hidden="true">·</span>
                <span>Digital Solutions Studio</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] leading-[1.06] headline-balance">
                We build digital foundations that make businesses unmistakable.
              </h1>

              <p className="text-base sm:text-lg text-[#111111]/72 leading-relaxed max-w-2xl">
                At VALENCE LAB, we pair sharp visual direction with dependable software
                engineering — turning ambitious ideas into websites, storefronts, custom
                ERP consoles, and search-ready platforms built to last.
              </p>
            </div>

            {/* Right Studio Ledger */}
            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#EAEAEA] pt-8 lg:pt-0 lg:pl-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="font-mono-num text-3xl font-extrabold text-[#111111]">
                    05
                  </div>
                  <div className="text-xs text-[#111111]/60 mt-1">
                    Core Digital Disciplines
                  </div>
                </div>
                <div>
                  <div className="font-mono-num text-3xl font-extrabold text-[#1557F5]">
                    04
                  </div>
                  <div className="text-xs text-[#111111]/60 mt-1">
                    Structured Delivery Stages
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#EAEAEA] flex flex-wrap items-center gap-3">
                <a
                  href={routeToHash({ page: 'projects' })}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute({ page: 'projects' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#1557F5] text-white text-xs font-bold tracking-wide hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View Selected Work</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={VALENCE_INSTAGRAM_DM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-3 bg-white border-2 border-[#111111] text-[#111111] text-xs font-bold tracking-wide hover:border-[#1557F5] hover:text-[#1557F5] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Studio Philosophy & Interactive 3D Ecosystem Stage */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left: Numbered Editorial Philosophy Rows */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#1557F5]">
                  01. How We Think
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111] leading-[1.1] headline-balance">
                  Crafted with restraint, engineered for longevity.
                </h2>
                <p className="text-base text-[#111111]/72 leading-relaxed">
                  Generic templates blur brands together. We approach every engagement from
                  first principles — aligning interface architecture, typography, and
                  performance directly with your commercial goals.
                </p>
              </div>

              <div className="divide-y divide-[#EAEAEA] border-t border-b border-[#EAEAEA]">
                {STUDIO_PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="py-5 grid grid-cols-12 gap-4 items-start"
                  >
                    <span className="col-span-2 font-mono-num text-sm font-bold text-[#1557F5] pt-0.5">
                      {pillar.index}
                    </span>
                    <div className="col-span-10 space-y-1.5">
                      <h3 className="font-display text-lg font-bold text-[#111111]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-[#111111]/70 leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Interactive 3D Ecosystem framed cleanly */}
            <div className="lg:col-span-6">
              <div className="bg-[#FAF9F8] border border-[#EAEAEA] p-4 sm:p-6">
                <div className="flex items-center justify-between pb-4 mb-2 border-b border-[#EAEAEA] text-xs text-[#111111]/60">
                  <span className="font-semibold text-[#111111]">
                    VALENCE LAB Software Ecosystem
                  </span>
                  <span>Drag to rotate · Interactive 3D</span>
                </div>
                <AboutEcosystem3D
                  isVisible={true}
                  prefersReducedMotion={prefersReducedMotion}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Solution Blueprint Workbench */}
      <section
        aria-labelledby="blueprint-heading"
        className="py-16 md:py-24 border-t border-[#EAEAEA] bg-[#FAF9F8]"
      >
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#1557F5]">
                02. Solution Blueprints
              </p>
              <h2
                id="blueprint-heading"
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111] leading-[1.1] headline-balance"
              >
                Inspect how we architect each capability.
              </h2>
              <p className="text-base text-[#111111]/70 leading-relaxed">
                Select any discipline to review its deliverables, technical standards, and
                ideal business fit.
              </p>
            </div>

            <a
              href={routeToHash({ page: 'services' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute({ page: 'services' });
              }}
              className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#1557F5] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div
              role="tablist"
              aria-label="Solution Blueprint Capabilities"
              className="lg:col-span-4 flex flex-col divide-y divide-[#EAEAEA] border border-[#EAEAEA] bg-white"
            >
              {SERVICES_DATA.map((service) => {
                const isSelected = service.id === activeService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedBlueprintId(service.id)}
                    className={`w-full text-left px-5 py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1557F5] ${
                      isSelected
                        ? 'bg-[#1557F5] text-white'
                        : 'bg-white text-[#111111] hover:bg-[#FAF9F8]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-mono-num text-xs font-bold shrink-0 ${
                          isSelected ? 'text-white/80' : 'text-[#1557F5]'
                        }`}
                      >
                        {service.number}
                      </span>
                      <span className="font-display text-sm font-bold truncate">
                        {service.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isSelected ? 'text-white translate-x-0.5' : 'text-[#111111]/35'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              aria-label={`${activeService.title} blueprint details`}
              className="lg:col-span-8 border border-[#EAEAEA] bg-white p-7 sm:p-10 space-y-8"
            >
              <div className="space-y-2 pb-6 border-b border-[#EAEAEA]">
                <div className="font-mono-num text-xs font-semibold text-[#1557F5]">
                  Blueprint {activeService.number} · {activeService.title}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                  {activeService.title}
                </h3>
                <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed max-w-2xl">
                  {activeService.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold text-[#111111]/55">
                    Key Deliverables
                  </h4>
                  <ul className="space-y-2.5">
                    {activeService.deliverables.map((item) => (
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

                <div className="space-y-3">
                  <h4 className="text-xs font-semibold text-[#111111]/55">
                    Architecture Focus
                  </h4>
                  <ul className="space-y-2.5">
                    {activeService.architectureHighlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-[#111111]/80 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="font-mono-num text-xs font-bold text-[#1557F5] mt-0.5 shrink-0"
                        >
                          —
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-[#EAEAEA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[#111111]/70 max-w-md">
                  <span className="font-bold text-[#111111]">Ideal for: </span>
                  {activeService.idealFor}
                </p>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectServiceDetail(activeService)}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#1557F5] text-white text-xs font-bold tracking-wide hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Open Service Detail</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={VALENCE_INSTAGRAM_DM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-3 bg-white border border-[#EAEAEA] text-[#111111] text-xs font-bold tracking-wide hover:border-[#1557F5] hover:text-[#1557F5] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Discuss</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Studio Standards Matrix (Editorial Hairline Grid — Distinct from Homepage Collapsible Accordion) */}
      <section className="py-16 md:py-24 border-t border-[#EAEAEA] bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#1557F5]">
              03. Working Standards
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111] leading-[1.1] headline-balance">
              Six commitments behind every launch.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#EAEAEA] bg-[#FAF9F8]">
            {WHY_CHOOSE_US_DATA.map((item) => (
              <div
                key={item.id}
                className="p-7 sm:p-8 border-r border-b border-[#EAEAEA] space-y-3"
              >
                <span className="font-mono-num text-xs font-bold text-[#1557F5]">
                  {item.number}
                </span>
                <h3 className="font-display text-lg font-extrabold text-[#111111]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#111111]/72 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Quiet Editorial Next-Step Strip */}
      <section className="border-t border-[#EAEAEA] bg-[#FAF9F8] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="text-xs font-semibold text-[#1557F5]">
              Continue Exploring
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
              See how our four-stage process turns concepts into live products.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={routeToHash({ page: 'process' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute({ page: 'process' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1557F5] text-white text-xs font-bold tracking-wide hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Read Our Playbook</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={routeToHash({ page: 'contact' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute({ page: 'contact' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-white border-2 border-[#111111] text-[#111111] text-xs font-bold tracking-wide hover:border-[#1557F5] hover:text-[#1557F5] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Start a Project</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
