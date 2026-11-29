import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  LIVE_PROJECTS_DATA,
  LIVE_PROJECT_FILTER_GROUPS,
  LiveProjectFilterGroup,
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

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onNavigateRoute,
  onSelectServiceDetail,
  onPrefillService,
}) => {
  const [activeFilter, setActiveFilter] = useState<LiveProjectFilterGroup>('All Work');

  const visibleProjects =
    activeFilter === 'All Work'
      ? LIVE_PROJECTS_DATA
      : LIVE_PROJECTS_DATA.filter((project) => project.filterGroup === activeFilter);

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

      {/* 1. Editorial Exhibition Masthead + Category Filter Bar */}
      <section className="pt-12 pb-10 md:pt-16 md:pb-12 border-b border-[#EAEAEA] bg-[#FAF9F8]">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1557F5]">
                <span>VALENCE LAB Portfolio</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">
                  {LIVE_PROJECTS_DATA.length} Live Client Launches
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] leading-[1.06] headline-balance">
                Live websites engineered for real businesses.
              </h1>

              <p className="text-base sm:text-lg text-[#111111]/72 leading-relaxed max-w-2xl">
                Every project below is a shipped production website live on the web across
                e-commerce, architecture, real estate, engineering, creative studios, and
                experiential brands.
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

          {/* Interactive Discipline Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by industry"
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            {LIVE_PROJECT_FILTER_GROUPS.map((group) => {
              const isSelected = activeFilter === group;
              const count =
                group === 'All Work'
                  ? LIVE_PROJECTS_DATA.length
                  : LIVE_PROJECTS_DATA.filter((p) => p.filterGroup === group).length;

              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(group)}
                  className={`px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1557F5] text-white'
                      : 'bg-white border border-[#EAEAEA] text-[#111111]/70 hover:border-[#1557F5] hover:text-[#1557F5]'
                  }`}
                >
                  {group} <span className="font-mono-num opacity-75 ml-1">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Live Client Launches Exhibition Grid */}
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#1557F5]">
                01. Shipped Production Work
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
                {activeFilter === 'All Work'
                  ? 'All live client websites.'
                  : `${activeFilter} launches.`}
              </h2>
            </div>
            <p className="text-xs font-mono-num text-[#111111]/55">
              Showing {visibleProjects.length} of {LIVE_PROJECTS_DATA.length} live sites
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="group border border-[#EAEAEA] bg-[#FAF9F8] flex flex-col justify-between overflow-hidden hover:border-[#1557F5] transition-colors"
              >
                {/* Live Website Screenshot Frame */}
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.name} (${project.displayUrl})`}
                  className="block aspect-16/10 w-full bg-[#FAF9F8] border-b border-[#EAEAEA] overflow-hidden relative"
                >
                  <img
                    src={project.imagePath}
                    alt={`${project.name} — ${project.tagline}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </a>

                {/* Project Summary & Actions */}
                <div className="p-6 space-y-5 flex-1 flex flex-col justify-between bg-white">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 text-[#111111]/55 min-w-0">
                        <span className="font-mono-num font-bold text-[#1557F5] shrink-0">
                          {project.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{project.category}</span>
                      </div>
                      <span className="font-mono-num text-[11px] text-[#111111]/45 truncate">
                        {project.displayUrl}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl font-extrabold tracking-tight text-[#111111] group-hover:text-[#1557F5] transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-sm text-[#111111]/72 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pt-3 border-t border-[#EAEAEA]">
                      {project.highlights.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-xs text-[#111111]/82"
                        >
                          <Check className="w-3.5 h-3.5 text-[#1557F5] mt-0.5 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#EAEAEA] flex items-center justify-between gap-3">
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#1557F5] text-white text-xs font-bold tracking-wide hover:bg-[#111111] transition-colors whitespace-nowrap"
                    >
                      <span>Visit Live Site</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleRequestSimilar(project.serviceId)}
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

      {/* 3. Capabilities Cross-Navigation Strip */}
      <section className="py-14 border-t border-[#EAEAEA] bg-[#FAF9F8]">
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
                className="group bg-white hover:bg-[#FAF9F8] border-r border-b border-[#EAEAEA] p-5 flex flex-col justify-between gap-4 transition-colors"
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
