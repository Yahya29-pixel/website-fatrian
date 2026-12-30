import { useState } from 'react';
import { Quote } from 'lucide-react';
import { ContentDictionary } from '../data/content';

interface TestimonialsSectionProps {
  content: ContentDictionary['testimonials'];
}

export function TestimonialsSection({ content }: TestimonialsSectionProps) {
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  const featuredItems = content.items.filter((t) => t.featured);
  const peerItems = content.items.filter((t) => !t.featured);

  const renderCard = (item: (typeof content.items)[number]) => (
    <article
      key={item.id}
      className="bg-white border border-[#E5EAF0] rounded-2xl p-5 sm:p-8 flex flex-col justify-between"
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
          <p className="font-[family-name:var(--font-display)] text-base font-bold text-[#0B2545] break-words">
            {item.author}
          </p>
          <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#172B3A] leading-relaxed break-words">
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
    <section
      id="testimonials"
      className="bg-[#F5F8FA] border-b border-[#E5EAF0] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold text-[#0B7A72]">
            {content.kicker}
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B2545]">
            {content.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#64748B]">
            {content.subtitle}
          </p>
        </div>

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
      </div>
    </section>
  );
}
