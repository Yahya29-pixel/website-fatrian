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

function FlagIndonesia({ className = 'w-4 h-[11px]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      aria-hidden="true"
      className={`${className} rounded-[2px] overflow-hidden shrink-0 ring-1 ring-inset ring-black/15`}
    >
      <rect width="24" height="8" y="0" fill="#CE1126" />
      <rect width="24" height="8" y="8" fill="#FFFFFF" />
    </svg>
  );
}

function FlagUK({ className = 'w-4 h-[11px]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      aria-hidden="true"
      className={`${className} rounded-[2px] overflow-hidden shrink-0 ring-1 ring-inset ring-black/15`}
    >
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.6" />
      <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5.2" />
      <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="3.2" />
    </svg>
  );
}

interface LanguageOption {
  code: Language;
  label: string;
  ariaLabel: string;
}

const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'id', label: 'Indonesia', ariaLabel: 'Bahasa Indonesia' },
  { code: 'en', label: 'Inggris', ariaLabel: 'Bahasa Inggris' },
];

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 xl:gap-4">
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
          className="hidden lg:flex items-center gap-3.5 xl:gap-4"
        >
          {content.items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-[13px] xl:text-sm font-medium text-[#172B3A]/80 hover:text-[#0B2545] relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#13A89E] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher & Primary Action */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={lang === 'id' ? 'Pilihan bahasa' : 'Language selector'}
            className="inline-flex items-center p-0.5 rounded-lg bg-[#F5F8FA] border border-[#E5EAF0] shrink-0"
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const isActive = lang === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => onToggleLang(option.code)}
                  aria-pressed={isActive}
                  aria-label={option.ariaLabel}
                  title={option.label}
                  className={`inline-flex items-center justify-center min-w-[34px] min-h-[30px] px-2 py-1 rounded-md transition-colors duration-150 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13A89E] ${
                    isActive
                      ? 'bg-[#0B2545] shadow-xs'
                      : 'opacity-70 hover:opacity-100 hover:bg-white/70'
                  }`}
                >
                  {option.code === 'id' ? (
                    <FlagIndonesia className="w-5 h-[14px]" />
                  ) : (
                    <FlagUK className="w-5 h-[14px]" />
                  )}
                </button>
              );
            })}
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

          <div
            role="group"
            aria-label={lang === 'id' ? 'Pilihan bahasa' : 'Language selector'}
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F5F8FA] border border-[#E5EAF0] mb-3"
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const isActive = lang === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => onToggleLang(option.code)}
                  aria-pressed={isActive}
                  aria-label={option.ariaLabel}
                  title={option.label}
                  className={`inline-flex items-center justify-center min-w-[44px] min-h-[36px] px-3 py-1.5 rounded-md transition-colors duration-150 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13A89E] ${
                    isActive
                      ? 'bg-[#0B2545] shadow-xs'
                      : 'opacity-70 hover:opacity-100 hover:bg-white/70'
                  }`}
                >
                  {option.code === 'id' ? (
                    <FlagIndonesia className="w-6 h-4" />
                  ) : (
                    <FlagUK className="w-6 h-4" />
                  )}
                </button>
              );
            })}
          </div>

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
