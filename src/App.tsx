/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ExperiencePillars } from './components/ExperiencePillars';
import { MallZonesAndMap } from './components/MallZonesAndMap';
import { DirectorySection } from './components/DirectorySection';
import { HospitalityAndServices } from './components/HospitalityAndServices';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { DirectoryCategory, Language, MallFloor } from './utils/directory';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('ccd-lang');
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('ccd-theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [activeCategory, setActiveCategory] = useState<DirectoryCategory>('all');
  const [activeFloor, setActiveFloor] = useState<MallFloor>('all');
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('ccd-lang', lang);
    } catch {
      // ignore storage failure
    }
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('ccd-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage failure
    }
  }, [isDark]);

  const handleNavigateSection = (sectionId: string, category?: DirectoryCategory) => {
    if (category) {
      setActiveCategory(category);
      setActiveFloor('all');
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExploreLevelDirectory = (floor: Exclude<MallFloor, 'all'>) => {
    setActiveCategory('all');
    setActiveFloor(floor);
    const target = document.getElementById('directory');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#181C24] dark:bg-[#0B101B] dark:text-[#F4F3EF] transition-colors duration-200">
      <Header
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigateSection={handleNavigateSection}
      />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          onExploreDirectory={() => handleNavigateSection('directory', 'all')}
          onNavigateSection={(sectionId) => handleNavigateSection(sectionId)}
        />

        <ExperiencePillars
          lang={lang}
          onSelectCategory={(cat) => handleNavigateSection('directory', cat)}
        />

        <MallZonesAndMap
          lang={lang}
          onSelectZoneDirectory={(cat) => handleNavigateSection('directory', cat)}
          onExploreLevelDirectory={handleExploreLevelDirectory}
        />

        <DirectorySection
          lang={lang}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          activeFloor={activeFloor}
          onFloorChange={setActiveFloor}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onClearSaved={() => setSavedIds([])}
        />

        <HospitalityAndServices
          lang={lang}
          onNavigateContact={() => handleNavigateSection('contact')}
        />

        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} onNavigateSection={handleNavigateSection} />
    </div>
  );
}
