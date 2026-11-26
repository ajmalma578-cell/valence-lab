import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Phone,
  RotateCcw,
  Send,
  Share2,
} from 'lucide-react';
import {
  SERVICES_DATA,
  VALENCE_INSTAGRAM_DM_URL,
  VALENCE_INSTAGRAM_URL,
  VALENCE_LINKEDIN_URL,
} from '../data/valenceData';
import {
  ContactFormErrors,
  ContactFormInput,
  buildInstagramDmUrl,
  formatInstagramBriefMessage,
  validateContactForm,
} from '../utils/validation';
import { AppRoute } from '../utils/router';
import { SubpageHeader } from '../components/SubpageHeader';

interface ContactPageProps {
  prefilledService: string;
  onNavigateRoute: (route: AppRoute) => void;
}

const TIMELINE_OPTIONS = [
  'As soon as possible',
  'Within 1–2 months',
  'Flexible / Exploring',
] as const;

const NEXT_STEPS = [
  {
    step: '01',
    title: 'Brief Received',
    detail:
      'Your selected service, goals, and contact details open directly in Instagram DM and copy to your clipboard.',
  },
  {
    step: '02',
    title: 'Scope & Direction Review',
    detail:
      'We review your requirements, clarify key features, and align on deliverables and timeline.',
  },
  {
    step: '03',
    title: 'Kickoff & First Milestone',
    detail:
      'Once aligned, we move directly into Stage 01 (Discover) and share your structured project roadmap.',
  },
] as const;

