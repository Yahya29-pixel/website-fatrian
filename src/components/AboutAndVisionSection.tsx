import { useState } from 'react';
import { ContentDictionary } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';
import { CareerCompanyLogo } from './CareerCompanyLogo';

interface AboutAndVisionSectionProps {
  about: ContentDictionary['about'];
  visionMission: ContentDictionary['visionMission'];
}

export function AboutAndVisionSection({
  about,
  visionMission,
}: AboutAndVisionSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <>
      {/* ABOUT SECTION */}
      <section
        id="about"
        className="bg-[#F5F8FA] border-b border-[#E5EAF0] py-16 sm:py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-semibold text-[#0B7A72] tracking-wide">
                {about.kicker}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B2545] leading-tight">
                {about.heading}
              </h2>

              <div className="mt-7 space-y-5 text-base sm:text-[17px] text-[#172B3A] leading-[1.7] max-w-[68ch]">
                {about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="bg-white border border-[#E5EAF0] rounded-2xl p-6 sm:p-8">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0B2545] pb-4 border-b border-[#E5EAF0]">
                  {about.profileCardTitle}
                </h3>
                <dl className="mt-5 space-y-4">
                  {about.profileDetails.map((detail) => (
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

      {/* VISION & MISSION SECTION */}
      <section
        id="vision"
        className="bg-white border-b border-[#E5EAF0] py-16 sm:py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0B7A72] tracking-wide">
              {visionMission.kicker}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B2545] leading-tight">
              {visionMission.heading}
            </h2>
          </div>

          <div className="mt-10 lg:mt-12 space-y-8">
            {/* Full Landscape Water Security Visual (uncropped) */}
            <div>
              <div className="relative w-full rounded-2xl overflow-hidden border border-[#E5EAF0] bg-[#F5F8FA]">
                {!imgError ? (
                  <img
                    src={SITE_CONFIG.assets.visionIllustrationUrl}
                    alt={visionMission.visualCaption}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-auto block"
                  />
                ) : (
                  <div className="w-full aspect-[3/2] flex items-center justify-center p-8 bg-gradient-to-br from-[#0B2545] to-[#13A89E]/40 text-white text-center">
                    <span className="font-[family-name:var(--font-display)] text-lg font-semibold">
                      {visionMission.visualCaption}
                    </span>
                  </div>
                )}
              </div>
              <p className="mt-3 text-xs text-[#64748B]">
                {visionMission.visualCaption}
              </p>
            </div>

            {/* Vision & Mission Editorial Statement */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              <div className="lg:col-span-5 bg-[#0B2545] text-white rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                <p className="text-xs font-semibold tracking-wide text-[#5EEAD4]">
                  {visionMission.visionLabel}
                </p>
                <blockquote className="mt-3 font-[family-name:var(--font-display)] text-xl sm:text-2xl lg:text-3xl font-bold leading-snug tracking-tight">
                  {visionMission.visionStatement}
                </blockquote>
              </div>

              <div className="lg:col-span-7 bg-[#F5F8FA] border border-[#E5EAF0] rounded-2xl p-6 sm:p-8 flex flex-col justify-center">
                <p className="text-xs font-semibold tracking-wide text-[#0B7A72] mb-5">
                  {visionMission.missionLabel}
                </p>
                <ol className="space-y-5">
                  {visionMission.missions.map((mission) => (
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
          </div>
        </div>
      </section>
    </>
  );
}
