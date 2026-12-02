import React, { useState } from 'react';
import { Moon, Sun, Menu, X, Globe } from 'lucide-react';
import { CityCenterLogo } from './CityCenterLogo';
import type { DirectoryCategory, Language } from '../utils/directory';
import { getTranslation } from '../data/translations';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigateSection: (sectionId: string, category?: DirectoryCategory) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  isDark,
  onToggleTheme,
  onNavigateSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = getTranslation(lang);

  const navItems: Array<{
    label: string;
    sectionId: string;
    category?: DirectoryCategory;
  }> = [
    { label: t.nav.shops, sectionId: 'directory', category: 'fashion' },
    { label: t.nav.dining, sectionId: 'directory', category: 'dining' },
    { label: t.nav.entertainment, sectionId: 'directory', category: 'entertainment' },
    { label: t.nav.services, sectionId: 'services' },
    { label: t.nav.stay, sectionId: 'hospitality' },
  ];

  const handleNavClick = (sectionId: string, category?: DirectoryCategory) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId, category);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/85 dark:border-slate-800/90 bg-[#FAF9F6]/94 dark:bg-[#0B101B]/94 backdrop-blur-md transition-colors duration-200">
      <div className="container-ccd h-[74px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('top');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263A7C] dark:focus-visible:ring-[#DFB464] rounded-md py-1"
        >
          <CityCenterLogo className="transition-opacity duration-300 group-hover:opacity-90" />
          <span className="font-display text-xl sm:text-[22px] font-semibold tracking-tight text-[#181C24] dark:text-[#F4F3EF] group-hover:text-[#263A7C] dark:group-hover:text-[#DFB464] transition-colors duration-200">
            {t.brandName}
          </span>
        </a>

        {/* Zone 2: Primary Navigation (5 Clean Destinations) */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-stone-600 dark:text-slate-300"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.sectionId, item.category)}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#263A7C] dark:hover:text-[#DFB464] transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-gradient-to-r after:from-[#263A7C] after:to-[#C9933B] dark:after:from-[#DFB464] dark:after:to-[#C9933B] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:luxury-ease after:origin-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263A7C] dark:focus-visible:ring-[#DFB464] rounded-sm cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Language Switcher, Theme Toggle & Contact Action */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={
              lang === 'en' ? 'Switch language to Arabic' : 'Switch language to English'
            }
            data-testid="lang-toggle"
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-semibold tracking-wide text-stone-700 dark:text-slate-200 border border-stone-200 dark:border-slate-700 rounded-md hover:border-[#263A7C] dark:hover:border-[#DFB464] hover:text-[#263A7C] dark:hover:text-[#DFB464] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263A7C] dark:focus-visible:ring-[#DFB464]"
          >
            <Globe className="w-3.5 h-3.5 hidden sm:inline-block" aria-hidden="true" />
            <span>{lang === 'en' ? t.controls.switchToArabic : t.controls.switchToEnglish}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? t.controls.lightMode : t.controls.darkMode}
            data-testid="theme-toggle"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-stone-200 dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:border-[#263A7C] dark:hover:border-[#DFB464] hover:text-[#263A7C] dark:hover:text-[#DFB464] transition-colors duration-200 shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263A7C] dark:focus-visible:ring-[#DFB464]"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-[#DFB464]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[#263A7C]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            data-testid="header-contact-btn"
            className="hidden md:inline-flex items-center px-4 py-2.5 text-xs font-semibold tracking-wide text-white bg-gradient-to-r from-[#263A7C] to-[#2D50A7] hover:from-[#1B2B61] hover:to-[#263A7C] dark:from-[#C9933B] dark:to-[#DFB464] dark:text-[#0B101B] dark:hover:from-[#DFB464] dark:hover:to-[#ECC880] rounded-md transition-colors duration-200 shadow-sm whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#263A7C] dark:focus-visible:ring-[#DFB464]"
          >
            {t.controls.contactCta}
          </button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.controls.closeMenu : t.controls.openMenu}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-stone-200 dark:border-slate-700 text-stone-800 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors duration-200 cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 dark:border-slate-800 bg-[#FAF9F6] dark:bg-[#0B101B] px-5 py-5 space-y-4">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.sectionId, item.category)}
                className="w-full text-start px-3 py-3 text-base font-medium text-stone-800 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800/70 rounded-md transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="pt-3 border-t border-stone-200 dark:border-slate-800 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium border border-stone-300 dark:border-slate-700 rounded-md text-stone-800 dark:text-slate-100 flex-1"
            >
              <Globe className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'en' ? t.controls.switchToArabic : 'English'}</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#263A7C] dark:bg-[#C9933B] dark:text-[#0B101B] rounded-md flex-1"
            >
              {t.controls.contactCta}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
