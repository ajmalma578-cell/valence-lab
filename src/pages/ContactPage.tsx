import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ContactSection } from '../components/ContactSection';
import { SubpageHeader } from '../components/SubpageHeader';
import { VALENCE_INSTAGRAM_DM_URL } from '../data/valenceData';
import { AppRoute } from '../utils/router';

interface ContactPageProps {
  prefilledService: string;
  onNavigateRoute: (route: AppRoute) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  prefilledService,
  onNavigateRoute,
}) => {
  return (
    <div className="bg-[#FAF9F8]">
      <SubpageHeader
        breadcrumbs={[
          { label: 'Home', route: { page: 'home' } },
          { label: 'Contact' },
        ]}
        onNavigateRoute={onNavigateRoute}
      />

      <ContactSection prefilledService={prefilledService} />

      {/* Direct Fast-Track Instagram DM Callout */}
      <section className="pb-16 md:pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-none bg-white border border-[#EAEAEA] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1557F5]">
                DIRECT MESSAGE
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#111111]">
                Prefer a quick direct conversation?
              </h2>
              <p className="text-sm text-[#111111]/70">
                Message VALENCE LAB directly on Instagram to discuss timelines, scope, and
                availability.
              </p>
            </div>

            <a
              href={VALENCE_INSTAGRAM_DM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-none bg-[#1557F5] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Message on Instagram</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
