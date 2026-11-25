import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { AboutSection } from '../components/AboutSection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { CtaBannerSection } from '../components/CtaBannerSection';
import { SubpageHeader } from '../components/SubpageHeader';
import {
  SERVICES_DATA,
  ServiceItem,
  VALENCE_INSTAGRAM_DM_URL,
} from '../data/valenceData';
import { AppRoute, routeToHash } from '../utils/router';

interface AboutPageProps {
  onNavigate: (sectionId: string) => void;
  onNavigateRoute: (route: AppRoute) => void;
  onSelectServiceDetail: (service: ServiceItem) => void;
  onPrefillService: (serviceTitle: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onNavigateRoute,
  onSelectServiceDetail,
  onPrefillService,
}) => {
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

      {/* Core About Section with Preserved Copy & 3D Interactive Software Ecosystem */}
      <AboutSection
        onNavigate={onNavigate}
        onPrefillService={onPrefillService}
        isStandalonePage={false}
      />

      {/* Interactive Solution Blueprint — Exclusive to the About Subpage */}
      <section
        aria-labelledby="blueprint-heading"
        className="py-14 md:py-20 border-t border-[#EAEAEA] bg-white"
      >
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-bold tracking-wider uppercase text-[#1557F5]">
                INTERACTIVE SOLUTION BLUEPRINT
              </div>
              <h2
                id="blueprint-heading"
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111] leading-[1.1] headline-balance"
              >
                EXPLORE HOW WE ARCHITECT EACH SOLUTION.
              </h2>
              <p className="text-base text-[#111111]/70 leading-relaxed">
                Select a capability below to inspect deliverables, technical focus, and who
                each VALENCE LAB engagement is engineered for.
              </p>
            </div>

            <a
              href={routeToHash({ page: 'services' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute({ page: 'services' });
              }}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1557F5] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Full Services Index</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Selector Column */}
            <div
              role="tablist"
              aria-label="Solution Blueprint Capabilities"
              className="lg:col-span-4 flex flex-col divide-y divide-[#EAEAEA] border border-[#EAEAEA] rounded-none overflow-hidden bg-[#FAF9F8]"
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
                        : 'bg-[#FAF9F8] text-[#111111] hover:bg-white'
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

            {/* Right Interactive Blueprint Details */}
            <div
              role="tabpanel"
              aria-label={`${activeService.title} blueprint details`}
              className="lg:col-span-8 rounded-none border border-[#EAEAEA] bg-[#FAF9F8] p-7 sm:p-9 space-y-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#EAEAEA]">
                <div className="space-y-2 max-w-2xl">
                  <div className="font-mono-num text-xs font-bold uppercase tracking-wider text-[#1557F5]">
                    BLUEPRINT {activeService.number} · {activeService.title}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                    {activeService.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed">
                    {activeService.summary}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#111111]/55">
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
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#111111]/55">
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
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-none bg-[#1557F5] text-white text-xs font-bold tracking-wider uppercase hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Open Service Detail</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={VALENCE_INSTAGRAM_DM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-3 rounded-none bg-white border border-[#EAEAEA] text-[#111111] text-xs font-bold tracking-wider uppercase hover:border-[#1557F5] hover:text-[#1557F5] transition-colors whitespace-nowrap shrink-0"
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

      <WhyChooseUsSection />
      <CtaBannerSection onNavigate={onNavigate} />
    </div>
  );
};
