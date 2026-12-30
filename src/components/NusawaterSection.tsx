import { ArrowUpRight, Check, Users } from 'lucide-react';
import { ContentDictionary } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';
import { WhatsAppCta } from './WhatsAppCta';

interface NusawaterSectionProps {
  content: ContentDictionary['nusawater'];
}

export function NusawaterSection({ content }: NusawaterSectionProps) {
  const communityUrl = SITE_CONFIG.contact.nusawaterCommunityUrl;

  return (
    <section
      id="nusawater"
      className="bg-[#F5F8FA] border-b border-[#E5EAF0] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#E5EAF0] rounded-2xl p-5 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-semibold text-[#0B7A72]">
              {content.kicker}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B2545]">
              {content.heading}
            </h2>
            <p className="mt-2 text-lg font-semibold text-[#0B7A72]">
              {content.positioning}
            </p>
            <p className="mt-4 text-base text-[#172B3A] leading-relaxed max-w-2xl">
              {content.description}
            </p>

            <div className="mt-8">
              {communityUrl ? (
                <a
                  href={communityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 sm:px-6 py-3.5 rounded-lg bg-[#0B2545] text-white font-semibold text-sm sm:text-base hover:bg-[#13A89E] transition-colors text-center leading-snug sm:whitespace-nowrap min-h-[44px]"
                >
                  <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{content.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <WhatsAppCta
                  label={content.ctaLabel}
                  message={content.whatsappMessage}
                  variant="navy"
                  size="lg"
                />
              )}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F5F8FA] border border-[#E5EAF0] rounded-2xl p-5 sm:p-8">
            <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0B2545] pb-4 border-b border-[#E5EAF0]">
              {content.pillarsTitle}
            </h3>
            <ul className="mt-5 space-y-3.5">
              {content.pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="flex items-center gap-3 text-sm sm:text-base font-medium text-[#172B3A]"
                >
                  <Check
                    className="w-4 h-4 text-[#13A89E] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
