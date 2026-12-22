import { ArrowDownRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ContentDictionary } from '../data/content';
import { WhatsAppCta } from './WhatsAppCta';
import { ExecutivePortraitFrame } from './ExecutivePortraitFrame';

interface HeroSectionProps {
  content: ContentDictionary['hero'];
}

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="bg-white border-b border-[#E5EAF0] pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column equal-height executive split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-medium text-[#0B7A72] tracking-wide mb-3">
              {content.eyebrow}
            </p>

            <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.35rem,4.5vw,3.75rem)] font-extrabold tracking-tight text-[#0B2545] leading-[1.08]">
              {content.name}
            </h1>

            <p className="mt-3 text-lg sm:text-xl font-semibold text-[#172B3A]">
              {content.positioning}
            </p>

            <p className="mt-2 text-base sm:text-lg font-medium text-[#0B7A72]">
              {content.tagline}
            </p>

            <p className="mt-5 text-base sm:text-lg text-[#64748B] leading-relaxed max-w-2xl">
              {content.quote}
            </p>

            {/* Executive Roles List — unboxed clean typography */}
            <ul className="mt-6 pt-5 border-t border-[#E5EAF0] space-y-2 text-sm text-[#172B3A]">
              {content.roles.map((role) => (
                <li key={role} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#13A89E] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-medium">{role}</span>
                </li>
              ))}
            </ul>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <WhatsAppCta
                label={content.primaryCta}
                message={content.primaryCtaMessage}
                variant="primary"
                size="lg"
              />
              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0B2545] bg-[#F5F8FA] border border-[#E5EAF0] rounded-lg hover:border-[#0B2545]/40 hover:bg-[#EDF3F7] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>{content.secondaryCta}</span>
                <ArrowDownRight className="w-4 h-4 text-[#0B7A72]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <ExecutivePortraitFrame
              slotLabel={content.portraitSlotLabel}
              captionRole={content.portraitCaptionRole}
            />
          </motion.div>
        </div>

        {/* Full-width 4-column Highlights Strip below the split */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-[#E5EAF0] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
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
      </div>
    </section>
  );
}
