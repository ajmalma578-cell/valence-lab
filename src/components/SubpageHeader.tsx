import React from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { AppRoute, routeToHash } from '../utils/router';

export interface BreadcrumbItem {
  label: string;
  route?: AppRoute;
}

interface SubpageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigateRoute: (route: AppRoute) => void;
  backLabel?: string;
  backRoute?: AppRoute;
}

export const SubpageHeader: React.FC<SubpageHeaderProps> = ({
  breadcrumbs,
  onNavigateRoute,
  backLabel = 'Back to Home',
  backRoute = { page: 'home' },
}) => {
  const handleRouteClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute
  ) => {
    e.preventDefault();
    onNavigateRoute(route);
  };

  return (
    <div className="border-b border-[#EAEAEA] bg-[#FAF9F8]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <a
          href={routeToHash(backRoute)}
          onClick={(e) => handleRouteClick(e, backRoute)}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#111111]/75 hover:text-[#1557F5] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1557F5]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{backLabel}</span>
        </a>

        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#111111]/55"
        >
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <React.Fragment key={`${crumb.label}-${idx}`}>
                {idx > 0 && (
                  <ChevronRight
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[#111111]/30 shrink-0"
                  />
                )}
                {crumb.route && !isLast ? (
                  <a
                    href={routeToHash(crumb.route)}
                    onClick={(e) => handleRouteClick(e, crumb.route!)}
                    className="hover:text-[#1557F5] transition-colors whitespace-nowrap"
                  >
                    {crumb.label}
                  </a>
                ) : (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className={
                      isLast
                        ? 'font-semibold text-[#111111] whitespace-nowrap'
                        : 'whitespace-nowrap'
                    }
                  >
                    {crumb.label}
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
