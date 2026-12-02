import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Train,
  Car,
  Compass,
} from 'lucide-react';
import {
  formatFloorLabel,
  type DirectoryCategory,
  type Language,
  type MallFloor,
} from '../utils/directory';
import { DIRECTORY_ITEMS, MALL_ZONES, OFFICIAL_URLS } from '../data/mallData';
import { getTranslation } from '../data/translations';

interface MallZonesAndMapProps {
  lang: Language;
  onSelectZoneDirectory: (category: DirectoryCategory) => void;
  onExploreLevelDirectory: (floor: Exclude<MallFloor, 'all'>) => void;
}

const LEVELS: Exclude<MallFloor, 'all'>[] = [
  'Ground',
  'Level 1',
  'Level 2',
  'Level 3',
  'Level 4',
];

const LEVEL_BLUEPRINT: Record<
  Exclude<MallFloor, 'all'>,
  {
    gateEn: string;
    gateAr: string;
    parking: string;
    wingTagsEn: string[];
    wingTagsAr: string[];
    accentColor: string;
  }
> = {
  Ground: {
    gateEn: 'DECC Metro Bridge · Main Royal Concourse',
    gateAr: 'جسر مترو المعارض · البهو الملكي الرئيسي',
    parking: 'B1 Direct Lifts · Main Valet',
    wingTagsEn: ['Heritage Oud Arcade', 'South Anchor Carrefour', 'Metro Café Arrival'],
    wingTagsAr: ['رواق العود التراثي', 'كارفور الجنوبي', 'مدخل مقاهي المترو'],
    accentColor: '#263A7C',
  },
  'Level 1': {
    gateEn: 'JW Marriott & Marriott Marquis Concourse',
    gateAr: 'ممر فندقي جي دبليو ماريوت وماريوت ماركيز',
    parking: 'P1 Gates 2, 3 & 4',
    wingTagsEn: ['Soho Square Bistros', 'West Bay New Wing', 'Sephora & Fragrance Hall'],
    wingTagsAr: ['سوهو سكوير', 'التوسعة الجديدة', 'قاعة سيفورا والعطور'],
    accentColor: '#2D50A7',
  },
  'Level 2': {
    gateEn: 'Skybridge Link · East Gold Gallery',
    gateAr: 'الجسر المعلق · جناح الذهب الشرقي',
    parking: 'P2 Gates 1, 2 & 3',
    wingTagsEn: ['Golden Souq (22K Gold)', 'Virgin Megastore', 'Flagship Sportswear'],
    wingTagsAr: ['السوق الذهبي', 'فيرجن ميجاستور', 'متاجر الرياضة الكبرى'],
    accentColor: '#C9933B',
  },
  'Level 3': {
    gateEn: 'Dining Boulevard & Cultural Atrium',
    gateAr: 'بوليفارد المطاعم والساحة العربية',
    parking: 'P3 Gates 2, 3 & 4',
    wingTagsEn: ['Food Court & Bistros', 'Arabian Court Artisans', 'Home Centre Interiors'],
    wingTagsAr: ['بوليفارد المطاعم', 'الساحة العربية التراثية', 'هوم سنتر للديكور'],
    accentColor: '#B55E22',
  },
  'Level 4': {
    gateEn: 'Skyline Entertainment Express Lifts',
    gateAr: 'مصاعد طابق الترفيه والسينما السريعة',
    parking: 'P4 Express Roof Deck',
    wingTagsEn: ['14-Screen Grand Cinema', 'Dolby Atmos & VIP', 'Fun City Family Arena'],
    wingTagsAr: ['سينما ١٤ شاشة', 'دولبي أتموس وكبار الشخصيات', 'فن سيتي للعائلات'],
    accentColor: '#0F766E',
  },
};

