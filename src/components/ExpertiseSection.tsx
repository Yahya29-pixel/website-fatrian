import { Droplets, Compass, Check } from 'lucide-react';
import { ContentDictionary } from '../data/content';

interface ExpertiseSectionProps {
  content: ContentDictionary['expertise'];
}

export function ExpertiseSection({ content }: ExpertiseSectionProps) {
  return (
    <section
      id="expertise"
      className="bg-white border-b border-[#E5EAF0] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold text-[#0B7A72] tracking-wide">
            {content.kicker}
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B2545] leading-tight">
            {content.heading}
          </h2>
          <p className="mt-4 text-base text-[#64748B] leading-relaxed">
            {content.intro}
          </p>
        </div>

        <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Technical Expertise */}
          <div className="bg-[#F5F8FA] border border-[#E5EAF0] rounded-2xl p-6 sm:p-8 flex flex-col">
            <div className="flex items-start gap-4 pb-6 border-b border-[#E5EAF0]">
              <div className="w-11 h-11 rounded-xl bg-[#0B2545] text-[#5EEAD4] flex items-center justify-center shrink-0">
                <Droplets className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0B2545]">
                  {content.technical.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#64748B] leading-relaxed">
                  {content.technical.description}
                </p>
              </div>
            </div>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
              {content.technical.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#172B3A]"
                >
                  <Check
                    className="w-4 h-4 text-[#13A89E] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Business & Strategic Expertise */}
          <div className="bg-[#F5F8FA] border border-[#E5EAF0] rounded-2xl p-6 sm:p-8 flex flex-col">
            <div className="flex items-start gap-4 pb-6 border-b border-[#E5EAF0]">
              <div className="w-11 h-11 rounded-xl bg-[#13A89E] text-white flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0B2545]">
                  {content.strategic.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#64748B] leading-relaxed">
                  {content.strategic.description}
                </p>
              </div>
            </div>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
              {content.strategic.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#172B3A]"
                >
                  <Check
                    className="w-4 h-4 text-[#13A89E] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
