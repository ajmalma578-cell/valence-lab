import React from 'react';
import { ProcessSection } from '../components/ProcessSection';
import { CtaBannerSection } from '../components/CtaBannerSection';
import { SubpageHeader } from '../components/SubpageHeader';
import { AppRoute } from '../utils/router';

interface ProcessPageProps {
  onNavigate: (sectionId: string) => void;
  onNavigateRoute: (route: AppRoute) => void;
}

export const ProcessPage: React.FC<ProcessPageProps> = ({
  onNavigate,
  onNavigateRoute,
}) => {
  return (
    <div className="bg-[#FAF9F8]">
      <SubpageHeader
        breadcrumbs={[
          { label: 'Home', route: { page: 'home' } },
          { label: 'Process' },
        ]}
        onNavigateRoute={onNavigateRoute}
      />

      {/* Full Interactive 3D Electric-Blue Light Bulb Process Section */}
      <ProcessSection onNavigate={onNavigate} />

      <CtaBannerSection onNavigate={onNavigate} />
    </div>
  );
};