export const ContactPage: React.FC<ContactPageProps> = ({
  prefilledService,
  onNavigateRoute,
}) => {
  const [formData, setFormData] = useState<ContactFormInput>({
    name: '',
    email: '',
    phone: '',
    service: prefilledService || SERVICES_DATA[0].title,
    description: '',
  });
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[0]);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [copiedBrief, setCopiedBrief] = useState<boolean>(false);

  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({ ...prev, service: prefilledService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
      setSubmitted(false);
      setCopiedBrief(false);
    }
  }, [prefilledService]);

  const handleFieldChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildAugmentedRecord = (record: ContactFormInput): ContactFormInput => ({
    ...record,
    description: `${record.description}\nTarget Timeline: ${timeline}`,
  });

  const handleCopyBrief = (record: ContactFormInput) => {
    const formatted = formatInstagramBriefMessage(buildAugmentedRecord(record));
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(formatted)
        .then(() => setCopiedBrief(true))
        .catch(() => {});
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const enriched = buildAugmentedRecord(validation.sanitized);
    const dmUrl = buildInstagramDmUrl(VALENCE_INSTAGRAM_DM_URL, enriched);
    setErrors({});
    setSubmitted(true);
    handleCopyBrief(validation.sanitized);

    if (typeof document !== 'undefined') {
      const link = document.createElement('a');
      link.href = dmUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: SERVICES_DATA[0].title,
      description: '',
    });
    setTimeline(TIMELINE_OPTIONS[0]);
    setErrors({});
    setSubmitted(false);
    setCopiedBrief(false);
  };

  return (
    <div className="bg-[#FAF9F8]">
      <SubpageHeader
        breadcrumbs={[
          { label: 'Home', route: { page: 'home' } },
          { label: 'Contact' },
        ]}
        onNavigateRoute={onNavigateRoute}
      />

      {/* 1. Dedicated Minimal Studio Intake Masthead */}
      <section className="bg-[#FAF9F8] border-b border-[#EAEAEA] pt-12 pb-10 md:pt-16 md:pb-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1557F5]">
              <span>VALENCE LAB Studio Intake</span>
              <span aria-hidden="true">·</span>
              <span>Direct Brief Desk</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] leading-[1.06] headline-balance">
              Tell us what you are ready to build.
            </h1>
            <p className="text-base sm:text-lg text-[#111111]/72 leading-relaxed max-w-2xl">
              Configure your scope below to send a structured brief directly to our
              Instagram DM, or start a quick conversation right away.
            </p>
          </div>

          <a
            href={VALENCE_INSTAGRAM_DM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1557F5] text-white text-xs font-bold tracking-wide hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Quick Instagram DM</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 2. Split Studio Concierge Workbench (7/5) */}
      <section className="py-14 md:py-20 bg-[#FAF9F8]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 Cols: Interactive Project Brief Builder */}
          <div className="lg:col-span-7 bg-white border border-[#EAEAEA] p-7 sm:p-10 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#EAEAEA]">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#111111]">
                  Project Scope &amp; Inquiry Desk
                </h2>
                <p className="text-xs text-[#111111]/60 mt-1">
                  All fields marked * are validated before launching Instagram DM
                </p>
              </div>
              <span className="font-mono-num text-xs font-semibold text-[#1557F5]">
                @valence.lab
              </span>
            </div>

            {submitted ? (
              <div className="space-y-6 py-4">
                <div className="flex items-start gap-3.5 p-5 bg-[#FAF9F8] border border-[#1557F5]/30">
                  <CheckCircle2 className="w-5 h-5 text-[#1557F5] mt-0.5 shrink-0" />
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-extrabold text-[#111111]">
                      Brief ready for VALENCE LAB
                    </h3>
                    <p className="text-sm text-[#111111]/75 leading-relaxed">
                      We opened Instagram DM for{' '}
                      <span className="font-semibold text-[#111111]">
                        {formData.service}
                      </span>{' '}
                      and copied your structured summary so you can paste or send it
                      immediately.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildInstagramDmUrl(
                      VALENCE_INSTAGRAM_DM_URL,
                      buildAugmentedRecord(formData)
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1557F5] text-white text-xs font-bold hover:bg-[#111111] transition-colors whitespace-nowrap"
                  >
                    <span>Open Instagram DM Again</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopyBrief(formData)}
                    className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#EAEAEA] bg-[#FAF9F8] text-xs font-bold text-[#111111] hover:border-[#1557F5] hover:text-[#1557F5] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedBrief ? (
                      <>
                        <Check className="w-4 h-4 text-[#1557F5]" />
                        <span>Brief Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Brief</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-4 py-3.5 text-xs font-bold text-[#111111]/65 hover:text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>New Brief</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                {/* Interactive Service Discipline Picker */}
                <fieldset className="space-y-3">
                  <legend className="text-xs font-bold text-[#111111]">
                    1. Select Service Discipline *
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {SERVICES_DATA.map((service) => {
                      const isSelected = formData.service === service.title;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => {
                            setFormData((prev) => ({
                              ...prev,
                              service: service.title,
                            }));
                            setErrors((prev) => ({ ...prev, service: undefined }));
                          }}
                          className={`text-left px-4 py-3 border text-xs font-bold transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            isSelected
                              ? 'bg-[#1557F5] border-[#1557F5] text-white'
                              : 'bg-[#FAF9F8] border-[#EAEAEA] text-[#111111] hover:border-[#1557F5]'
                          }`}
                        >
                          <span className="truncate">{service.title}</span>
                          <span
                            className={`font-mono-num text-[11px] shrink-0 ${
                              isSelected ? 'text-white/80' : 'text-[#1557F5]'
                            }`}
                          >
                            {service.number}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.service && (
                    <p className="flex items-center gap-1.5 text-xs font-medium text-red-600">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.service}</span>
                    </p>
                  )}
                </fieldset>

                {/* Target Timeline Picker */}
                <fieldset className="space-y-3">
                  <legend className="text-xs font-bold text-[#111111]">
                    2. Target Timeline
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {TIMELINE_OPTIONS.map((opt) => {
                      const isSelected = timeline === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setTimeline(opt)}
                          className={`px-4 py-2 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                            isSelected
                              ? 'bg-[#1557F5] border-[#1557F5] text-white'
                              : 'bg-[#FAF9F8] border-[#EAEAEA] text-[#111111]/75 hover:border-[#1557F5] hover:text-[#1557F5]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Contact Details */}
                <div className="space-y-5 pt-2 border-t border-[#EAEAEA]">
                  <p className="text-xs font-bold text-[#111111]">
                    3. Your Details &amp; Project Overview
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-page-name"
                        className="block text-xs font-semibold text-[#111111]/80"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-page-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleFieldChange}
                        placeholder="Your full name"
                        className={`w-full px-4 py-3 text-sm bg-[#FAF9F8] border text-[#111111] placeholder:text-[#111111]/35 focus:outline-none focus:bg-white transition-colors ${
                          errors.name
                            ? 'border-red-500'
                            : 'border-[#EAEAEA] focus:border-[#1557F5]'
                        }`}
                      />
                      {errors.name && (
                        <p className="flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-page-email"
                        className="block text-xs font-semibold text-[#111111]/80"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-page-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleFieldChange}
                        placeholder="you@company.com"
                        className={`w-full px-4 py-3 text-sm bg-[#FAF9F8] border text-[#111111] placeholder:text-[#111111]/35 focus:outline-none focus:bg-white transition-colors ${
                          errors.email
                            ? 'border-red-500'
                            : 'border-[#EAEAEA] focus:border-[#1557F5]'
                        }`}
                      />
                      {errors.email && (
                        <p className="flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-page-phone"
                      className="block text-xs font-semibold text-[#111111]/80"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-page-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleFieldChange}
                      placeholder="+1 (555) 000-0000"
                      className={`w-full px-4 py-3 text-sm bg-[#FAF9F8] border text-[#111111] placeholder:text-[#111111]/35 focus:outline-none focus:bg-white transition-colors ${
                        errors.phone
                          ? 'border-red-500'
                          : 'border-[#EAEAEA] focus:border-[#1557F5]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-page-description"
                      className="block text-xs font-semibold text-[#111111]/80"
                    >
                      Project Goals &amp; Requirements *
                    </label>
                    <textarea
                      id="contact-page-description"
                      name="description"
                      rows={4}
                      value={formData.description}
                      onChange={handleFieldChange}
                      placeholder="Describe your business, key pages or workflows, and what success looks like..."
                      className={`w-full px-4 py-3 text-sm bg-[#FAF9F8] border text-[#111111] placeholder:text-[#111111]/35 focus:outline-none focus:bg-white transition-colors resize-y ${
                        errors.description
                          ? 'border-red-500'
                          : 'border-[#EAEAEA] focus:border-[#1557F5]'
                      }`}
                    />
                    {errors.description && (
                      <p className="flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.description}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#EAEAEA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#111111]/60">
                    Selected:{' '}
                    <span className="font-semibold text-[#111111]">
                      {formData.service}
                    </span>{' '}
                    · {timeline}
                  </p>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#1557F5] text-white text-xs font-bold tracking-wide hover:bg-[#111111] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Project Brief</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right 5 Cols: Official Channels & What Happens Next */}
          <aside className="lg:col-span-5 space-y-6">
            {/* Official Studio Coordinates */}
            <div className="bg-white border border-[#EAEAEA] text-[#111111] p-7 sm:p-8 space-y-6">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#1557F5]">
                  Direct Channels
                </p>
                <h2 className="font-display text-xl font-extrabold text-[#111111]">
                  Official VALENCE LAB Coordinates
                </h2>
              </div>

              <div className="divide-y divide-[#EAEAEA] border-t border-[#EAEAEA]">
                <div className="py-4 flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#1557F5] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#111111]/55">Official Email Placeholder</p>
                    <p className="text-sm font-semibold text-[#111111] mt-0.5">
                      [Official VALENCE LAB Email Address]
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#1557F5] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#111111]/55">Official Phone Placeholder</p>
                    <p className="text-sm font-semibold text-[#111111] mt-0.5">
                      [Official VALENCE LAB Phone Number]
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Share2 className="w-4 h-4 text-[#1557F5] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#111111]/55">Social Channels</p>
                    <div className="flex items-center gap-3 mt-1 text-sm font-semibold">
                      <a
                        href={VALENCE_INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#111111] hover:text-[#1557F5] transition-colors inline-flex items-center gap-1"
                      >
                        <span>Instagram</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <span aria-hidden="true" className="text-[#111111]/25">
                        ·
                      </span>
                      <a
                        href={VALENCE_LINKEDIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#111111] hover:text-[#1557F5] transition-colors inline-flex items-center gap-1"
                      >
                        <span>LinkedIn</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* After You Submit Guide */}
            <div className="bg-white border border-[#EAEAEA] p-7 sm:p-8 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#1557F5]">
                  What Happens Next
                </p>
                <h2 className="font-display text-lg font-extrabold text-[#111111]">
                  From brief to kickoff in three clear steps.
                </h2>
              </div>

              <ol className="divide-y divide-[#EAEAEA] border-t border-[#EAEAEA]">
                {NEXT_STEPS.map((item) => (
                  <li key={item.step} className="py-4 flex items-start gap-4">
                    <span className="font-mono-num text-xs font-bold text-[#1557F5] pt-0.5 shrink-0">
                      {item.step}
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display text-sm font-extrabold text-[#111111]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#111111]/70 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
