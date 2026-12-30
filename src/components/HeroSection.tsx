import { ArrowDownRight, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { ContentDictionary } from '../data/content';
import { ExecutivePortraitFrame } from './ExecutivePortraitFrame';

interface HeroSectionProps {
  content: ContentDictionary['hero'];
}

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="bg-white border-b border-[#E5EAF0] pt-8 pb-12 sm:pt-14 sm:pb-18 lg:pt-16 lg:pb-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-sm font-medium text-[#0B7A72] mb-3">
              {content.authority}
              <span aria-hidden="true" className="mx-2 text-[#94A3B8]">
                ·
              </span>
              <span className="text-[#64748B]">{content.name}</span>
            </p>

            <h1 className="font-[family-name:var(--font-display)] text-[clamp(2rem,8vw,3.75rem)] font-extrabold tracking-tight text-[#0B2545] leading-[1.08]">
              {content.persona}
            </h1>

            <p className="mt-3 sm:mt-4 text-lg sm:text-2xl font-bold text-[#172B3A] leading-snug">
              {content.tagline}
            </p>

            <p className="mt-4 text-base sm:text-lg text-[#64748B] leading-relaxed max-w-2xl">
              {content.mission}
            </p>

            {/* Executive Roles List — quiet unboxed typography */}
            <div className="mt-7 pt-5 border-t border-[#E5EAF0] flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#172B3A]/90">
              {content.roles.map((role, index) => (
                <span key={role} className="inline-flex items-center gap-4">
                  <span className="font-medium">{role}</span>
                  {index < content.roles.length - 1 && (
                    <span aria-hidden="true" className="text-[#CBD5E1] hidden sm:inline">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href="#roadmap"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#13A89E] rounded-lg hover:bg-[#0B7A72] transition-colors duration-200 text-center min-h-[44px] sm:whitespace-nowrap sm:shrink-0"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{content.primaryCta}</span>
              </a>
              <a
                href="#learn"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0B2545] bg-[#F5F8FA] border border-[#E5EAF0] rounded-lg hover:border-[#0B2545]/40 hover:bg-[#EDF3F7] transition-colors duration-200 text-center min-h-[44px] sm:whitespace-nowrap sm:shrink-0"
              >
                <span>{content.secondaryCta}</span>
                <ArrowDownRight className="w-4 h-4 text-[#0B7A72] shrink-0" aria-hidden="true" />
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
      </div>
    </section>
  );
}
