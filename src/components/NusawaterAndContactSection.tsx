import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Linkedin,
  Instagram,
  Facebook,
  MessageCircle,
  Users,
} from 'lucide-react';
import { ContentDictionary } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';
import { MonogramFR } from './MonogramFR';
import { WhatsAppCta } from './WhatsAppCta';

interface NusawaterAndContactSectionProps {
  nusawater: ContentDictionary['nusawater'];
  contact: ContentDictionary['contact'];
  footer: ContentDictionary['footer'];
  navItems: ContentDictionary['nav']['items'];
}

export function NusawaterAndContactSection({
  nusawater,
  contact,
  footer,
  navItems,
}: NusawaterAndContactSectionProps) {
  const [selectedTopicId, setSelectedTopicId] = useState(
    contact.topics[0]?.id ?? 'speaker'
  );

  const selectedTopic =
    contact.topics.find((t) => t.id === selectedTopicId) ?? contact.topics[0];

  const communityUrl = SITE_CONFIG.contact.nusawaterCommunityUrl;

  return (
    <>
      {/* NUSAWATER COMMUNITY SECTION */}
      <section
        id="nusawater"
        className="bg-[#F5F8FA] border-b border-[#E5EAF0] py-16 sm:py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#E5EAF0] rounded-2xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-semibold text-[#0B7A72] tracking-wide">
                {nusawater.kicker}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B2545]">
                {nusawater.heading}
              </h2>
              <p className="mt-2 text-lg font-semibold text-[#0B7A72]">
                {nusawater.positioning}
              </p>
              <p className="mt-4 text-base text-[#172B3A] leading-relaxed max-w-2xl">
                {nusawater.description}
              </p>

              <div className="mt-8">
                {communityUrl ? (
                  <a
                    href={communityUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0B2545] text-white font-semibold text-sm sm:text-base hover:bg-[#13A89E] transition-colors whitespace-nowrap"
                  >
                    <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{nusawater.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <WhatsAppCta
                    label={nusawater.ctaLabel}
                    message={nusawater.whatsappMessage}
                    variant="navy"
                    size="lg"
                  />
                )}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F5F8FA] border border-[#E5EAF0] rounded-2xl p-6 sm:p-8">
              <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0B2545] pb-4 border-b border-[#E5EAF0]">
                {nusawater.pillarsTitle}
              </h3>
              <ul className="mt-5 space-y-3.5">
                {nusawater.pillars.map((pillar) => (
                  <li
                    key={pillar}
                    className="flex items-center gap-3 text-sm sm:text-base font-medium text-[#172B3A]"
                  >
                    <Check
                      className="w-4 h-4 text-[#13A89E] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & CALL TO ACTION SECTION */}
      <section
        id="contact"
        className="bg-[#0B2545] text-white py-16 sm:py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-semibold text-[#5EEAD4] tracking-wide">
                {contact.kicker}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                {contact.heading}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
                {contact.subheading}
              </p>

              {/* Interactive Topic Selector for Pre-Filled WhatsApp Message */}
              <div className="mt-8">
                <p className="text-xs sm:text-sm font-medium text-white/75 mb-3">
                  {contact.topicsLabel}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {contact.topics.map((topic) => {
                    const isActive = topic.id === selectedTopic.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setSelectedTopicId(topic.id)}
                        className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 cursor-pointer ${
                          isActive
                            ? 'bg-[#13A89E] border-[#13A89E] text-white'
                            : 'bg-white/5 border-white/15 text-white/85 hover:border-white/40 hover:bg-white/10'
                        }`}
                      >
                        {topic.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
                <WhatsAppCta
                  label={contact.whatsappButtonLabel}
                  message={selectedTopic.message}
                  variant="dark-surface"
                  size="lg"
                />
                <span className="text-xs text-white/70 max-w-xs leading-relaxed">
                  {contact.availabilityNote}
                </span>
              </div>
            </div>

            {/* Direct Channels & Social Links */}
            <div className="lg:col-span-5 bg-white/5 border border-white/15 rounded-2xl p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#5EEAD4]">
                  {contact.directChannelsLabel}
                </p>
                <div className="mt-4 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#13A89E]/20 text-[#5EEAD4] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-white/70">{contact.whatsappTitle}</p>
                    <a
                      href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-[family-name:var(--font-mono)] text-base sm:text-lg font-medium text-white hover:text-[#5EEAD4] transition-colors"
                    >
                      {SITE_CONFIG.contact.whatsappDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/15">
                <p className="text-xs font-semibold tracking-wide text-[#5EEAD4] mb-4">
                  {contact.socialLabel}
                </p>
                <ul className="space-y-3">
                  <li>
                    <a
                      href={SITE_CONFIG.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#13A89E] transition-colors group"
                    >
                      <span className="flex items-center gap-3 text-sm font-medium">
                        <Linkedin className="w-4 h-4 text-[#5EEAD4]" aria-hidden="true" />
                        <span>LinkedIn · fatrian-rubiansyah-rusydy</span>
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-white/60 group-hover:text-[#5EEAD4]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_CONFIG.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#13A89E] transition-colors group"
                    >
                      <span className="flex items-center gap-3 text-sm font-medium">
                        <Instagram className="w-4 h-4 text-[#5EEAD4]" aria-hidden="true" />
                        <span>Instagram · @fatrian.rusydy</span>
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-white/60 group-hover:text-[#5EEAD4]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_CONFIG.contact.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#13A89E] transition-colors group"
                    >
                      <span className="flex items-center gap-3 text-sm font-medium">
                        <Facebook className="w-4 h-4 text-[#5EEAD4]" aria-hidden="true" />
                        <span>Facebook · fatrian.rusydy</span>
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-white/60 group-hover:text-[#5EEAD4]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUIET EXECUTIVE FOOTER */}
      <footer className="bg-[#071930] text-white/80 border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <MonogramFR variant="light" size="sm" />
                <span className="font-[family-name:var(--font-display)] text-base font-bold text-white tracking-tight">
                  FATRIAN RUSYDY
                </span>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-white/65 leading-relaxed">
                {footer.tagline}
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-white/90 mb-3">
                {footer.navigationTitle}
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    className="text-white/65 hover:text-[#5EEAD4] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-white/90 mb-3">
                {footer.connectTitle}
              </p>
              <div className="space-y-2 text-xs sm:text-sm text-white/65">
                <p>
                  <a
                    href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#5EEAD4] transition-colors"
                  >
                    WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={SITE_CONFIG.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#5EEAD4] transition-colors"
                  >
                    LinkedIn
                  </a>
                  {' · '}
                  <a
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#5EEAD4] transition-colors"
                  >
                    Instagram
                  </a>
                  {' · '}
                  <a
                    href={SITE_CONFIG.contact.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#5EEAD4] transition-colors"
                  >
                    Facebook
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-white/55">
            <p>{footer.copyright}</p>
            <p>fatrianrusydy.id</p>
          </div>
        </div>
      </footer>
    </>
  );
}
