import { Award, GraduationCap } from 'lucide-react';
import { ContentDictionary } from '../data/content';
import { InstitutionLogo } from './InstitutionLogo';
import { CareerCompanyLogo } from './CareerCompanyLogo';

interface ExperienceSectionProps {
  content: ContentDictionary['experience'];
}

export function ExperienceSection({ content }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="bg-[#F5F8FA] border-b border-[#E5EAF0] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold text-[#0B7A72] tracking-wide">
            {content.kicker}
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B2545] leading-tight">
            {content.heading}
          </h2>
        </div>

        <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Career Vertical Timeline */}
          <div className="lg:col-span-7 bg-white border border-[#E5EAF0] rounded-2xl p-5 sm:p-8 lg:p-10">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0B2545] pb-5 border-b border-[#E5EAF0]">
              {content.timelineTitle}
            </h3>

            <div className="mt-7 relative">
              {/* Thin vertical teal timeline line */}
              <div
                className="absolute left-[7px] top-2 bottom-2 w-[1.5px] bg-[#13A89E]/45"
                aria-hidden="true"
              />

              <ol className="space-y-7">
                {content.career.map((entry, idx) => (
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
              {content.credentialsTitle}
            </h3>

            {content.credentials.map((cred) => (
              <div
                key={`${cred.institution}-${cred.title}`}
                className="bg-white border border-[#E5EAF0] rounded-2xl p-5 sm:p-6 flex items-start gap-3.5 sm:gap-4"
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
                <div className="min-w-0 flex-1 break-words">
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
