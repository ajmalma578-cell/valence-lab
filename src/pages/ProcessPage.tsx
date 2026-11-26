import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Compass,
  Layers,
  Rocket,
} from 'lucide-react';
import { VALENCE_INSTAGRAM_DM_URL } from '../data/valenceData';
import { AppRoute, routeToHash } from '../utils/router';
import { SubpageHeader } from '../components/SubpageHeader';

interface ProcessPageProps {
  onNavigate: (sectionId: string) => void;
  onNavigateRoute: (route: AppRoute) => void;
}

interface PlaybookStage {
  number: string;
  title: string;
  headline: string;
  summary: string;
  studioActions: readonly string[];
  clientInputs: readonly string[];
  qualityGate: string;
  icon: 'discover' | 'design' | 'develop' | 'launch';
}

const PLAYBOOK_STAGES: readonly PlaybookStage[] = [
  {
    number: '01',
    title: 'Discover',
    headline: 'Understand your business, goals, and requirements.',
    summary:
      'Every project begins with focused alignment. Before writing code or opening a design file, we define your target audience, core conversion actions, and technical scope.',
    studioActions: [
      'Audit existing digital presence or workflow bottlenecks',
      'Map sitemap, user journeys, and priority deliverables',
      'Define responsive targets and technical requirements',
    ],
    clientInputs: [
      'Business goals and primary customer profile',
      'Existing brand assets, references, or internal workflows',
    ],
    qualityGate: 'Approved scope blueprint & sitemap sign-off',
    icon: 'discover',
  },
  {
    number: '02',
    title: 'Design',
    headline: 'Transform ideas into intuitive, distinctive interfaces.',
    summary:
      'We craft clear visual hierarchy, deliberate typography, and interactive screen layouts calibrated for both desktop impact and effortless mobile thumb navigation.',
    studioActions: [
      'Establish visual direction, type scale, and color restraint',
      'Design key desktop and mobile layouts with clear CTA flows',
      'Refine interactive states, hover cues, and micro-motion',
    ],
    clientInputs: [
      'Structured review feedback on visual direction and copy',
      'Confirmation of final section structure and priorities',
    ],
    qualityGate: 'Approved visual system & responsive screen design',
    icon: 'design',
  },
  {
    number: '03',
    title: 'Develop',
    headline: 'Engineer fast, responsive, and maintainable solutions.',
    summary:
      'We translate approved designs into clean, semantic production code — engineered for speed, accessibility, keyboard navigation, and rock-solid layout stability.',
    studioActions: [
      'Build modular, clean TypeScript and semantic HTML5 architecture',
      'Implement smooth, reduced-motion-aware interactions',
      'Verify responsive geometry across desktop, tablet, and phone',
    ],
    clientInputs: [
      'Hands-on walkthrough of the live staging build',
      'Verification of forms, links, and operational workflows',
    ],
    qualityGate: 'Cross-device QA pass & zero layout or console defects',
    icon: 'develop',
  },
  {
    number: '04',
    title: 'Launch',
    headline: 'Verify, optimize, and publish to the world.',
    summary:
      'We run final speed tuning, metadata verification, and production deployment so your website, storefront, or custom software goes live cleanly without friction.',
    studioActions: [
      'Final Core Web Vitals, SEO metadata, and accessibility checks',
      'Production deployment, domain configuration, and live smoke test',
      'Clean handover documentation for ongoing updates',
    ],
    clientInputs: [
      'Domain / DNS access confirmation for go-live cutover',
      'Final launch approval after live URL verification',
    ],
    qualityGate: 'Live production verification & smooth handover',
    icon: 'launch',
  },
] as const;

const DELIVERY_FAQS = [
  {
    question: 'How do we kick off a new project with VALENCE LAB?',
    answer:
      'Submit a project brief through our Contact Desk or message us directly on Instagram (@valence.lab). We review your goals, clarify scope during Discover, and map out the exact four-stage plan before building.',
  },
  {
    question: 'Can we review the design before engineering begins?',
    answer:
      'Yes. Stage 02 (Design) concludes with an explicit design sign-off gate so typography, layout structure, and user flows are confirmed before full engineering starts in Stage 03.',
  },
  {
    question: 'Will the finished build work cleanly on both mobile and desktop?',
    answer:
      'Every project is engineered and verified across desktop monitors, tablets, and mobile phones with accessible touch targets and zero horizontal overflow.',
  },
  {
    question: 'Do you handle both websites and custom internal software?',
    answer:
      'Yes. Our four-stage workflow adapts seamlessly across Business Websites, Customised ERP platforms, E-commerce storefronts, Personal Portfolios, and Technical SEO engagements.',
  },
] as const;

