import { useState } from 'react';
import {
  ArrowUpRight,
  Linkedin,
  Instagram,
  Facebook,
  MessageCircle,
} from 'lucide-react';
import { ContentDictionary, NavItem, PageRoute } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';
import { MonogramFR } from './MonogramFR';
import { WhatsAppCta } from './WhatsAppCta';

interface ContactFooterSectionProps {
  contact: ContentDictionary['contact'];
  footer: ContentDictionary['footer'];
  navItems: NavItem[];
  onNavigate: (target: PageRoute, sectionId?: string) => void;
}

export function ContactFooterSection({
  contact,
  footer,
  navItems,
  onNavigate,
}: ContactFooterSectionProps) {
  const [selectedTopicId, setSelectedTopicId] = useState(
    contact.topics[0]?.id ?? 'career-program'
  );

  const selectedTopic =
    contact.topics.find((t) => t.id === selectedTopicId) ?? contact.topics[0];

  return (
    <>
      {/* SECTION 11: CONTACT & COLLABORATION */}
      <section
        id="contact"
        className="bg-[#0B2545] text-white py-16 sm:py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-semibold text-[#5EEAD4]">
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
                        className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 cursor-pointer text-left leading-snug max-w-full sm:whitespace-nowrap ${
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
            <div className="lg:col-span-5 bg-white/5 border border-white/15 rounded-2xl p-5 sm:p-8 space-y-6 min-w-0">
              <div>
                <p className="text-xs font-semibold text-[#5EEAD4]">
                  {contact.directChannelsLabel}
                </p>
                <div className="mt-4 flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#13A89E]/20 text-[#5EEAD4] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-white/70">{contact.whatsappTitle}</p>
                    <a
                      href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-[family-name:var(--font-mono)] text-base sm:text-lg font-medium text-white hover:text-[#5EEAD4] transition-colors break-all sm:break-normal"
                    >
                      {SITE_CONFIG.contact.whatsappDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/15">
                <p className="text-xs font-semibold text-[#5EEAD4] mb-4">
                  {contact.socialLabel}
                </p>
                <ul className="space-y-3">
                  <li>
                    <a
                      href={SITE_CONFIG.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#13A89E] transition-colors group min-w-0"
                    >
                      <span className="flex items-center gap-3 text-sm font-medium min-w-0">
                        <Linkedin className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
                        <span className="truncate">LinkedIn · fatrian-rubiansyah-rusydy</span>
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-white/60 group-hover:text-[#5EEAD4] shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_CONFIG.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#13A89E] transition-colors group min-w-0"
                    >
                      <span className="flex items-center gap-3 text-sm font-medium min-w-0">
                        <Instagram className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
                        <span className="truncate">Instagram · @fatrian.rusydy</span>
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-white/60 group-hover:text-[#5EEAD4] shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_CONFIG.contact.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#13A89E] transition-colors group min-w-0"
                    >
                      <span className="flex items-center gap-3 text-sm font-medium min-w-0">
                        <Facebook className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
                        <span className="truncate">Facebook · fatrian.rusydy</span>
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-white/60 group-hover:text-[#5EEAD4] shrink-0"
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
              <p className="mt-3 text-xs sm:text-sm text-white/75 leading-relaxed">
                {footer.tagline}
              </p>
              <p className="mt-1.5 text-xs text-white/55 leading-relaxed">
                {footer.mission}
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
                    href={
                      item.target === 'about'
                        ? '#/about'
                        : item.sectionId
                          ? `#${item.sectionId}`
                          : '#/'
                    }
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.target, item.sectionId);
                    }}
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
