import { FormEvent, useState } from 'react';
import { Check, CheckCircle2, Download, FileText } from 'lucide-react';
import { ContentDictionary, Language } from '../data/content';
import { triggerRoadmapPdfDownload } from '../utils/roadmapPdf';
import { WhatsAppCta } from './WhatsAppCta';

interface RoadmapLeadSectionProps {
  lang: Language;
  content: ContentDictionary['roadmap'];
}

export function RoadmapLeadSection({ lang, content }: RoadmapLeadSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [stage, setStage] = useState(content.stageOptions[0]?.value ?? 'student');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !emailValid) {
      setError(content.validationError);
      return;
    }

    setError(null);
    setSubmitted(true);
    triggerRoadmapPdfDownload(lang, trimmedName);
  };

  return (
    <section
      id="roadmap"
      className="bg-white border-b border-[#E5EAF0] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Roadmap Overview */}
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-semibold text-[#0B7A72]">
              {content.kicker}
              <span aria-hidden="true" className="mx-2 text-[#CBD5E1]">
                ·
              </span>
              <span className="text-[#0B2545]">{content.priceLabel}</span>
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B2545] leading-tight">
              {content.heading}
            </h2>
            <p className="mt-4 text-base text-[#64748B] leading-relaxed max-w-xl">
              {content.description}
            </p>

            <div className="mt-8 pt-6 border-t border-[#E5EAF0]">
              <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0B2545] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#13A89E] shrink-0" aria-hidden="true" />
                <span>{content.insideTitle}</span>
              </h3>
              <ul className="mt-4 space-y-3">
                {content.insideItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-[#172B3A] leading-relaxed"
                  >
                    <Check
                      className="w-4 h-4 text-[#13A89E] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Validated Lead Capture Form */}
          <div className="lg:col-span-6">
            <div className="bg-[#F5F8FA] border border-[#E5EAF0] rounded-2xl p-5 sm:p-8 lg:p-9">
              {!submitted ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0B2545]">
                      {content.formTitle}
                    </h3>
                    <p className="mt-1 text-sm text-[#64748B]">
                      {content.formSubtitle}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="roadmap-name"
                      className="block text-xs font-semibold text-[#172B3A] mb-1.5"
                    >
                      {content.nameLabel}
                    </label>
                    <input
                      id="roadmap-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder={content.namePlaceholder}
                      autoComplete="name"
                      className="w-full px-4 py-3 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#172B3A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#13A89E] focus:ring-2 focus:ring-[#13A89E]/20 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="roadmap-email"
                      className="block text-xs font-semibold text-[#172B3A] mb-1.5"
                    >
                      {content.emailLabel}
                    </label>
                    <input
                      id="roadmap-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder={content.emailPlaceholder}
                      autoComplete="email"
                      className="w-full px-4 py-3 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#172B3A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#13A89E] focus:ring-2 focus:ring-[#13A89E]/20 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="roadmap-stage"
                      className="block text-xs font-semibold text-[#172B3A] mb-1.5"
                    >
                      {content.stageLabel}
                    </label>
                    <select
                      id="roadmap-stage"
                      value={stage}
                      onChange={(e) => setStage(e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#172B3A] focus:outline-none focus:border-[#13A89E] focus:ring-2 focus:ring-[#13A89E]/20 transition-colors"
                    >
                      {content.stageOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-[#B91C1C]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0B2545] rounded-lg hover:bg-[#13A89E] transition-colors duration-200 text-center leading-snug sm:whitespace-nowrap min-h-[44px] cursor-pointer"
                  >
                    <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{content.submitLabel}</span>
                  </button>

                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {content.privacyNote}
                  </p>
                </form>
              ) : (
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#0B7A72] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0B2545]">
                        {content.successTitle}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#172B3A] leading-relaxed">
                        {content.successMessage}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => triggerRoadmapPdfDownload(lang, name)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2545] rounded-lg hover:bg-[#13A89E] transition-colors text-center leading-snug sm:whitespace-nowrap min-h-[42px] cursor-pointer"
                    >
                      <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{content.downloadAgainLabel}</span>
                    </button>

                    <WhatsAppCta
                      label={content.whatsappShareLabel}
                      message={`${content.whatsappMessagePrefix} ${name.trim()} (${email.trim()}).`}
                      variant="primary"
                      size="md"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
