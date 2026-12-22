import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { ContentDictionary, Language } from '../data/content';
import { MonogramFR } from './MonogramFR';
import { WhatsAppCta } from './WhatsAppCta';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  content: ContentDictionary['nav'];
  whatsappMessage: string;
}

export function Navbar({
  lang,
  onToggleLang,
  content,
  whatsappMessage,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-[#E5EAF0] shadow-[0_1px_12px_rgba(11,37,69,0.05)]'
          : 'bg-white border-[#E5EAF0]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#13A89E] rounded-md"
        >
          <MonogramFR variant="navy" size="sm" />
          <span className="font-[family-name:var(--font-display)] text-sm sm:text-base font-bold tracking-tight text-[#0B2545]">
            FATRIAN RUSYDY
          </span>
        </a>

        {/* Zone 2: Clean single-line text navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6"
        >
          {content.items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-sm font-medium text-[#172B3A]/80 hover:text-[#0B2545] relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#13A89E] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher & Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center p-0.5 rounded-lg bg-[#F5F8FA] border border-[#E5EAF0]"
          >
            <button
              type="button"
              onClick={() => onToggleLang('id')}
              aria-pressed={lang === 'id'}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                lang === 'id'
                  ? 'bg-[#0B2545] text-white'
                  : 'text-[#64748B] hover:text-[#0B2545]'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#0B2545] text-white'
                  : 'text-[#64748B] hover:text-[#0B2545]'
              }`}
            >
              EN
            </button>
          </div>

          <WhatsAppCta
            label={content.connectCta}
            message={whatsappMessage}
            variant="navy"
            size="sm"
            className="hidden sm:inline-flex"
          />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? content.closeMenuLabel : content.openMenuLabel}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5EAF0] text-[#0B2545] hover:bg-[#F5F8FA] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5EAF0] bg-white px-4 py-4 shadow-lg">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2 mb-4">
            {content.items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={handleNavClick}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#172B3A] hover:bg-[#F5F8FA] hover:text-[#0B2545] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#E5EAF0] flex items-center justify-between gap-3">
            <WhatsAppCta
              label={content.connectCta}
              message={whatsappMessage}
              variant="primary"
              size="md"
              className="w-full"
            />
          </div>
        </div>
      )}
    </header>
  );
}
