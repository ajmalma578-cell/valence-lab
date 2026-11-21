import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Share2,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Send,
  ArrowUpRight,
  Copy,
  Check,
} from 'lucide-react';
import { SERVICES_DATA, VALENCE_INSTAGRAM_DM_URL } from '../data/valenceData';
import {
  ContactFormInput,
  ContactFormErrors,
  validateContactForm,
  formatInstagramBriefMessage,
  buildInstagramDmUrl,
} from '../utils/validation';
import { useInteractive3D } from '../utils/useInteractive3D';
import {
  staggerContainerVariants,
  maskLineVariants,
  blurToSharpVariants,
} from '../utils/typographyMotion';

interface ContactSectionProps {
  prefilledService: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ prefilledService }) => {
  const [formData, setFormData] = useState<ContactFormInput>({
    name: '',
    email: '',
    phone: '',
    service: prefilledService || '',
    description: '',
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<ContactFormInput | null>(null);
  const [instagramDmHref, setInstagramDmHref] = useState<string>(VALENCE_INSTAGRAM_DM_URL);
  const [copiedBrief, setCopiedBrief] = useState<boolean>(false);
  const { prefersReducedMotion } = useInteractive3D();

  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({ ...prev, service: prefilledService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
      setSubmittedRecord(null);
      setCopiedBrief(false);
    }
  }, [prefilledService]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCopyBrief = (record: ContactFormInput) => {
    const formatted = formatInstagramBriefMessage(record);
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

    const dmUrl = buildInstagramDmUrl(VALENCE_INSTAGRAM_DM_URL, validation.sanitized);
    setErrors({});
    setSubmittedRecord(validation.sanitized);
    setInstagramDmHref(dmUrl);
    handleCopyBrief(validation.sanitized);

    // Trigger direct Instagram DM launch with filled message via anchor click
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
      service: '',
      description: '',
    });
    setErrors({});
    setSubmittedRecord(null);
    setCopiedBrief(false);
  };

  return (
    <section id="contact" className="py-14 md:py-20 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact Overview & Explicit Placeholders with Blur-to-Sharp Reveal */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              {/* Mask-Based Clip Reveal on Eyebrow */}
              <motion.div
                initial={prefersReducedMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 'some' }}
                className="overflow-hidden"
              >
                <motion.div
                  variants={maskLineVariants}
                  className="text-xs font-bold tracking-wider uppercase text-[#1557F5]"
                >
                  06. CONTACT VALENCE LAB
                </motion.div>
              </motion.div>

              {/* Mask-Based Clip Reveal on Main Headline */}
              <motion.h2
                initial={prefersReducedMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 'some' }}
                variants={staggerContainerVariants}
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111111] leading-[1.1] headline-balance"
              >
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    variants={maskLineVariants}
                  >
                    LET&apos;S BUILD
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    variants={maskLineVariants}
                  >
                    YOUR ONLINE PRESENCE.
                  </motion.span>
                </span>
              </motion.h2>

              {/* Subtle Blur-to-Sharp Text Entrance */}
              <motion.p
                initial={prefersReducedMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 'some' }}
                variants={blurToSharpVariants}
                className="text-base text-[#111111]/75 leading-relaxed"
              >
                Tell us about the website, custom ERP system, e-commerce store, or personal
                portfolio you want to create.
              </motion.p>
            </div>

            {/* Official Contact Channel Placeholders with Blur-to-Sharp Card Entrance */}
            <motion.div
              initial={prefersReducedMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              variants={blurToSharpVariants}
              className="rounded-3xl bg-white border-2 border-[#EAEAEA] p-7 space-y-6"
            >
              <div className="pb-4 border-b border-[#EAEAEA]">
                <h3 className="font-display text-base font-extrabold text-[#111111]">
                  Official Contact Channels
                </h3>
                <p className="text-xs text-[#111111]/60 mt-1">
                  Reserved placeholders for VALENCE LAB official coordinates
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF9F8] border border-[#EAEAEA] text-[#1557F5] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#111111]/55">
                      Official Email Placeholder
                    </p>
                    <p className="font-display text-sm font-bold text-[#111111] mt-0.5">
                      [Official VALENCE LAB Email Address]
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF9F8] border border-[#EAEAEA] text-[#1557F5] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#111111]/55">
                      Official Phone Placeholder
                    </p>
                    <p className="font-display text-sm font-bold text-[#111111] mt-0.5">
                      [Official VALENCE LAB Phone Number]
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF9F8] border border-[#EAEAEA] text-[#1557F5] flex items-center justify-center shrink-0">
                    <Share2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#111111]/55">
                      Social Channels
                    </p>
                    <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs font-bold text-[#1557F5]">
                      <a
                        href="https://www.linkedin.com/company/valence-lab"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline transition-colors"
                      >
                        LinkedIn
                      </a>
                      <span aria-hidden="true" className="text-[#111111]/30">·</span>
                      <a
                        href="https://www.instagram.com/valence.lab?knvt=M3I2OGgyYXRjenpv"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline transition-colors"
                      >
                        Instagram
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Validated Frontend Contact Form with Blur-to-Sharp Entrance */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              variants={blurToSharpVariants}
              className="rounded-3xl bg-white border-2 border-[#EAEAEA] p-7 sm:p-10"
            >
              {submittedRecord ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-6 py-4"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#1557F5] text-white flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#1557F5]">
                      Instagram Direct Message Ready
                    </div>
                    <h3 className="font-display text-2xl font-extrabold text-[#111111]">
                      Opening Instagram DM with Your Brief
                    </h3>
                    <p className="text-sm text-[#111111]/75 leading-relaxed">
                      Your filled project brief has been prepared for{' '}
                      <span className="font-semibold text-[#111111]">@valence.lab</span> on
                      Instagram DM
                      {copiedBrief
                        ? ' and copied to your clipboard so you can paste immediately if needed.'
                        : '.'}
                    </p>
                  </div>

                  {/* Summary of Sent Brief */}
                  <div className="rounded-2xl bg-[#FAF9F8] border border-[#EAEAEA] p-5 space-y-3 text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <span className="text-xs text-[#111111]/55 block">Name</span>
                        <strong className="text-[#111111]">{submittedRecord.name}</strong>
                      </div>
                      <div>
                        <span className="text-xs text-[#111111]/55 block">Email</span>
                        <strong className="text-[#111111]">{submittedRecord.email}</strong>
                      </div>
                      <div>
                        <span className="text-xs text-[#111111]/55 block">Phone</span>
                        <strong className="text-[#111111]">{submittedRecord.phone}</strong>
                      </div>
                      <div>
                        <span className="text-xs text-[#111111]/55 block">
                          Service Interested In
                        </span>
                        <strong className="text-[#1557F5]">{submittedRecord.service}</strong>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-[#EAEAEA]">
                      <span className="text-xs text-[#111111]/55 block">
                        Project Description
                      </span>
                      <p className="text-[#111111]/85 mt-1">{submittedRecord.description}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={instagramDmHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="open-instagram-dm-link"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1557F5] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Open Instagram DM</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyBrief(submittedRecord)}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#FAF9F8] border border-[#EAEAEA] text-[#111111] text-xs font-bold hover:border-[#1557F5] hover:text-[#1557F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1557F5]" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-[#EAEAEA] text-[#111111]/75 text-xs font-bold hover:border-[#111111] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>New Brief</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="pb-4 border-b border-[#EAEAEA] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-extrabold text-[#111111]">
                      Project Inquiry Brief
                    </h3>
                    <span className="text-xs text-[#111111]/60">
                      Sends directly to Instagram DM (@valence.lab)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-2"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                        className={`w-full px-4 py-3 rounded-xl bg-[#FAF9F8] border text-sm text-[#111111] placeholder:text-[#111111]/40 focus:outline-none focus:bg-white transition-colors ${
                          errors.name
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-[#EAEAEA] focus:border-[#1557F5]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="error-name"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-2"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        className={`w-full px-4 py-3 rounded-xl bg-[#FAF9F8] border text-sm text-[#111111] placeholder:text-[#111111]/40 focus:outline-none focus:bg-white transition-colors ${
                          errors.email
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-[#EAEAEA] focus:border-[#1557F5]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="error-email"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-2"
                      >
                        Phone *
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        className={`w-full px-4 py-3 rounded-xl bg-[#FAF9F8] border text-sm text-[#111111] placeholder:text-[#111111]/40 focus:outline-none focus:bg-white transition-colors ${
                          errors.phone
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-[#EAEAEA] focus:border-[#1557F5]'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="error-phone"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Service Interested In */}
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-2"
                      >
                        Service Interested In *
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'error-service' : undefined}
                        className={`w-full px-4 py-3 rounded-xl bg-[#FAF9F8] border text-sm text-[#111111] focus:outline-none focus:bg-white transition-colors ${
                          errors.service
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-[#EAEAEA] focus:border-[#1557F5]'
                        }`}
                      >
                        <option value="">Select a service...</option>
                        {SERVICES_DATA.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p
                          id="error-service"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Project Description */}
                  <div>
                    <label
                      htmlFor="contact-description"
                      className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-2"
                    >
                      Project Description *
                    </label>
                    <textarea
                      id="contact-description"
                      name="description"
                      rows={4}
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Describe your business, goals, and what you would like VALENCE LAB to build..."
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={errors.description ? 'error-description' : undefined}
                      className={`w-full px-4 py-3 rounded-xl bg-[#FAF9F8] border text-sm text-[#111111] placeholder:text-[#111111]/40 focus:outline-none focus:bg-white transition-colors ${
                        errors.description
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#EAEAEA] focus:border-[#1557F5]'
                      }`}
                    />
                    {errors.description && (
                      <p
                        id="error-description"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.description}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#111111]/55">
                      Opens your filled project brief directly in Instagram DM.
                    </p>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#1557F5] text-white text-sm font-bold tracking-wide hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>SUBMIT PROJECT BRIEF</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
