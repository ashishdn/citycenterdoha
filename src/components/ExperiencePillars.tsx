import React, { useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import type { DirectoryCategory, Language } from '../utils/directory';
import { getTranslation } from '../data/translations';
import { MALL_IMAGES } from '../data/mallData';

interface ExperiencePillarsProps {
  lang: Language;
  onSelectCategory: (category: DirectoryCategory) => void;
}

export const ExperiencePillars: React.FC<ExperiencePillarsProps> = ({
  lang,
  onSelectCategory,
}) => {
  const t = getTranslation(lang);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const imageById: Record<string, string> = {
    shops: MALL_IMAGES.retailFashion,
    dining: MALL_IMAGES.diningConservatory,
    entertainment: MALL_IMAGES.entertainmentCinema,
  };

  const accentBorderById: Record<string, string> = {
    shops: 'hover:border-[#263A7C]/60 dark:hover:border-[#7FA4F5]/60',
    dining: 'hover:border-[#C9933B]/70 dark:hover:border-[#DFB464]/70',
    entertainment: 'hover:border-[#0F766E]/60 dark:hover:border-[#4AD1C4]/60',
  };

  const accentTextById: Record<string, string> = {
    shops: 'text-[#263A7C] dark:text-[#7FA4F5]',
    dining: 'text-[#C9933B] dark:text-[#DFB464]',
    entertainment: 'text-[#0F766E] dark:text-[#4AD1C4]',
  };

  const accentBarById: Record<string, string> = {
    shops: '#263A7C',
    dining: '#C9933B',
    entertainment: '#0F766E',
  };

  return (
    <section className="py-16 lg:py-24 border-b border-stone-200/80 dark:border-slate-800/80">
      <div className="container-ccd">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl rtl:leading-[1.28] font-semibold text-[#181C24] dark:text-[#F4F3EF] tracking-tight text-balance">
              {t.pillars.sectionTitle}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-stone-600 dark:text-slate-300 max-w-md leading-relaxed">
            {t.pillars.sectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {t.pillars.items.map((pillar) => {
            const imgSrc = imageById[pillar.id];
            const isFailed = failedImages[pillar.id];

            return (
              <article
                key={pillar.id}
                className={`group flex flex-col rounded-xl overflow-hidden border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#121A2A] card-luxury ${
                  accentBorderById[pillar.id] || ''
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-100 dark:bg-slate-900 shrink-0">
                  {!isFailed ? (
                    <img
                      src={imgSrc}
                      alt={pillar.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [pillar.id]: true }))
                      }
                      className="w-full h-full object-cover card-media-img"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#263A7C]/90 to-[#181C24] flex items-center justify-center p-6">
                      <span className="font-display text-xl text-white">{pillar.title}</span>
                    </div>
                  )}
                  <div className="card-media-veil" aria-hidden="true" />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px]"
                    style={{ backgroundColor: accentBarById[pillar.id] || '#C9933B' }}
                  />
                </div>

                <div className="flex flex-col flex-1 justify-between p-6 lg:p-7">
                  <div>
                    <p
                      className={`text-xs font-semibold tracking-wider tabular-nums mb-2 ${
                        accentTextById[pillar.id] || 'text-[#C9933B]'
                      }`}
                    >
                      {pillar.index}.
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#181C24] dark:text-[#F4F3EF] group-hover:text-[#263A7C] dark:group-hover:text-[#DFB464] transition-colors duration-200">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-slate-300 mb-6">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-100 dark:border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => onSelectCategory(pillar.category)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#263A7C] dark:text-[#DFB464] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263A7C] dark:focus-visible:ring-[#DFB464] rounded-sm py-1"
                    >
                      <span>{pillar.cta}</span>
                      <ArrowIcon
                        className="w-4 h-4 transform-gpu transition-transform duration-200 luxury-ease group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
