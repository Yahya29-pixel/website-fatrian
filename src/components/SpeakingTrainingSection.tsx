import { Check } from 'lucide-react';
import { ContentDictionary } from '../data/content';
import { WhatsAppCta } from './WhatsAppCta';

interface SpeakingTrainingSectionProps {
  content: ContentDictionary['speaking'];
}

export function SpeakingTrainingSection({ content }: SpeakingTrainingSectionProps) {
  return (
    <section
      id="speaking"
      className="bg-white border-b border-[#E5EAF0] py-16 sm:py-20 lg:py-24"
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
            <p className="mt-4 text-base text-[#64748B] leading-relaxed">
              {content.intro}
            </p>
          </div>
          <p className="text-xs text-[#64748B] max-w-sm leading-relaxed">
            {content.pilotNote}
          </p>
        </div>

        <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {content.items.map((item) => (
            <article
              key={item.id}
              className="bg-[#F5F8FA] border border-[#E5EAF0] hover:border-[#13A89E] rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between transition-colors duration-200"
            >
              <div>
                <p className="text-xs font-semibold text-[#0B7A72]">
                  {item.levelLabel}
                  {item.format && (
                    <>
                      <span aria-hidden="true" className="mx-2 text-[#CBD5E1]">
                        ·
                      </span>
                      <span className="text-[#64748B] font-medium">{item.format}</span>
                    </>
                  )}
                </p>

                <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-[#0B2545]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#0B7A72]">
                  {item.subtitle}
                </p>

                <p className="mt-4 text-sm sm:text-[15px] text-[#172B3A] leading-relaxed">
                  {item.description}
                </p>

                {item.highlights && (
                  <ul className="mt-6 space-y-3">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#172B3A] leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 text-[#13A89E] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-[#E5EAF0] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-[#64748B]">{item.priceLabel}</p>
                  <p className="mt-0.5 font-[family-name:var(--font-display)] text-2xl font-bold text-[#0B2545] tabular-nums">
                    {item.priceValue}
                  </p>
                </div>

                <WhatsAppCta
                  label={item.ctaLabel}
                  message={item.whatsappMessage}
                  variant="navy"
                  size="md"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
