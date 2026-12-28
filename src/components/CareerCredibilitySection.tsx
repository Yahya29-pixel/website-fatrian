import { ArrowRight, Award, GraduationCap } from 'lucide-react';
import { ContentDictionary } from '../data/content';
import { CareerCompanyLogo } from './CareerCompanyLogo';
import { InstitutionLogo } from './InstitutionLogo';

interface CareerCredibilitySectionProps {
  content: ContentDictionary['credibility'];
  experience: ContentDictionary['experience'];
  onOpenAbout: () => void;
}

export function CareerCredibilitySection({
  content,
  experience,
  onOpenAbout,
}: CareerCredibilitySectionProps) {
  return (
    <section
      id="credibility"
      className="bg-[#F5F8FA] border-b border-[#E5EAF0] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0B7A72]">
              {content.kicker}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B2545] leading-tight">
              {content.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#64748B] leading-relaxed">
              {content.description}
            </p>
          </div>
          <a
            href="#/about"
            onClick={(e) => {
              e.preventDefault();
              onOpenAbout();
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2545] hover:text-[#0B7A72] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>{content.aboutLinkLabel}</span>
            <ArrowRight className="w-4 h-4 text-[#13A89E]" aria-hidden="true" />
          </a>
        </div>

        {/* 4-column Highlights Strip */}
        <div className="mt-10 pt-8 border-t border-[#E5EAF0] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {content.highlights.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-extrabold text-[#0B2545] tabular-nums tracking-tight">
                {item.value}
              </span>
              <span className="mt-1 text-sm font-semibold text-[#172B3A]">
                {item.label}
              </span>
              <span className="mt-0.5 text-xs text-[#64748B] leading-relaxed">
                {item.context}
              </span>
            </div>
          ))}
        </div>

        {/* Original Career Timeline & Education / Certifications layout */}
        <div className="mt-12 pt-10 border-t border-[#E5EAF0] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Career Vertical Timeline */}
          <div className="lg:col-span-7 bg-white border border-[#E5EAF0] rounded-2xl p-6 sm:p-8 lg:p-10">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0B2545] pb-5 border-b border-[#E5EAF0]">
              {experience.timelineTitle}
            </h3>

            <div className="mt-7 relative">
              <div
                className="absolute left-[7px] top-2 bottom-2 w-[1.5px] bg-[#13A89E]/45"
                aria-hidden="true"
              />

              <ol className="space-y-7">
                {experience.career.map((entry, idx) => (
                  <li key={`${entry.period}-${idx}`} className="relative pl-8">
                    <span
                      className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 ${
                        entry.isCurrent
                          ? 'bg-[#13A89E] border-[#0B2545]'
                          : 'bg-white border-[#13A89E]'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="flex items-start gap-3.5">
                      {entry.logoKey && (
                        <CareerCompanyLogo
                          logoKey={entry.logoKey}
                          organization={entry.organization}
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                          <h4 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#0B2545]">
                            {entry.role}
                          </h4>
                          <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#0B7A72] tabular-nums shrink-0">
                            {entry.period}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-medium text-[#64748B]">
                          {entry.organization}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="lg:col-span-5 space-y-5">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0B2545]">
              {experience.credentialsTitle}
            </h3>

            {experience.credentials.map((cred) => (
              <div
                key={`${cred.institution}-${cred.title}`}
                className="bg-white border border-[#E5EAF0] rounded-2xl p-6 flex items-start gap-4"
              >
                {cred.logoKey ? (
                  <InstitutionLogo
                    institutionKey={cred.logoKey}
                    alt={`${cred.institution} logo`}
                  />
                ) : (
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      cred.type === 'certification'
                        ? 'bg-[#13A89E] text-white'
                        : 'bg-[#0B2545] text-[#5EEAD4]'
                    }`}
                  >
                    {cred.type === 'certification' ? (
                      <Award className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <GraduationCap className="w-5 h-5" aria-hidden="true" />
                    )}
                  </div>
                )}
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                    <span className="font-medium text-[#0B7A72]">{cred.category}</span>
                    {cred.period && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-[family-name:var(--font-mono)] tabular-nums">
                          {cred.period}
                        </span>
                      </>
                    )}
                  </div>
                  <h4 className="mt-1.5 font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#0B2545]">
                    {cred.institution}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-[#172B3A]">
                    {cred.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
