/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useCallback } from 'react';
import { CONTENT, Language, PageRoute } from './data/content';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CareerCredibilitySection } from './components/CareerCredibilitySection';
import { HappyClientsSection } from './components/HappyClientsSection';
import { RoadmapLeadSection } from './components/RoadmapLeadSection';
import { NusawaterSection } from './components/NusawaterSection';
import { MyStorySection } from './components/MyStorySection';
import { LearnWithMeSection } from './components/LearnWithMeSection';
import { SpeakingTrainingSection } from './components/SpeakingTrainingSection';
import { PortfolioSection } from './components/PortfolioSection';
import { FeaturedInsightsSection } from './components/FeaturedInsightsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { AboutPage } from './components/AboutPage';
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

function getRouteFromHash(): PageRoute {
  const hash = window.location.hash;
  if (hash === '#/about' || hash === '#about-page') {
    return 'about';
  }
  return 'home';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [currentPage, setCurrentPage] = useState<PageRoute>(getRouteFromHash);
  const dict = CONTENT[lang];

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      currentPage === 'about' ? dict.meta.aboutTitle : dict.meta.title;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, currentPage, dict.meta.title, dict.meta.aboutTitle]);

  const handleNavigate = useCallback((target: PageRoute, sectionId?: string) => {
    if (target === 'about') {
      window.location.hash = '#/about';
      setCurrentPage('about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const wasAbout = currentPage === 'about';
    if (sectionId) {
      window.location.hash = `#${sectionId}`;
    } else {
      window.location.hash = '#/';
    }
    setCurrentPage('home');

    if (sectionId && sectionId !== 'home') {
      const delay = wasAbout ? 60 : 0;
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, delay);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentPage]);

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white text-[#172B3A]">
      <Navbar
        lang={lang}
        onToggleLang={setLang}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        content={dict.nav}
        whatsappMessage={dict.floatingWhatsapp.defaultMessage}
      />

      <main className="flex-1">
        {currentPage === 'home' ? (
          <>
            {/* 1. Hero — The Water Career Guy */}
            <HeroSection content={dict.hero} />
            {/* 2. Career Credibility */}
            <CareerCredibilitySection
              content={dict.credibility}
              onOpenAbout={() => handleNavigate('about')}
            />
            {/* Happy Client Logo Marquee */}
            <HappyClientsSection lang={lang} />
            {/* 3. Free Water Career Roadmap */}
            <RoadmapLeadSection lang={lang} content={dict.roadmap} />
            {/* 4. Nusawater Community */}
            <NusawaterSection content={dict.nusawater} />
            {/* 5. My Story */}
            <MyStorySection
              content={dict.story}
              onOpenAbout={() => handleNavigate('about')}
            />
            {/* 6. Learn With Me (Entry, Individual, Premium) */}
            <LearnWithMeSection content={dict.learn} />
            {/* 7. Speaking & Corporate Training (Corporate) */}
            <SpeakingTrainingSection content={dict.speaking} />
            {/* 8. Selected Projects & Impact */}
            <PortfolioSection content={dict.portfolio} />
            {/* 9. Featured Insights */}
            <FeaturedInsightsSection content={dict.insights} />
            {/* 10. Testimonials */}
            <TestimonialsSection content={dict.testimonials} />
            {/* 11. Contact & Collaboration + Footer */}
            <ContactFooterSection
              contact={dict.contact}
              footer={dict.footer}
              navItems={dict.nav.items}
              onNavigate={handleNavigate}
            />
          </>
        ) : (
          <>
            <AboutPage
              aboutPage={dict.aboutPage}
              experience={dict.experience}
              expertise={dict.expertise}
              whatsappMessage={dict.floatingWhatsapp.defaultMessage}
              onBackHome={(sectionId) => handleNavigate('home', sectionId)}
            />
            <ContactFooterSection
              contact={dict.contact}
              footer={dict.footer}
              navItems={dict.nav.items}
              onNavigate={handleNavigate}
            />
          </>
        )}
      </main>

      <FloatingWhatsApp
        label={dict.floatingWhatsapp.label}
        message={dict.floatingWhatsapp.defaultMessage}
      />
    </div>
  );
}
