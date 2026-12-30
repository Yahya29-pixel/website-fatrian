import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ContentDictionary } from '../data/content';
import { CareerCompanyLogo } from './CareerCompanyLogo';
import { ExperienceSection } from './ExperienceSection';
import { ExpertiseSection } from './ExpertiseSection';
import { WhatsAppCta } from './WhatsAppCta';

interface AboutPageProps {
  aboutPage: ContentDictionary['aboutPage'];
  experience: ContentDictionary['experience'];
  expertise: ContentDictionary['expertise'];
  whatsappMessage: string;
  onBackHome: (sectionId?: string) => void;
}

export function AboutPage({
  aboutPage,
  experience,
  expertise,
  whatsappMessage,
  onBackHome,
}: AboutPageProps) {
  return (
    <>
      {/* About Hero & Executive Bio */}
      <section className="bg-white border-b border-[#E5EAF0] pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onBackHome('home')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B7A72] hover:text-[#0B2545] transition-colors mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{aboutPage.backLabel}</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-semibold text-[#0B7A72]">
                {aboutPage.kicker}
              </p>
              <h1 className="mt-2 font-[family-name:var(--font-display)] text-[clamp(1.85rem,7vw,3rem)] font-extrabold tracking-tight text-[#0B2545] leading-tight">
                {aboutPage.heading}
              </h1>
              <p className="mt-4 text-lg sm:text-xl font-medium text-[#172B3A] leading-relaxed max-w-2xl">
                {aboutPage.lead}
              </p>

              <div className="mt-7 space-y-5 text-base sm:text-[17px] text-[#172B3A] leading-[1.7] max-w-[68ch]">
                {aboutPage.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="bg-[#F5F8FA] border border-[#E5EAF0] rounded-2xl p-5 sm:p-8">
                <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0B2545] pb-4 border-b border-[#E5EAF0]">
                  {aboutPage.profileCardTitle}
                </h2>
                <dl className="mt-5 space-y-4">
                  {aboutPage.profileDetails.map((detail) => (
                    <div
                      key={detail.label}
                      className="pb-4 border-b border-[#E5EAF0] last:border-b-0 last:pb-0 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <dt className="text-xs font-medium text-[#64748B]">
                          {detail.label}
                        </dt>
                        <dd className="mt-1 text-sm sm:text-base font-semibold text-[#0B2545]">
                          {detail.value}
                        </dd>
                      </div>
                      {detail.logoKey && (
                        <CareerCompanyLogo
                          logoKey={detail.logoKey}
                          organization={detail.value}
                        />
                      )}
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Detailed Career Timeline & Credentials (Moved from Homepage) */}
      <ExperienceSection content={experience} />

      {/* Technical & Business Competencies (Moved from Homepage) */}
      <ExpertiseSection content={expertise} />

      {/* Vision & Mission */}
      <section className="bg-[#F5F8FA] border-b border-[#E5EAF0] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-5 bg-[#0B2545] text-white rounded-2xl p-5 sm:p-8 lg:p-10 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#5EEAD4]">
                {aboutPage.visionLabel}
              </p>
              <blockquote className="mt-3 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold leading-snug tracking-tight">
                {aboutPage.visionStatement}
              </blockquote>
              <p className="mt-6 pt-5 border-t border-white/15 text-xs font-semibold text-[#5EEAD4]">
                {aboutPage.missionLabel}
              </p>
              <p className="mt-2 text-sm sm:text-base text-white/85 leading-relaxed">
                {aboutPage.longTermMission}
              </p>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#E5EAF0] rounded-2xl p-5 sm:p-8 flex flex-col justify-center">
              <ol className="space-y-5">
                {aboutPage.missions.map((mission) => (
                  <li
                    key={mission.number}
                    className="flex items-start gap-4 pb-5 border-b border-[#E5EAF0] last:border-b-0 last:pb-0"
                  >
                    <span className="font-[family-name:var(--font-mono)] text-sm font-medium text-[#0B7A72] tabular-nums pt-0.5 shrink-0">
                      {mission.number}.
                    </span>
                    <p className="text-sm sm:text-base font-medium text-[#172B3A] leading-relaxed">
                      {mission.text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Closing CTA */}
          <div className="mt-10 bg-white border border-[#E5EAF0] rounded-2xl p-5 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#0B2545]">
                {aboutPage.ctaHeading}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#64748B] leading-relaxed">
                {aboutPage.ctaDescription}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto lg:shrink-0">
              <button
                type="button"
                onClick={() => onBackHome('learn')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B2545] rounded-lg hover:bg-[#13A89E] transition-colors text-center leading-snug sm:whitespace-nowrap min-h-[42px] cursor-pointer"
              >
                <span>{aboutPage.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <WhatsAppCta
                label={aboutPage.ctaSecondary}
                message={whatsappMessage}
                variant="primary"
                size="md"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
