import { ArrowUpRight, BookOpen } from 'lucide-react';
import { ContentDictionary } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';

interface FeaturedInsightsSectionProps {
  content: ContentDictionary['insights'];
}

export function FeaturedInsightsSection({ content }: FeaturedInsightsSectionProps) {
  return (
    <section
      id="insights"
      className="bg-white border-b border-[#E5EAF0] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold text-[#0B7A72]">
            {content.kicker}
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B2545] leading-tight">
            {content.heading}
          </h2>
          <p className="mt-4 text-base text-[#64748B] leading-relaxed">
            {content.intro}
          </p>
        </div>

        {/* #100HariNulis Feature Banner */}
        <div className="mt-10 rounded-2xl bg-[#0B2545] text-white p-5 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#5EEAD4]">
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>LinkedIn Thought Leadership</span>
            </div>
            <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold">
              {content.campaignTitle}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-white/80 leading-relaxed">
              {content.campaignDescription}
            </p>
          </div>
          <a
            href={SITE_CONFIG.contact.linkedinArticlesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 sm:px-6 py-3.5 rounded-lg bg-[#13A89E] text-white font-semibold text-sm hover:bg-[#16BFB4] transition-colors text-center leading-snug sm:whitespace-nowrap sm:shrink-0 sm:self-start lg:self-auto min-h-[44px]"
          >
            <span>{content.campaignCta}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Thematic Insight Tracks */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.tracks.map((track) => (
            <article
              key={track.id}
              className="bg-[#F5F8FA] border border-[#E5EAF0] rounded-2xl p-5 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold text-[#0B7A72]">{track.tag}</p>
                <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#0B2545] leading-snug">
                  {track.title}
                </h3>
                <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
                  {track.summary}
                </p>
                <p className="mt-4 text-xs font-medium text-[#172B3A]">
                  {track.focusTopics.join(' · ')}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E5EAF0]">
                <a
                  href={SITE_CONFIG.contact.linkedinArticlesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#0B7A72] transition-colors"
                >
                  <span>{track.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