export const MallZonesAndMap: React.FC<MallZonesAndMapProps> = ({
  lang,
  onSelectZoneDirectory,
  onExploreLevelDirectory,
}) => {
  const t = getTranslation(lang);
  const [activeFloor, setActiveFloor] = useState<Exclude<MallFloor, 'all'>>('Level 1');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const floorVenues = DIRECTORY_ITEMS.filter((item) => item.floor === activeFloor);
  const blueprint = LEVEL_BLUEPRINT[activeFloor];

  return (
    <>
      {/* Vibrant About City Center Doha Band */}
      <section
        id="about-us"
        className="relative overflow-hidden bg-gradient-to-br from-[#1A2B63] via-[#263A7C] to-[#14204A] dark:from-[#0E1733] dark:via-[#16244F] dark:to-[#0A1024] text-white border-b border-[#C9933B]/30"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -end-24 w-96 h-96 rounded-full bg-[#C9933B]/15 blur-3xl"
        />
        <div className="container-ccd py-14 lg:py-20 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E5B869] mb-3">
                {t.aboutBanner.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] rtl:leading-[1.3] font-semibold tracking-tight text-balance">
                {t.aboutBanner.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-200 max-w-2xl">
                {t.aboutBanner.body}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3.5 lg:justify-end">
              <a
                href="#mall-map"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#181C24] bg-[#DFB464] hover:bg-[#ECC880] rounded-md transition-colors duration-200 shadow-lg shadow-black/15 whitespace-nowrap"
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>{t.aboutBanner.ctaMap}</span>
              </a>

              <a
                href={OFFICIAL_URLS.directionsMetro}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-white border border-white/30 hover:border-[#DFB464] hover:bg-white/10 rounded-md transition-colors duration-200 whitespace-nowrap"
              >
                <span>{t.aboutBanner.ctaDirections}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Six Signature Mall Zones with Dedicated Photography & Zero-Jitter Hovers */}
      <section
        id="zones"
        className="py-16 lg:py-24 bg-[#F5F2EC]/70 dark:bg-[#0E1525] border-b border-stone-200/80 dark:border-slate-800/80"
      >
        <div className="container-ccd">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 lg:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#C9933B] dark:text-[#DFB464] mb-2">
                {t.zones.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl rtl:leading-[1.28] font-semibold text-[#181C24] dark:text-[#F4F3EF] tracking-tight text-balance">
                {t.zones.title}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-stone-600 dark:text-slate-300 max-w-md leading-relaxed">
              {t.zones.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MALL_ZONES.map((zone) => {
              const highlights = lang === 'ar' ? zone.highlightsAr : zone.highlightsEn;
              const isImgFailed = failedImages[`zone-${zone.id}`];

              return (
                <article
                  key={zone.id}
                  className="group relative flex flex-col justify-between rounded-xl overflow-hidden border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-[#121A2A] card-luxury hover:border-[#C9933B]/60 dark:hover:border-[#DFB464]/60"
                >
                  {/* Zone Architectural Photograph with Fixed Color Accent Hairline */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-stone-200 dark:bg-slate-900 shrink-0">
                    {!isImgFailed ? (
                      <img
                        src={zone.image}
                        alt={lang === 'ar' ? zone.nameAr : zone.nameEn}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [`zone-${zone.id}`]: true,
                          }))
                        }
                        className="w-full h-full object-cover card-media-img"
                      />
                    ) : (
                      <div
                        className="w-full h-full flex items-center justify-center text-white p-6"
                        style={{ backgroundColor: zone.accentHex }}
                      >
                        <span className="font-display text-xl">
                          {lang === 'ar' ? zone.nameAr : zone.nameEn}
                        </span>
                      </div>
                    )}
                    <div className="card-media-veil" aria-hidden="true" />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px]"
                      style={{ backgroundColor: zone.accentHex }}
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400 mb-2">
                        <span className="font-semibold" style={{ color: zone.accentHex }}>
                          {lang === 'ar' ? zone.subtitleAr : zone.subtitleEn}
                        </span>
                        <span className="font-medium shrink-0">
                          {formatFloorLabel(zone.floor, lang)}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-semibold text-[#181C24] dark:text-[#F4F3EF] group-hover:text-[#263A7C] dark:group-hover:text-[#DFB464] transition-colors duration-200">
                        {lang === 'ar' ? zone.nameAr : zone.nameEn}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                        {lang === 'ar' ? zone.descriptionAr : zone.descriptionEn}
                      </p>

                      {/* Unboxed inline highlights separated by middot */}
                      <p className="mt-4 text-xs text-stone-500 dark:text-slate-400">
                        {highlights.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-stone-100 dark:border-slate-800/80 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectZoneDirectory(zone.filterCategory)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#263A7C] dark:text-[#DFB464] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263A7C] rounded-sm py-1"
                      >
                        <span>{t.zones.filterZoneCta}</span>
                        <ArrowIcon
                          className="w-3.5 h-3.5 transform-gpu transition-transform duration-200 luxury-ease group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                          aria-hidden="true"
                        />
                      </button>

                      <a
                        href={zone.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 dark:text-slate-400 hover:text-[#263A7C] dark:hover:text-[#DFB464] transition-colors"
                      >
                        <span>{t.zones.officialSiteCta}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Level-by-Level Mall Floor Map & Wayfinding */}
      <section
        id="mall-map"
        className="py-16 lg:py-24 border-b border-stone-200/80 dark:border-slate-800/80"
      >
        <div className="container-ccd">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#C9933B] dark:text-[#DFB464] mb-2">
                {t.mallMap.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl rtl:leading-[1.28] font-semibold text-[#181C24] dark:text-[#F4F3EF] tracking-tight">
                {t.mallMap.title}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-stone-600 dark:text-slate-300 max-w-2xl">
                {t.mallMap.subtitle}
              </p>
            </div>

            <a
              href={OFFICIAL_URLS.directionsCar}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#263A7C] dark:text-[#DFB464] border border-[#263A7C]/30 dark:border-[#DFB464]/40 hover:bg-[#263A7C] hover:text-white dark:hover:bg-[#DFB464] dark:hover:text-[#0B101B] rounded-md transition-colors duration-200 self-start lg:self-auto"
            >
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.mallMap.officialSitumLink}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#121A2A] overflow-hidden shadow-sm">
            {/* Level Selector Tabs */}
            <div
              role="tablist"
              aria-label={t.mallMap.title}
              className="flex flex-wrap border-b border-stone-200 dark:border-slate-800 bg-[#F6F4EF] dark:bg-[#0D1422] p-2 gap-1.5"
            >
              {LEVELS.map((lvl) => {
                const isActive = activeFloor === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-testid={`map-floor-${lvl.replace(/\s+/g, '-').toLowerCase()}`}
                    onClick={() => setActiveFloor(lvl)}
                    className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#263A7C] text-white dark:bg-[#C9933B] dark:text-[#0B101B] shadow-sm'
                        : 'text-stone-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800'
                    }`}
                  >
                    {formatFloorLabel(lvl, lang)}
                  </button>
                );
              })}
            </div>

            {/* Interactive Floor Blueprint Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 items-start">
              <div className="lg:col-span-5 space-y-5">
                <div
                  className="p-5 rounded-lg text-white"
                  style={{
                    background: `linear-gradient(135deg, ${blueprint.accentColor} 0%, #151F42 100%)`,
                  }}
                >
                  <p className="text-xs uppercase tracking-wider text-amber-200 font-semibold">
                    {formatFloorLabel(activeFloor, lang)}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold">
                    {lang === 'ar' ? blueprint.gateAr : blueprint.gateEn}
                  </h3>
                  <div className="mt-4 pt-3 border-t border-white/20 flex items-center gap-4 text-xs text-slate-100">
                    <span className="inline-flex items-center gap-1.5">
                      <Car className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                      {blueprint.parking}
                    </span>
                    {activeFloor === 'Ground' && (
                      <span className="inline-flex items-center gap-1.5">
                        <Train className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                        DECC Metro
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-2.5">
                  {(lang === 'ar' ? blueprint.wingTagsAr : blueprint.wingTagsEn).map(
                    (wingLabel, idx) => (
                      <div
                        key={wingLabel}
                        className="flex items-center justify-between px-4 py-3 rounded-lg border border-stone-200 dark:border-slate-800 bg-[#FAF9F6] dark:bg-[#0B101B]"
                      >
                        <span className="text-sm font-medium text-[#181C24] dark:text-[#F4F3EF]">
                          0{idx + 1}. {wingLabel}
                        </span>
                        <span
                          className="w-2.5 h-2.5 rounded-sm shrink-0"
                          style={{ backgroundColor: blueprint.accentColor }}
                          aria-hidden="true"
                        />
                      </div>
                    )
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onExploreLevelDirectory(activeFloor)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#263A7C] hover:bg-[#1B2B61] dark:bg-[#C9933B] dark:text-[#0B101B] dark:hover:bg-[#DFB464] rounded-md transition-colors duration-200 cursor-pointer"
                >
                  <span>{t.mallMap.exploreLevelCta}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Venues on Selected Level with Thumbnail Imagery */}
              <div className="lg:col-span-7">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400 mb-4">
                  {t.mallMap.floorVenuesHeading} ({floorVenues.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {floorVenues.map((venue) => {
                    const thumbFailed = failedImages[`map-${venue.id}`];
                    return (
                      <div
                        key={venue.id}
                        className="flex items-center gap-3.5 p-3.5 rounded-lg border border-stone-200 dark:border-slate-800 bg-[#FAF9F6] dark:bg-[#0B101B] card-luxury hover:border-[#263A7C]/50 dark:hover:border-[#DFB464]/50"
                      >
                        <div className="w-16 h-16 rounded-md overflow-hidden shrink-0 bg-stone-200 dark:bg-slate-800">
                          {!thumbFailed ? (
                            <img
                              src={venue.image}
                              alt={lang === 'ar' ? venue.nameAr : venue.nameEn}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedImages((prev) => ({
                                  ...prev,
                                  [`map-${venue.id}`]: true,
                                }))
                              }
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-[#263A7C]" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[#C9933B] dark:text-[#DFB464] truncate">
                            {lang === 'ar' ? venue.categoryLabelAr : venue.categoryLabelEn}
                          </p>
                          <p className="mt-0.5 font-display text-lg font-semibold text-[#181C24] dark:text-[#F4F3EF] truncate">
                            {lang === 'ar' ? venue.nameAr : venue.nameEn}
                          </p>
                          <p className="mt-0.5 text-xs text-stone-500 dark:text-slate-400 truncate">
                            {lang === 'ar' ? venue.wingAr : venue.wingEn} · {venue.parkingZone}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
