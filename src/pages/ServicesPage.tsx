import React from 'react';
import {
  ArrowRight,
  Check,
  Cpu,
  Globe,
  Search,
  ShoppingBag,
  UserCheck,
} from 'lucide-react';
import { SERVICES_DATA, ServiceItem } from '../data/valenceData';
import { AppRoute, routeToHash } from '../utils/router';
import { SubpageHeader } from '../components/SubpageHeader';
import { CtaBannerSection } from '../components/CtaBannerSection';

interface ServicesPageProps {
  onNavigate: (sectionId: string) => void;
  onNavigateRoute: (route: AppRoute) => void;
  onSelectServiceDetail: (service: ServiceItem) => void;
  onPrefillService: (serviceTitle: string) => void;
}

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
  onNavigate,
  onNavigateRoute,
  onSelectServiceDetail,
  onPrefillService,
}) => {
  return (
    <div className="bg-[#FAF9F8]">
      <SubpageHeader
        breadcrumbs={[
          { label: 'Home', route: { page: 'home' } },
          { label: 'Services' },
        ]}
        onNavigateRoute={onNavigateRoute}
      />

      {/* Editorial Services Hero */}
      <section className="pt-12 pb-10 md:pt-16 md:pb-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-bold tracking-wider uppercase text-[#1557F5]">
              VALENCE LAB · CAPABILITIES (01 — 05)
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] leading-[1.06] headline-balance">
              DIGITAL SOLUTIONS ENGINEERED TO STAND OUT.
            </h1>
            <p className="text-base sm:text-lg text-[#111111]/75 leading-relaxed max-w-2xl">
              From flagship corporate websites and customised ERP platforms to modern
              e-commerce storefronts, personal portfolios, and technical SEO — select any
              capability below to inspect its full blueprint.
            </p>
          </div>
        </div>
      </section>

      {/* Structured Service Cards Grid */}
      <section aria-label="VALENCE LAB Services Catalog" className="pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {SERVICES_DATA.map((service, index) => {
              const isFullSpan =
                SERVICES_DATA.length % 2 === 1 && index === SERVICES_DATA.length - 1;
              return (
                <article
                  key={service.id}
                  data-testid={`services-page-card-${service.id}`}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty(
                      '--svc-mx',
                      `${(e.clientX - rect.left).toFixed(1)}px`
                    );
                    e.currentTarget.style.setProperty(
                      '--svc-my',
                      `${(e.clientY - rect.top).toFixed(1)}px`
                    );
                  }}
                  className={`vl-service-card-hover group relative overflow-hidden rounded-none bg-white border border-[#EAEAEA] p-7 sm:p-9 flex flex-col justify-between gap-8 ${
                    isFullSpan ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className={isFullSpan ? 'relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start' : 'relative z-10 space-y-6'}>
                    <div className={isFullSpan ? 'lg:col-span-6 space-y-4' : 'space-y-4'}>
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-mono-num text-xs font-bold tracking-wider text-[#1557F5]">
                          {service.number}
                        </span>
                        <div className="w-10 h-10 rounded-none bg-[#FAF9F8] border border-[#EAEAEA] text-[#1557F5] group-hover:bg-[#1557F5] group-hover:text-white group-hover:border-[#1557F5] transition-colors flex items-center justify-center shrink-0">
                          {renderServiceIcon(service.iconName)}
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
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
                        </h2>
                        <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed">
                          {service.summary}
                        </p>
                      </div>
                    </div>

                    <div className={isFullSpan ? 'lg:col-span-6 space-y-5' : 'space-y-5'}>
                      <div className="pt-4 border-t border-[#EAEAEA] lg:pt-0 lg:border-t-0 md:pt-4 md:border-t">
                        <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#111111]/50 mb-3">
                          Included Deliverables
                        </h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-[#111111]/85"
                            >
                              <Check className="w-4 h-4 text-[#1557F5] mt-0.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p className="text-xs text-[#111111]/65 leading-relaxed">
                        <span className="font-bold text-[#111111]">Ideal for: </span>
                        {service.idealFor}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 pt-5 border-t border-[#EAEAEA] flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={routeToHash({
                        page: 'service-detail',
                        serviceId: service.id,
                      })}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectServiceDetail(service);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-none bg-[#1557F5] text-white text-xs font-bold tracking-wider uppercase hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onPrefillService(service.title)}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-none bg-[#FAF9F8] border border-[#EAEAEA] text-[#111111] text-xs font-bold tracking-wider uppercase hover:border-[#1557F5] hover:text-[#1557F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Request Brief</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Process Link Bar */}
          <div className="mt-10 rounded-none bg-white border border-[#EAEAEA] p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1557F5]">
                HOW WE WORK
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#111111]">
                Every service follows our 4-stage delivery workflow.
              </h2>
              <p className="text-sm text-[#111111]/70">
                Discover, Design, Develop, and Launch — engineered for clarity and on-time
                delivery.
              </p>
            </div>
            <a
              href={routeToHash({ page: 'process' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute({ page: 'process' });
              }}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-none bg-[#111111] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1557F5] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Our Process</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <CtaBannerSection onNavigate={onNavigate} />
    </div>
  );
};
