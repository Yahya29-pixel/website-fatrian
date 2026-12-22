import { ArrowUpRight, Users } from 'lucide-react';
import { ContentDictionary, ServiceItem } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';
import { WhatsAppCta } from './WhatsAppCta';

interface ServicesSectionProps {
  content: ContentDictionary['services'];
}

function ServiceCard({
  service,
  featured = false,
}: {
  service: ServiceItem;
  featured?: boolean;
}) {
  const communityLink = SITE_CONFIG.contact.nusawaterCommunityUrl;

  return (
    <article
      className={`rounded-2xl border p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200 ${
        featured
          ? 'bg-[#F5F8FA] border-[#CBD5E1] hover:border-[#13A89E]'
          : 'bg-white border-[#E5EAF0] hover:border-[#13A89E]'
      }`}
    >
      <div>
        <div className="flex items-center gap-2 text-xs text-[#64748B]">
          <span className="font-[family-name:var(--font-mono)] font-medium text-[#0B7A72] tabular-nums">
            {service.index}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-medium">{service.category}</span>
        </div>

        <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#0B2545]">
          {service.title}
        </h3>
        <p className="mt-1 text-sm font-semibold text-[#0B7A72]">
          {service.subtitle}
        </p>

        <p className="mt-4 text-sm sm:text-[15px] text-[#172B3A]/90 leading-relaxed">
          {service.description}
        </p>

        {service.topics && service.topics.length > 0 && (
          <p className="mt-4 text-xs font-medium text-[#64748B] leading-relaxed">
            {service.topics.join(' · ')}
          </p>
        )}

        {service.duration && (
          <p className="mt-4 text-xs font-medium text-[#64748B]">
            {service.duration}
          </p>
        )}
      </div>

      <div className="mt-7 pt-5 border-t border-[#E5EAF0] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-[#64748B]">{service.priceLabel}</p>
          <p className="mt-0.5 font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#0B2545] tabular-nums">
            {service.priceValue}
          </p>
        </div>

        {service.isCommunity && communityLink ? (
          <a
            href={communityLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0B2545] text-white hover:bg-[#13A89E] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{service.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        ) : (
          <WhatsAppCta
            label={service.ctaLabel}
            message={service.whatsappMessage}
            variant={featured ? 'navy' : 'primary'}
            size="md"
          />
        )}
      </div>
    </article>
  );
}

export function ServicesSection({ content }: ServicesSectionProps) {
  const corporateServices = content.items.slice(0, 2);
  const individualAndCommunityServices = content.items.slice(2);

  return (
    <section
      id="services"
      className="bg-white border-b border-[#E5EAF0] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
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
          <p className="text-xs text-[#64748B] max-w-sm leading-relaxed">
            {content.pricingNote}
          </p>
        </div>

        {/* Asymmetric 2 + 3 layout for visual hierarchy */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {corporateServices.map((service) => (
            <ServiceCard key={service.id} service={service} featured />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {individualAndCommunityServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
