import { ArrowRight } from 'lucide-react';
import { ContentDictionary } from '../data/content';
import { CareerCompanyLogo } from './CareerCompanyLogo';
import { InstitutionLogo } from './InstitutionLogo';

interface CareerCredibilitySectionProps {
  content: ContentDictionary['credibility'];
  onOpenAbout: () => void;
}

export function CareerCredibilitySection({
  content,
  onOpenAbout,
}: CareerCredibilitySectionProps) {
  return (
    <section
      id="credibility"
      className="bg-[#F5F8FA] border-b border-[#E5EAF0] py-14 sm:py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0B7A72]">
              {content.kicker}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2545] leading-tight">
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

        {/* Real Organization & Academic Logos */}
        <div className="mt-10 pt-8 border-t border-[#E5EAF0]">
          <p className="text-xs font-medium text-[#64748B] mb-5">
            {content.logosLabel}
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-4 items-center">
            {content.logos.map((logo) => (
              <div
                key={logo.key}
                className="flex flex-col items-center justify-center gap-2 text-center"
                title={logo.label}
              >
                {logo.kind === 'institution' ? (
                  <InstitutionLogo
                    institutionKey={logo.key as 'itb' | 'uopeople'}
                    alt={`${logo.label} logo`}
                  />
                ) : (
                  <CareerCompanyLogo
                    logoKey={
                      logo.key as
                        | 'nira'
                        | 'idwa'
                        | 'gradiant'
                        | 'suez'
                        | 'gewater'
                        | 'tetrapak'
                        | 'nalco'
                    }
                    organization={logo.label}
                  />
                )}
                <span className="text-[11px] font-medium text-[#64748B] truncate max-w-full">
                  {logo.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
