import { useState } from 'react';
import { ArrowUpRight, BookOpen, Quote } from 'lucide-react';
import { ContentDictionary } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';

interface TestimonialsAndInsightsSectionProps {
  testimonials: ContentDictionary['testimonials'];
  insights: ContentDictionary['insights'];
}

export function TestimonialsAndInsightsSection({
  testimonials,
  insights,
}: TestimonialsAndInsightsSectionProps) {
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  return (
    <>
      {/* TESTIMONIALS SECTION */}
      <section className="bg-[#F5F8FA] border-b border-[#E5EAF0] py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0B7A72] tracking-wide">
              {testimonials.kicker}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B2545]">
              {testimonials.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#64748B]">
              {testimonials.subtitle}
            </p>
          </div>

          {(() => {
            const featuredItems = testimonials.items.filter((t) => t.featured);
            const peerItems = testimonials.items.filter((t) => !t.featured);

            const renderCard = (item: (typeof testimonials.items)[number]) => (
              <article
                key={item.id}
                className="bg-white border border-[#E5EAF0] rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#0B7A72]">
                      {item.category}
                    </span>
                    <Quote
                      className="w-5 h-5 text-[#13A89E]/75 shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <blockquote className="mt-4 space-y-3.5 text-sm sm:text-[15px] text-[#172B3A] leading-[1.7]">
                    {item.paragraphs.map((paragraph, index) => (
                      <p key={index}>
                        {index === 0 ? `“${paragraph}` : paragraph}
                        {index === item.paragraphs.length - 1 ? '”' : ''}
                      </p>
                    ))}
                  </blockquote>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E5EAF0] flex items-center gap-3.5">
                  {item.avatarUrl && !failedAvatars[item.id] && (
                    <img
                      src={item.avatarUrl}
                      alt={item.author}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedAvatars((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-12 h-12 rounded-full object-cover object-center shrink-0 border border-[#E5EAF0] bg-white"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="font-[family-name:var(--font-display)] text-base font-bold text-[#0B2545]">
                      {item.author}
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#172B3A] leading-relaxed">
                      {item.role}
                      {item.organization && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span className="text-[#64748B]">{item.organization}</span>
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </article>
            );

            return (
              <div className="mt-10 space-y-6">
                {featuredItems.length > 0 && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {featuredItems.map(renderCard)}
                  </div>
                )}
                {peerItems.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {peerItems.map(renderCard)}
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </section>

      {/* INSIGHTS & THOUGHT LEADERSHIP SECTION */}
      <section
        id="insights"
        className="bg-white border-b border-[#E5EAF0] py-16 sm:py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0B7A72] tracking-wide">
              {insights.kicker}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B2545] leading-tight">
              {insights.heading}
            </h2>
            <p className="mt-4 text-base text-[#64748B] leading-relaxed">
              {insights.intro}
            </p>
          </div>

          {/* #100HariNulis Feature Banner */}
          <div className="mt-10 rounded-2xl bg-[#0B2545] text-white p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#5EEAD4]">
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>LinkedIn Thought Leadership</span>
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold">
                {insights.campaignTitle}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-white/80 leading-relaxed">
                {insights.campaignDescription}
              </p>
            </div>
            <a
              href={SITE_CONFIG.contact.linkedinArticlesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#13A89E] text-white font-semibold text-sm hover:bg-[#16BFB4] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <span>{insights.campaignCta}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Thematic Insight Tracks */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {insights.tracks.map((track) => (
              <article
                key={track.id}
                className="bg-[#F5F8FA] border border-[#E5EAF0] rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold text-[#0B7A72]">
                    {track.tag}
                  </p>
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
    </>
  );
}
