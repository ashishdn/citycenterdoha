import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CityCenterLogo } from './CityCenterLogo';
import type { DirectoryCategory, Language } from '../utils/directory';
import { OFFICIAL_URLS } from '../data/mallData';
import { getTranslation } from '../data/translations';

interface FooterProps {
  lang: Language;
  onNavigateSection: (sectionId: string, category?: DirectoryCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigateSection }) => {
  const t = getTranslation(lang);

  const transitUrls = [
    OFFICIAL_URLS.directionsMetro,
    OFFICIAL_URLS.directionsCar,
    OFFICIAL_URLS.directionsMetro,
  ];

  return (
    <footer className="bg-[#162044] text-slate-100 dark:bg-[#070B13] dark:text-[#F4F3EF] transition-colors duration-200 border-t border-[#C9933B]/30">
      <div className="container-ccd py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <CityCenterLogo />
              <div>
                <p className="font-display text-2xl font-semibold leading-none text-white">
                  {t.brandName}
                </p>
                <p className="text-xs text-[#DFB464] mt-1">{t.brandArabicSub}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 max-w-sm">
              {t.footer.about}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#DFB464] mb-4">
              {t.footer.exploreHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('directory', 'fashion')}
                  className="hover:text-[#DFB464] transition-colors cursor-pointer"
                >
                  {t.nav.shops}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('directory', 'dining')}
                  className="hover:text-[#DFB464] transition-colors cursor-pointer"
                >
                  {t.nav.dining}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('directory', 'entertainment')}
                  className="hover:text-[#DFB464] transition-colors cursor-pointer"
                >
                  {t.nav.entertainment}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('services')}
                  className="hover:text-[#DFB464] transition-colors cursor-pointer"
                >
                  {t.nav.services}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('mall-map')}
                  className="hover:text-[#DFB464] transition-colors cursor-pointer"
                >
                  {t.statusBar.mapCta}
                </button>
              </li>
            </ul>
          </div>

          {/* Directions */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#DFB464] mb-4">
              {t.footer.transitHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-200">
              {t.hospitality.transitItems.map((item, idx) => (
                <li key={item.mode}>
                  <a
                    href={transitUrls[idx]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#DFB464] transition-colors"
                  >
                    <span>{item.mode}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://citycenterdoha.com/press-release/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#DFB464] transition-colors"
                >
                  <span>{t.footer.pressReleases}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#DFB464] mb-4">
              {t.footer.contactHeading}
            </h3>
            <div className="space-y-2 text-sm text-slate-200">
              <p>{t.contact.addressValue}</p>
              <p dir="ltr" className="tabular-nums">
                +974 4483 9990
              </p>
              <p dir="ltr">info@citycenterdoha.com</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <p className="text-center sm:text-start">
            {t.footer.copyright} ·{' '}
            <a
              href="https://ashishweb10.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#DFB464] hover:text-white underline underline-offset-4 transition-colors"
            >
              Ashishweb
            </a>
          </p>
          <p>West Bay · Doha, Qatar</p>
        </div>
      </div>
    </footer>
  );
};
