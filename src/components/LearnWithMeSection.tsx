import { Check } from 'lucide-react';
import { ContentDictionary, ProductItem } from '../data/content';
import { WhatsAppCta } from './WhatsAppCta';

interface LearnWithMeSectionProps {
  content: ContentDictionary['learn'];
}

function CareerProductCard({ product }: { product: ProductItem }) {
  return (
    <article className="bg-white border border-[#E5EAF0] hover:border-[#13A89E] rounded-2xl p-5 sm:p-8 flex flex-col justify-between transition-colors duration-200">
      <div>
        <p className="text-xs font-semibold text-[#0B7A72]">
          {product.levelLabel}
          {product.format && (
            <>
              <span aria-hidden="true" className="mx-2 text-[#CBD5E1]">
                ·
              </span>
              <span className="text-[#64748B] font-medium">{product.format}</span>
            </>
          )}
        </p>

        <h4 className="mt-3 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#0B2545]">
          {product.title}
        </h4>
        <p className="mt-1 text-sm font-medium text-[#172B3A]">
          {product.subtitle}
        </p>

        <p className="mt-4 text-sm sm:text-[15px] text-[#64748B] leading-relaxed">
          {product.description}
        </p>
      </div>

      <div className="mt-7 pt-5 border-t border-[#E5EAF0] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-[#64748B]">{product.priceLabel}</p>
          <p className="mt-0.5 font-[family-name:var(--font-display)] text-xl font-bold text-[#0B2545] tabular-nums">
            {product.priceValue}
          </p>
        </div>

        <WhatsAppCta
          label={product.ctaLabel}
          message={product.whatsappMessage}
          variant="primary"
          size="md"
        />
      </div>
    </article>
  );
}

export function LearnWithMeSection({ content }: LearnWithMeSectionProps) {
  const { premiumItem } = content;

  return (
    <section
      id="learn"
      className="bg-[#F5F8FA] border-b border-[#E5EAF0] py-16 sm:py-20 lg:py-24"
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

        {/* Entry Tier */}
        <div className="mt-12">
          <h3 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#0B2545] pb-3 border-b border-[#E5EAF0]">
            {content.tierHeadings.entry}
          </h3>
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {content.entryItems.map((item) => (
              <CareerProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>

        {/* Individual Tier */}
        <div className="mt-12">
          <h3 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#0B2545] pb-3 border-b border-[#E5EAF0]">
            {content.tierHeadings.individual}
          </h3>
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {content.individualItems.map((item) => (
              <CareerProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>

        {/* Premium Tier — Marquee Spotlight */}
        <div className="mt-12">
          <h3 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#0B2545] pb-3 border-b border-[#E5EAF0]">
            {content.tierHeadings.premium}
          </h3>
          <article className="mt-6 bg-[#0B2545] text-white rounded-2xl p-5 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#5EEAD4]">
                {premiumItem.levelLabel}
                {premiumItem.format && (
                  <>
                    <span aria-hidden="true" className="mx-2 text-white/30">
                      ·
                    </span>
                    <span className="text-white/75 font-medium">{premiumItem.format}</span>
                  </>
                )}
              </p>
              <h4 className="mt-3 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-extrabold tracking-tight">
                {premiumItem.title}
              </h4>
              <p className="mt-2 text-base font-medium text-white/85">
                {premiumItem.subtitle}
              </p>
              <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed max-w-2xl">
                {premiumItem.description}
              </p>

              <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                <div>
                  <p className="text-xs text-white/70">{premiumItem.priceLabel}</p>
                  <p className="mt-0.5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-extrabold text-[#5EEAD4] tabular-nums">
                    {premiumItem.priceValue}
                  </p>
                </div>
                <WhatsAppCta
                  label={premiumItem.ctaLabel}
                  message={premiumItem.whatsappMessage}
                  variant="dark-surface"
                  size="lg"
                />
              </div>
            </div>

            {premiumItem.highlights && (
              <div className="lg:col-span-5 bg-white/5 border border-white/15 rounded-2xl p-5 sm:p-7">
                <ul className="space-y-4">
                  {premiumItem.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-white/90 leading-relaxed"
                    >
                      <Check
                        className="w-4 h-4 text-[#5EEAD4] mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