const renderStageIcon = (icon: PlaybookStage['icon']) => {
  switch (icon) {
    case 'discover':
      return <Compass className="w-5 h-5" strokeWidth={1.8} />;
    case 'design':
      return <Layers className="w-5 h-5" strokeWidth={1.8} />;
    case 'develop':
      return <Code2 className="w-5 h-5" strokeWidth={1.8} />;
    case 'launch':
      return <Rocket className="w-5 h-5" strokeWidth={1.8} />;
  }
};

export const ProcessPage: React.FC<ProcessPageProps> = ({ onNavigateRoute }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeStage = PLAYBOOK_STAGES[activeIndex];
  const progressPercent = ((activeIndex + 1) / PLAYBOOK_STAGES.length) * 100;

  return (
    <div className="bg-[#FAF9F8]">
      <SubpageHeader
        breadcrumbs={[
          { label: 'Home', route: { page: 'home' } },
          { label: 'Process' },
        ]}
        onNavigateRoute={onNavigateRoute}
      />

      {/* 1. Playbook Hero + Interactive Phase Jump Bar (Unified VALENCE LAB Theme) */}
      <section className="bg-[#FAF9F8] text-[#111111] pt-12 pb-14 md:pt-18 md:pb-20 border-b border-[#EAEAEA]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1557F5]">
                <span>VALENCE LAB Delivery Playbook</span>
                <span aria-hidden="true">·</span>
                <span>4 Structured Stages</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] leading-[1.06] headline-balance">
                From initial concept to polished launch without guesswork.
              </h1>

              <p className="text-base sm:text-lg text-[#111111]/72 leading-relaxed max-w-2xl">
                Every website, storefront, and custom ERP system moves through four
                transparent milestones — each with clear deliverables and a verification
                gate before advancing.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={routeToHash({ page: 'contact' })}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateRoute({ page: 'contact' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1557F5] text-white text-xs font-bold tracking-wide hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Start Stage 01 · Discover</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Interactive Hero Phase Jump Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#EAEAEA] divide-y sm:divide-y-0 sm:divide-x divide-[#EAEAEA] bg-white">
            {PLAYBOOK_STAGES.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={stage.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left px-5 py-4 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#1557F5] text-white'
                      : 'bg-white text-[#111111] hover:bg-[#FAF9F8]'
                  }`}
                >
                  <div
                    className={`font-mono-num text-xs font-bold ${
                      isSelected ? 'text-white/80' : 'text-[#1557F5]'
                    }`}
                  >
                    Stage {stage.number}
                  </div>
                  <div className="font-display text-base sm:text-lg font-extrabold mt-0.5">
                    {stage.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Interactive Two-Column Playbook Workbench */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Vertical Progress Rail */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-[#111111]/60">
                  <span>Workflow Progression</span>
                  <span className="font-mono-num text-[#1557F5]">
                    {activeStage.number} / 04
                  </span>
                </div>
                <div className="h-1.5 w-full bg-[#EAEAEA] overflow-hidden">
                  <div
                    className="h-full bg-[#1557F5] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Process Playbook Stages"
                className="border border-[#EAEAEA] divide-y divide-[#EAEAEA] bg-[#FAF9F8]"
              >
                {PLAYBOOK_STAGES.map((stage, idx) => {
                  const isCurrent = idx === activeIndex;
                  const isCompleted = idx < activeIndex;
                  return (
                    <button
                      key={stage.number}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => setActiveIndex(idx)}
                      className={`w-full text-left px-5 py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#1557F5] text-white'
                          : 'bg-[#FAF9F8] text-[#111111] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`w-8 h-8 flex items-center justify-center font-mono-num text-xs font-bold shrink-0 ${
                            isCurrent
                              ? 'bg-white/20 text-white'
                              : isCompleted
                                ? 'bg-[#1557F5]/10 text-[#1557F5]'
                                : 'bg-white border border-[#EAEAEA] text-[#111111]/65'
                          }`}
                        >
                          {stage.number}
                        </span>
                        <div className="min-w-0">
                          <div className="font-display text-sm font-extrabold truncate">
                            {stage.title}
                          </div>
                          <div
                            className={`text-xs truncate ${
                              isCurrent ? 'text-white/80' : 'text-[#111111]/55'
                            }`}
                          >
                            {stage.qualityGate}
                          </div>
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 ${
                          isCurrent ? 'text-white' : 'text-[#111111]/25'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right Deep Stage Dossier */}
            <div
              role="tabpanel"
              aria-label={`Stage ${activeStage.number}: ${activeStage.title}`}
              className="lg:col-span-8 bg-[#FAF9F8] border border-[#EAEAEA] p-7 sm:p-10 space-y-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#EAEAEA]">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-[#1557F5]">
                    <span className="font-mono-num">Stage {activeStage.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeStage.title}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111] leading-[1.12]">
                    {activeStage.headline}
                  </h2>
                  <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed">
                    {activeStage.summary}
                  </p>
                </div>

                <div className="w-12 h-12 bg-[#FAF9F8] border border-[#EAEAEA] text-[#1557F5] flex items-center justify-center shrink-0">
                  {renderStageIcon(activeStage.icon)}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold text-[#111111]/55">
                    What VALENCE LAB Executes
                  </h3>
                  <ul className="space-y-3">
                    {activeStage.studioActions.map((action) => (
                      <li
                        key={action}
                        className="flex items-start gap-2.5 text-sm font-medium text-[#111111]"
                      >
                        <Check className="w-4 h-4 text-[#1557F5] mt-0.5 shrink-0" />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-5">
                  <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-[#111111]/55">
                      What We Need From You
                    </h3>
                    <ul className="space-y-2.5">
                      {activeStage.clientInputs.map((input) => (
                        <li
                          key={input}
                          className="flex items-start gap-2.5 text-sm text-[#111111]/78"
                        >
                          <span
                            aria-hidden="true"
                            className="font-mono-num text-xs font-bold text-[#1557F5] mt-0.5 shrink-0"
                          >
                            —
                          </span>
                          <span>{input}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-white border border-[#EAEAEA] space-y-1">
                    <div className="text-[11px] font-semibold text-[#1557F5]">
                      Stage Exit Gate
                    </div>
                    <p className="text-sm font-bold text-[#111111]">
                      {activeStage.qualityGate}
                    </p>
                  </div>
                </div>
              </div>

              {/* Stage Stepper Footer */}
              <div className="pt-6 border-t border-[#EAEAEA] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={activeIndex === 0}
                    onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#EAEAEA] bg-[#FAF9F8] text-xs font-bold text-[#111111] hover:border-[#1557F5] hover:text-[#1557F5] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous Stage</span>
                  </button>

                  <button
                    type="button"
                    disabled={activeIndex === PLAYBOOK_STAGES.length - 1}
                    onClick={() =>
                      setActiveIndex((prev) =>
                        Math.min(PLAYBOOK_STAGES.length - 1, prev + 1)
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1557F5] text-white text-xs font-bold hover:bg-[#111111] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Next Stage</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <a
                  href={VALENCE_INSTAGRAM_DM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1557F5] hover:text-[#111111] transition-colors whitespace-nowrap"
                >
                  <span>Discuss Timeline on Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full Four-Stage Overview Strip */}
      <section className="py-14 md:py-18 border-t border-[#EAEAEA] bg-[#FAF9F8]">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold text-[#1557F5]">
              Full Journey Summary
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
              Four clear milestones from brief to live URL.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#EAEAEA] bg-white">
            {PLAYBOOK_STAGES.map((stage, idx) => (
              <div
                key={stage.number}
                className="p-6 border-r border-b border-[#EAEAEA] bg-white flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <span className="font-mono-num text-xs font-bold text-[#1557F5]">
                    {stage.number}
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-[#111111]">
                    {stage.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#111111]/72 leading-relaxed">
                    {stage.headline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="self-start text-xs font-bold text-[#1557F5] hover:text-[#111111] transition-colors cursor-pointer"
                >
                  {idx === activeIndex ? 'Currently Viewing' : 'Inspect Stage'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Practical Delivery FAQ Accordion */}
      <section className="py-16 md:py-20 border-t border-[#EAEAEA] bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-semibold text-[#1557F5]">
              Common Questions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111] leading-[1.12]">
              Answers before you start.
            </h2>
            <p className="text-sm text-[#111111]/70 leading-relaxed">
              Have a specific workflow or technical question? Send us a brief directly.
            </p>
            <div className="pt-2">
              <a
                href={routeToHash({ page: 'contact' })}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateRoute({ page: 'contact' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#1557F5] text-white text-xs font-bold hover:bg-[#111111] transition-colors whitespace-nowrap"
              >
                <span>Open Contact Desk</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 border-t border-[#EAEAEA] divide-y divide-[#EAEAEA] bg-[#FAF9F8] border-x border-b">
            {DELIVERY_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#FAF9F8] transition-colors cursor-pointer"
                  >
                    <span className="font-display text-base font-bold text-[#111111]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#1557F5] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#111111]/75 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
