import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Compass, Clock, MapPin } from 'lucide-react';
import { getMallOpenStatus, type Language } from '../utils/directory';
import { getTranslation } from '../data/translations';
import { MALL_IMAGES } from '../data/mallData';

interface HeroSectionProps {
  lang: Language;
  onExploreDirectory: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onExploreDirectory,
  onNavigateSection,
}) => {
  const [imgError, setImgError] = useState(false);
  const t = getTranslation(lang);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  // Compute Doha local status (UTC+3)
  const now = new Date();
  const dohaHour = (now.getUTCHours() + 3) % 24;
  const dohaDay = now.getUTCDay();
  const status = getMallOpenStatus(dohaHour, dohaDay);

  const metricAccents = [
    'text-[#263A7C] dark:text-[#DFB464]',
    'text-[#C9933B] dark:text-[#E8C47B]',
    'text-[#2D50A7] dark:text-[#7FA4F5]',
    'text-[#0F766E] dark:text-[#4AD1C4]',
  ];

  return (
    <section
      id="top"
      className="relative pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-stone-200/80 dark:border-slate-800/80 overflow-hidden"
    >
      {/* Subtle Logo-Inspired Warm Amber & Navy Ambient Backdrop Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 end-0 w-[560px] h-[420px] bg-gradient-to-bl from-[#C9933B]/12 via-[#263A7C]/6 to-transparent blur-3xl dark:from-[#C9933B]/10 dark:via-[#263A7C]/15"
      />

      <div className="container-ccd relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C9933B] dark:text-[#DFB464] mb-4">
                {t.hero.eyebrow}
              </p>
              <h1 className="font-display text-[clamp(2.2rem,4.1vw,3.75rem)] leading-[1.08] rtl:leading-[1.28] font-semibold text-[#181C24] dark:text-[#F4F3EF] tracking-tight text-balance mb-6">
                {t.hero.title}
              </h1>
              <p className="text-base sm:text-[17px] leading-relaxed text-stone-600 dark:text-slate-300 max-w-xl mb-8">
                {t.hero.subtitle}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreDirectory}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-[#263A7C] to-[#2D50A7] hover:from-[#1B2B61] hover:to-[#263A7C] dark:from-[#C9933B] dark:to-[#DFB464] dark:text-[#0B101B] dark:hover:from-[#DFB464] dark:hover:to-[#ECC880] rounded-md transition-colors duration-200 shadow-md shadow-[#263A7C]/15 dark:shadow-[#C9933B]/15 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#263A7C] dark:focus-visible:ring-[#DFB464]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowIcon className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateSection('mall-map')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#263A7C] dark:text-[#DFB464] bg-[#263A7C]/5 dark:bg-[#DFB464]/10 border border-[#263A7C]/25 dark:border-[#DFB464]/35 hover:bg-[#263A7C]/10 dark:hover:bg-[#DFB464]/20 rounded-md transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263A7C] dark:focus-visible:ring-[#DFB464]"
              >
                <Compass className="w-4 h-4 text-[#C9933B] dark:text-[#DFB464]" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </button>
            </div>
          </div>

          {/* Architectural Hero Media Column */}
          <div className="lg:col-span-7">
            <div className="group relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden border border-stone-200/90 dark:border-slate-800 bg-stone-200 dark:bg-slate-900 shadow-lg shadow-[#263A7C]/8 dark:shadow-black/30">
              {!imgError ? (
                <img
                  src={MALL_IMAGES.heroAtrium}
                  alt={
                    lang === 'ar'
                      ? 'البهو الرئيسي المضاء بنور الشمس في سيتي سنتر الدوحة'
                      : 'Sunlit limestone architectural atrium inside City Center Doha'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center card-media-img"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#263A7C] to-[#121A2A] text-white p-8">
                  <span className="font-display text-2xl">{t.brandName}</span>
                </div>
              )}
              <div className="card-media-veil" aria-hidden="true" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141D3B]/60 via-[#141D3B]/20 to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Live Status & Demo Site Quick-Route Strip */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center justify-between gap-4 px-6 py-4 rounded-xl border border-[#263A7C]/15 dark:border-slate-700 bg-gradient-to-r from-[#263A7C]/8 via-white to-white dark:from-[#162348] dark:via-[#121A2A] dark:to-[#121A2A]">
            <div className="flex items-center gap-3.5">
              <Clock className="w-5 h-5 text-[#263A7C] dark:text-[#DFB464] shrink-0" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#181C24] dark:text-[#F4F3EF]">
                  {t.statusBar.scheduleLabel}
                </p>
                <p className="text-xs font-medium text-[#0F766E] dark:text-emerald-400 mt-0.5">
                  {status.isOpen ? t.statusBar.nowOpen : t.statusBar.closedNow} ·{' '}
                  <span className="text-stone-500 dark:text-slate-400 tabular-nums">
                    {lang === 'ar' ? status.todayHoursAr : status.todayHoursEn}
                  </span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigateSection('about-us')}
              className="text-xs font-semibold text-[#263A7C] dark:text-[#DFB464] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              {t.statusBar.aboutCta}
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 px-6 py-4 rounded-xl border border-[#C9933B]/25 dark:border-slate-700 bg-gradient-to-r from-[#C9933B]/10 via-white to-white dark:from-[#261D12] dark:via-[#121A2A] dark:to-[#121A2A]">
            <div className="flex items-center gap-3.5">
              <MapPin className="w-5 h-5 text-[#C9933B] dark:text-[#DFB464] shrink-0" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#181C24] dark:text-[#F4F3EF]">
                  {t.statusBar.mapCta}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigateSection('mall-map')}
                  className="text-xs font-semibold text-[#263A7C] dark:text-[#DFB464] hover:underline underline-offset-4 mt-0.5 cursor-pointer"
                >
                  {lang === 'ar' ? 'تصفح الطوابق والبوابات' : 'Levels Ground – 4 · DECC Metro Link'}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigateSection('zones')}
              className="text-xs font-semibold text-[#B55E22] dark:text-[#DFB464] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              {t.statusBar.zonesCta}
            </button>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Key Figures Strip */}
        <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 border border-stone-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#121A2A] divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-stone-200 dark:divide-slate-800 shadow-xs">
          {t.hero.metrics.map((metric, idx) => (
            <div key={metric.label} className="px-6 py-5 lg:py-6">
              <p
                className={`font-display text-3xl sm:text-4xl font-semibold tabular-nums ${
                  metricAccents[idx % metricAccents.length]
                }`}
              >
                {metric.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-medium text-stone-600 dark:text-slate-300">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
