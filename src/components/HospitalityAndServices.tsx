import React, { useState } from 'react';
import { Clock, Train, Car, Bus, ArrowUpRight, Compass } from 'lucide-react';
import { getMallOpenStatus, type Language } from '../utils/directory';
import { CONNECTED_HOTELS, MALL_IMAGES, OFFICIAL_URLS } from '../data/mallData';
import { getTranslation } from '../data/translations';

interface HospitalityAndServicesProps {
  lang: Language;
  onNavigateContact: () => void;
}

export const HospitalityAndServices: React.FC<HospitalityAndServicesProps> = ({
  lang,
  onNavigateContact,
}) => {
  const t = getTranslation(lang);
  const [skylineFailed, setSkylineFailed] = useState(false);
  const [conciergeFailed, setConciergeFailed] = useState(false);
  const [hotelImgFailed, setHotelImgFailed] = useState<Record<string, boolean>>({});

  // Compute Doha local status (UTC+3)
  const now = new Date();
  const dohaHour = (now.getUTCHours() + 3) % 24;
  const dohaDay = now.getUTCDay();
  const status = getMallOpenStatus(dohaHour, dohaDay);

  const transitMeta = [
    {
      Icon: Train,
      href: OFFICIAL_URLS.directionsMetro,
      iconClass:
        'bg-[#263A7C]/10 text-[#263A7C] dark:bg-[#7FA4F5]/15 dark:text-[#7FA4F5]',
      accentBorder: 'hover:border-[#263A7C]/50 dark:hover:border-[#7FA4F5]/50',
    },
    {
      Icon: Car,
      href: OFFICIAL_URLS.directionsCar,
      iconClass:
        'bg-[#C9933B]/14 text-[#B55E22] dark:bg-[#DFB464]/15 dark:text-[#DFB464]',
      accentBorder: 'hover:border-[#C9933B]/60 dark:hover:border-[#DFB464]/60',
    },
    {
      Icon: Bus,
      href: OFFICIAL_URLS.directionsMetro,
      iconClass:
        'bg-[#0F766E]/12 text-[#0F766E] dark:bg-[#4AD1C4]/15 dark:text-[#4AD1C4]',
      accentBorder: 'hover:border-[#0F766E]/55 dark:hover:border-[#4AD1C4]/55',
    },
  ];

  return (
    <>
      {/* Hospitality, Hours & West Bay Transit */}
      <section
        id="hospitality"
        className="py-16 lg:py-24 border-b border-stone-200/80 dark:border-slate-800/80"
      >
        <div className="container-ccd">
          {/* Top Split: West Bay Skyline + 4 Connected Five-Star Hotels */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Image Column */}
            <div className="lg:col-span-6">
              <div className="group relative h-full min-h-[300px] lg:min-h-[540px] rounded-xl overflow-hidden border border-stone-200 dark:border-slate-800 bg-stone-200 dark:bg-slate-900 shadow-md shadow-[#263A7C]/10 dark:shadow-black/30">
                {!skylineFailed ? (
                  <img
                    src={MALL_IMAGES.westBaySkyline}
                    alt={
                      lang === 'ar'
                        ? 'أبراج الخليج الغربي وممشى الوصول المسائي في سيتي سنتر الدوحة'
                        : 'West Bay Doha skyline and illuminated valet promenade at dusk'
                    }
                    referrerPolicy="no-referrer"
                    onError={() => setSkylineFailed(true)}
                    className="w-full h-full object-cover card-media-img"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#263A7C] to-[#0B101B] p-8 flex items-end">
                    <span className="font-display text-2xl text-white">West Bay, Doha</span>
                  </div>
                )}
                <div className="card-media-veil" aria-hidden="true" />
              </div>
            </div>

            {/* Right Connected Hotels */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#C9933B] dark:text-[#DFB464] mb-3">
                  {t.hospitality.eyebrow}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl rtl:leading-[1.28] font-semibold text-[#181C24] dark:text-[#F4F3EF] tracking-tight text-balance">
                  {t.hospitality.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-stone-600 dark:text-slate-300 leading-relaxed">
                  {t.hospitality.subtitle}
                </p>

                {/* 4 Connected Five-Star Hotels with Zero-Jitter Card Hover */}
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {CONNECTED_HOTELS.map((hotel) => {
                    const isFailed = hotelImgFailed[hotel.id];
                    return (
                      <article
                        key={hotel.id}
                        className="group rounded-xl overflow-hidden border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#121A2A] card-luxury hover:border-[#C9933B]/60 dark:hover:border-[#DFB464]/60 flex flex-col justify-between"
                      >
                        <div className="relative aspect-[16/9] overflow-hidden bg-stone-200 dark:bg-slate-900 shrink-0">
                          {!isFailed ? (
                            <img
                              src={hotel.image}
                              alt={lang === 'ar' ? hotel.nameAr : hotel.nameEn}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setHotelImgFailed((prev) => ({
                                  ...prev,
                                  [hotel.id]: true,
                                }))
                              }
                              className="w-full h-full object-cover card-media-img"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[#263A7C] to-[#14204A]" />
                          )}
                          <div className="card-media-veil" aria-hidden="true" />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#263A7C] via-[#C9933B] to-[#DFB464]"
                          />
                        </div>

                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <p className="text-xs font-semibold text-[#C9933B] dark:text-[#DFB464]">
                              {lang === 'ar' ? hotel.accessAr : hotel.accessEn}
                            </p>
                            <h3 className="mt-1 text-base font-semibold text-[#181C24] dark:text-[#F4F3EF] group-hover:text-[#263A7C] dark:group-hover:text-[#DFB464] transition-colors">
                              {lang === 'ar' ? hotel.nameAr : hotel.nameEn}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-slate-300">
                              {lang === 'ar' ? hotel.descriptionAr : hotel.descriptionEn}
                            </p>
                          </div>

                          <a
                            href={OFFICIAL_URLS.stayWithUs}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#263A7C] dark:text-[#DFB464] hover:underline underline-offset-4 self-start"
                          >
                            <span>{t.hospitality.viewHotelInfoCta}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Upgraded Full-Width Executive Opening Hours & Getting Here Suite */}
          <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Opening Hours Card */}
            <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#121A2A] card-luxury hover:border-[#263A7C]/45 dark:hover:border-[#DFB464]/50 flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="h-[3px] w-full bg-gradient-to-r from-[#263A7C] via-[#2D50A7] to-[#C9933B]"
              />
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-stone-100 dark:border-slate-800">
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-lg bg-[#263A7C]/10 dark:bg-[#DFB464]/12 text-[#263A7C] dark:text-[#DFB464] flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C9933B] dark:text-[#DFB464]">
                          {lang === 'ar' ? 'توقيت الدوحة (UTC+3)' : 'Doha Schedule (UTC+3)'}
                        </p>
                        <h3 className="font-display text-2xl font-semibold text-[#181C24] dark:text-[#F4F3EF]">
                          {t.hospitality.scheduleTitle}
                        </h3>
                      </div>
                    </div>

                    <span className="text-xs font-semibold text-[#0F766E] dark:text-emerald-400 whitespace-nowrap shrink-0">
                      {status.isOpen ? t.statusBar.nowOpen : t.statusBar.closedNow}
                    </span>
                  </div>

                  <dl className="mt-2 divide-y divide-stone-100 dark:divide-slate-800/90">
                    {t.hospitality.hoursRows.map((row) => (
                      <div
                        key={row.days}
                        className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4"
                      >
                        <dt className="text-sm font-semibold text-[#181C24] dark:text-slate-100">
                          {row.days}
                        </dt>
                        <dd className="text-sm font-medium tabular-nums text-stone-600 dark:text-slate-300 sm:text-end">
                          {row.time}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <p className="mt-4 pt-4 border-t border-stone-100 dark:border-slate-800 text-xs text-stone-500 dark:text-slate-400">
                  {lang === 'ar'
                    ? 'تستمر صالات السينما والمطاعم المختارة حتى ١:٠٠ صباحاً في عطلة نهاية الأسبوع.'
                    : 'Cinema auditoriums & signature dining terraces remain open until 1:00 AM on weekends.'}
                </p>
              </div>
            </div>

            {/* Getting Here Interactive Transit Card */}
            <div className="lg:col-span-7 relative rounded-xl overflow-hidden border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#121A2A] card-luxury hover:border-[#C9933B]/55 dark:hover:border-[#DFB464]/55 flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="h-[3px] w-full bg-gradient-to-r from-[#C9933B] via-[#DFB464] to-[#0F766E]"
              />
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-stone-100 dark:border-slate-800">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-[#C9933B]/14 dark:bg-[#DFB464]/12 text-[#B55E22] dark:text-[#DFB464] flex items-center justify-center shrink-0">
                      <Compass className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C9933B] dark:text-[#DFB464]">
                        {lang === 'ar' ? 'الخليج الغربي · مركز المعارض' : 'West Bay · DECC District'}
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-[#181C24] dark:text-[#F4F3EF]">
                        {t.hospitality.transitTitle}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3">
                  {t.hospitality.transitItems.map((item, idx) => {
                    const meta = transitMeta[idx % transitMeta.length];
                    const Icon = meta.Icon;

                    return (
                      <a
                        key={item.mode}
                        href={meta.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group/transit flex items-center justify-between gap-4 p-4 rounded-lg border border-stone-200/85 dark:border-slate-800 bg-[#FAF9F6] dark:bg-[#0B101B] hover:bg-white dark:hover:bg-[#141D32] transition-[border-color,background-color,box-shadow] duration-300 ${meta.accentBorder}`}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${meta.iconClass}`}
                          >
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#181C24] dark:text-[#F4F3EF] group-hover/transit:text-[#263A7C] dark:group-hover/transit:text-[#DFB464] transition-colors">
                              {item.mode}
                            </p>
                            <p className="text-xs sm:text-[13px] text-stone-600 dark:text-slate-300 mt-0.5 truncate sm:whitespace-normal">
                              {item.detail}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#263A7C] dark:text-[#DFB464] whitespace-nowrap shrink-0">
                          <span className="hidden sm:inline">
                            {lang === 'ar' ? 'المسار' : 'Directions'}
                          </span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guest Services & VIP Concierge */}
      <section
        id="services"
        className="py-16 lg:py-24 bg-[#F5F2EC]/60 dark:bg-[#0E1525] border-b border-stone-200/80 dark:border-slate-800/80"
      >
        <div className="container-ccd">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#C9933B] dark:text-[#DFB464] mb-3">
                {t.servicesSection.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl rtl:leading-[1.28] font-semibold text-[#181C24] dark:text-[#F4F3EF] tracking-tight text-balance">
                {t.servicesSection.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-stone-600 dark:text-slate-300 leading-relaxed max-w-xl">
                {t.servicesSection.subtitle}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {t.servicesSection.list.map((service, index) => (
                  <div
                    key={service.title}
                    className="pt-4 border-t border-stone-300/80 dark:border-slate-700"
                  >
                    <p className="text-xs font-semibold text-[#C9933B] dark:text-[#DFB464] tabular-nums mb-1.5">
                      0{index + 1}.
                    </p>
                    <h3 className="text-base font-semibold text-[#181C24] dark:text-[#F4F3EF]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                      {service.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#263A7C] to-[#2D50A7] hover:from-[#1B2B61] hover:to-[#263A7C] dark:from-[#C9933B] dark:to-[#DFB464] dark:text-[#0B101B] rounded-md transition-colors duration-200 cursor-pointer"
                >
                  <span>{t.servicesSection.conciergeCta}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="group relative h-full min-h-[280px] lg:min-h-[440px] rounded-xl overflow-hidden border border-stone-200 dark:border-slate-800 bg-stone-200 dark:bg-slate-900 shadow-md shadow-[#263A7C]/10 dark:shadow-black/30">
                {!conciergeFailed ? (
                  <img
                    src={MALL_IMAGES.conciergeLounge}
                    alt={
                      lang === 'ar'
                        ? 'ردهة الكونسيرج وخدمات الضيوف في سيتي سنتر الدوحة'
                        : 'Travertine stone VIP concierge desk inside City Center Doha'
                    }
                    referrerPolicy="no-referrer"
                    onError={() => setConciergeFailed(true)}
                    className="w-full h-full object-cover card-media-img"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#263A7C]/90 to-[#121A2A] p-8 flex items-end">
                    <span className="font-display text-2xl text-white">
                      {t.servicesSection.title}
                    </span>
                  </div>
                )}
                <div className="card-media-veil" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
