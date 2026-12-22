/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CONTENT, Language } from './data/content';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndVisionSection } from './components/AboutAndVisionSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { ServicesSection } from './components/ServicesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { PortfolioSection } from './components/PortfolioSection';
import { TestimonialsAndInsightsSection } from './components/TestimonialsAndInsightsSection';
import { NusawaterAndContactSection } from './components/NusawaterAndContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const LANGUAGE_STORAGE_KEY = 'fr_preferred_lang';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'id' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return 'id';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const dict = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = dict.meta.title;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, dict.meta.title]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#172B3A]">
      <Navbar
        lang={lang}
        onToggleLang={setLang}
        content={dict.nav}
        whatsappMessage={dict.floatingWhatsapp.defaultMessage}
      />

      <main className="flex-1">
        <HeroSection content={dict.hero} />
        <AboutAndVisionSection
          about={dict.about}
          visionMission={dict.visionMission}
        />
        <ExpertiseSection content={dict.expertise} />
        <ServicesSection content={dict.services} />
        <ExperienceSection content={dict.experience} />
        <PortfolioSection content={dict.portfolio} />
        <TestimonialsAndInsightsSection
          testimonials={dict.testimonials}
          insights={dict.insights}
        />
        <NusawaterAndContactSection
          nusawater={dict.nusawater}
          contact={dict.contact}
          footer={dict.footer}
          navItems={dict.nav.items}
        />
      </main>

      <FloatingWhatsApp
        label={dict.floatingWhatsapp.label}
        message={dict.floatingWhatsapp.defaultMessage}
      />
    </div>
  );
}
