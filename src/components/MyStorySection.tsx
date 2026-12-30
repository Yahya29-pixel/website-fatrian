import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ContentDictionary } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';

interface MyStorySectionProps {
  content: ContentDictionary['story'];
  onOpenAbout: () => void;
}

export function MyStorySection({ content, onOpenAbout }: MyStorySectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="my-story"
      className="bg-white border-b border-[#E5EAF0] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-semibold text-[#0B7A72]">
              {content.kicker}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B2545] leading-tight">
              {content.heading}
            </h2>

            <div className="mt-6 space-y-5 text-base sm:text-[17px] text-[#172B3A] leading-[1.7] max-w-[66ch]">
              {content.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8">
              <a
                href="#/about"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenAbout();
                }}
                className="inline-flex items-center justify-center sm:justify-start gap-2 w-full sm:w-auto px-5 py-3 text-sm font-semibold text-[#0B2545] bg-[#F5F8FA] border border-[#E5EAF0] rounded-lg hover:border-[#13A89E] hover:bg-[#EDF3F7] transition-colors text-center sm:text-left leading-snug sm:whitespace-nowrap min-h-[44px]"
              >
                <span>{content.aboutCtaLabel}</span>
                <ArrowRight className="w-4 h-4 text-[#0B7A72] shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0B2545] text-white rounded-2xl p-5 sm:p-8 lg:p-10">
            <p className="text-xs font-semibold text-[#5EEAD4]">
              {content.missionLabel}
            </p>
            <blockquote className="mt-3 font-[family-name:var(--font-display)] text-xl sm:text-2xl lg:text-[26px] font-bold leading-snug tracking-tight">
              “{content.missionStatement}”
            </blockquote>
            <p className="mt-4 text-sm text-white/70">
              Fatrian Rusydy · The Water Career Guy
            </p>
          </div>
        </div>

        {/* Preserved uncropped Ketahanan Air Indonesia visual banner */}
        <div className="mt-12 lg:mt-14">
          <div className="relative w-full rounded-2xl overflow-hidden border border-[#E5EAF0] bg-[#F5F8FA]">
            {!imgError ? (
              <img
                src={SITE_CONFIG.assets.visionIllustrationUrl}
                alt={content.visualCaption}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-auto block"
              />
            ) : (
              <div className="w-full aspect-[3/2] flex items-center justify-center p-8 bg-gradient-to-br from-[#0B2545] to-[#13A89E]/40 text-white text-center">
                <span className="font-[family-name:var(--font-display)] text-lg font-semibold">
                  {content.visualCaption}
                </span>
              </div>
            )}
          </div>
          <p className="mt-3 text-xs text-[#64748B]">{content.visualCaption}</p>
        </div>
      </div>
    </section>
  );
}
