import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ProjectsSection } from '../components/ProjectsSection';
import { CtaBannerSection } from '../components/CtaBannerSection';
import { SubpageHeader } from '../components/SubpageHeader';
import { SERVICES_DATA, ServiceItem } from '../data/valenceData';
import { AppRoute, routeToHash } from '../utils/router';

interface ProjectsPageProps {
  onNavigate: (sectionId: string) => void;
  onNavigateRoute: (route: AppRoute) => void;
  onSelectServiceDetail: (service: ServiceItem) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onNavigate,
  onNavigateRoute,
  onSelectServiceDetail,
}) => {
  return (
    <div className="bg-[#FAF9F8]">
      <SubpageHeader
        breadcrumbs={[
          { label: 'Home', route: { page: 'home' } },
          { label: 'Projects' },
        ]}
        onNavigateRoute={onNavigateRoute}
      />

      {/* Existing Signature Links-Only Work Showcase */}
      <ProjectsSection />

      {/* Capabilities Cross-Navigation Strip */}
      <section className="py-14 md:py-18 border-t border-[#EAEAEA] bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1557F5]">
                EXPLORE CAPABILITIES
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111]">
                What We Build Across Industries
              </h2>
            </div>

            <a
              href={routeToHash({ page: 'services' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute({ page: 'services' });
              }}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1557F5] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
            >
              <span>All Services</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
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
                className="group rounded-none bg-[#FAF9F8] border border-[#EAEAEA] hover:border-[#1557F5] p-5 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2">
                  <span className="font-mono-num text-xs font-bold text-[#1557F5]">
                    {service.number}
                  </span>
                  <h3 className="font-display text-base font-extrabold text-[#111111] group-hover:text-[#1557F5] transition-colors">
                    {service.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111111]/65 group-hover:text-[#1557F5] transition-colors">
                  <span>Inspect</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CtaBannerSection onNavigate={onNavigate} />
    </div>
  );
};
