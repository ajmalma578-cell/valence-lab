import React, { useEffect } from 'react';
import { X, CheckCircle2, ArrowRight, Layers } from 'lucide-react';
import { ServiceItem, ProjectDemoItem, VALENCE_INSTAGRAM_DM_URL } from '../data/valenceData';

interface DetailModalProps {
  selectedService: ServiceItem | null;
  selectedProject: ProjectDemoItem | null;
  onClose: () => void;
  onPrefillService: (serviceTitle: string) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  selectedService,
  selectedProject,
  onClose,
  onPrefillService,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (selectedService || selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedService, selectedProject, onClose]);

  if (!selectedService && !selectedProject) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        selectedService
          ? `${selectedService.title} Service Architecture`
          : `${selectedProject?.title} Demonstration Preview`
      }
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111111]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-none bg-white border-2 border-[#EAEAEA] p-6 sm:p-9 shadow-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#EAEAEA]">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#1557F5]">
              {selectedService
                ? `VALENCE LAB Service Pillar · ${selectedService.number}`
                : `${selectedProject?.category} · ${selectedProject?.label}`}
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111] mt-1">
              {selectedService ? selectedService.title : selectedProject?.title}
            </h3>
          </div>

          <button
            type="button"
            aria-label="Close detail dialog"
            onClick={onClose}
            className="w-10 h-10 rounded-none bg-[#FAF9F8] border border-[#EAEAEA] text-[#111111] hover:border-[#1557F5] hover:text-[#1557F5] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {selectedService && (
          <div className="py-6 space-y-6">
            <p className="text-base text-[#111111]/80 leading-relaxed">
              {selectedService.summary}
            </p>

            <div className="rounded-none bg-[#FAF9F8] border border-[#EAEAEA] p-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#111111]/60">
                Core Deliverables
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedService.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm font-medium text-[#111111]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1557F5] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#111111]/60">
                Technical &amp; UX Highlights
              </p>
              <ul className="space-y-2">
                {selectedService.architectureHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-[#111111]/80"
                  >
                    <Layers className="w-4 h-4 text-[#1557F5] shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#EAEAEA] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-none border border-[#EAEAEA] text-xs font-bold text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
              >
                Close Preview
              </button>

              <a
                href={VALENCE_INSTAGRAM_DM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-[#1557F5] text-white text-xs font-bold hover:bg-[#111111] transition-colors cursor-pointer"
              >
                <span>Select {selectedService.title} for My Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        {selectedProject && (
          <div className="py-6 space-y-6">
            <div className="aspect-16/9 w-full rounded-none overflow-hidden bg-[#FAF9F8] border border-[#EAEAEA]">
              <img
                src={selectedProject.imagePath}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-sm sm:text-base text-[#111111]/80 leading-relaxed">
              {selectedProject.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-none bg-[#FAF9F8] border border-[#EAEAEA]">
                <span className="text-xs text-[#111111]/55 block">Layout System</span>
                <strong className="text-xs font-bold text-[#111111] mt-1 block">
                  {selectedProject.interactiveSpecs.layoutSystem}
                </strong>
              </div>
              <div className="p-4 rounded-none bg-[#FAF9F8] border border-[#EAEAEA]">
                <span className="text-xs text-[#111111]/55 block">Primary User Flow</span>
                <strong className="text-xs font-bold text-[#111111] mt-1 block">
                  {selectedProject.interactiveSpecs.primaryFlow}
                </strong>
              </div>
              <div className="p-4 rounded-none bg-[#FAF9F8] border border-[#EAEAEA]">
                <span className="text-xs text-[#111111]/55 block">Responsive Target</span>
                <strong className="text-xs font-bold text-[#111111] mt-1 block">
                  {selectedProject.interactiveSpecs.responsiveTarget}
                </strong>
              </div>
            </div>

            <div className="rounded-none bg-[#FAF9F8] border border-[#EAEAEA] p-5 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#111111]/60">
                Demonstration Modules Included
              </p>
              <ul className="space-y-2">
                {selectedProject.keyModules.map((mod) => (
                  <li
                    key={mod}
                    className="flex items-center gap-2 text-sm font-medium text-[#111111]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1557F5] shrink-0" />
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#EAEAEA] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-none border border-[#EAEAEA] text-xs font-bold text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
              >
                Close Demo Modal
              </button>

              <a
                href={VALENCE_INSTAGRAM_DM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-[#1557F5] text-white text-xs font-bold hover:bg-[#111111] transition-colors cursor-pointer"
              >
                <span>Start a Similar {selectedProject.category}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
