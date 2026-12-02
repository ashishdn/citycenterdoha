import React, { useMemo, useState } from 'react';
import {
  Search,
  X,
  MapPin,
  Clock,
  Phone,
  Bookmark,
  Check,
  Car,
  ArrowUpRight,
} from 'lucide-react';
import {
  filterDirectory,
  formatFloorLabel,
  type DirectoryCategory,
  type DirectoryItem,
  type Language,
  type MallFloor,
} from '../utils/directory';
import { DIRECTORY_ITEMS } from '../data/mallData';
import { getTranslation } from '../data/translations';

interface DirectorySectionProps {
  lang: Language;
  activeCategory: DirectoryCategory;
  onCategoryChange: (cat: DirectoryCategory) => void;
  activeFloor: MallFloor;
  onFloorChange: (floor: MallFloor) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onClearSaved: () => void;
}

const FLOORS: MallFloor[] = ['all', 'Ground', 'Level 1', 'Level 2', 'Level 3', 'Level 4'];
const CATEGORIES: DirectoryCategory[] = [
  'all',
  'fashion',
  'beauty',
  'department',
  'dining',
  'entertainment',
];

const CATEGORY_ACCENT_COLOR: Record<DirectoryItem['category'], string> = {
  fashion: '#263A7C',
  beauty: '#C9933B',
  department: '#2D50A7',
  dining: '#B55E22',
  entertainment: '#0F766E',
};

export const DirectorySection: React.FC<DirectorySectionProps> = ({
  lang,
  activeCategory,
  onCategoryChange,
  activeFloor,
  onFloorChange,
  savedIds,
  onToggleSave,
  onClearSaved,
}) => {
  const [query, setQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<DirectoryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const t = getTranslation(lang);

  const filteredItems = useMemo(
    () =>
      filterDirectory(DIRECTORY_ITEMS, {
        query,
        category: activeCategory,
        floor: activeFloor,
      }),
    [query, activeCategory, activeFloor]
  );

  const resetFilters = () => {
    setQuery('');
    onCategoryChange('all');
    onFloorChange('all');
  };

  return (
    <section
      id="directory"
      className="py-16 lg:py-24 border-b border-stone-200/80 dark:border-slate-800/80"
    >
      <div className="container-ccd">
        {/* Header & Visit Plan Status */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl rtl:leading-[1.28] font-semibold text-[#181C24] dark:text-[#F4F3EF] tracking-tight">
              {t.directory.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-stone-600 dark:text-slate-300 max-w-2xl">
              {t.directory.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-stone-600 dark:text-slate-300">
            <span data-testid="directory-count" className="tabular-nums font-medium">
              {t.directory.resultsCount(filteredItems.length)}
            </span>
            {savedIds.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#263A7C] dark:text-[#DFB464]">
                  {t.visitPlan.savedBanner(savedIds.length)}
                </span>
                <button
                  type="button"
                  onClick={onClearSaved}
                  className="underline underline-offset-4 hover:text-[#181C24] dark:hover:text-white cursor-pointer"
                >
                  {t.visitPlan.clear}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="p-4 sm:p-5 rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#121A2A] mb-8 space-y-4 shadow-xs">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <label htmlFor="directory-search" className="sr-only">
                {t.directory.searchLabel}
              </label>
              <Search
                className="w-4 h-4 text-stone-400 dark:text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="directory-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.directory.searchPlaceholder}
                className="w-full ps-10 pe-10 py-2.5 text-sm rounded-md border border-stone-200 dark:border-slate-700 bg-[#FAF9F6] dark:bg-[#0B101B] text-[#181C24] dark:text-[#F4F3EF] placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#263A7C] dark:focus:border-[#DFB464] transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={t.directory.clearFilters}
                  className="absolute top-1/2 -translate-y-1/2 end-3 p-1 text-stone-400 hover:text-stone-700 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Floor Select */}
            <div className="sm:w-52">
              <label htmlFor="directory-floor" className="sr-only">
                {t.directory.floorLabel}
              </label>
              <select
                id="directory-floor"
                value={activeFloor}
                onChange={(e) => onFloorChange(e.target.value as MallFloor)}
                className="w-full px-3.5 py-2.5 text-sm rounded-md border border-stone-200 dark:border-slate-700 bg-[#FAF9F6] dark:bg-[#0B101B] text-[#181C24] dark:text-[#F4F3EF] focus:outline-none focus:border-[#263A7C] dark:focus:border-[#DFB464] transition-colors cursor-pointer"
              >
                {FLOORS.map((f) => (
                  <option key={f} value={f}>
                    {f === 'all' ? t.directory.allFloors : formatFloorLabel(f, lang)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Interactive Category Filter Segmented Bar */}
          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'تصفية حسب الفئة' : 'Filter venues by category'}
            className="flex flex-wrap items-center gap-1.5 pt-1"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onCategoryChange(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263A7C] dark:focus-visible:ring-[#DFB464] ${
                    isActive
                      ? 'bg-[#263A7C] text-white dark:bg-[#C9933B] dark:text-[#0B101B] shadow-xs'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200/80 dark:bg-[#0B101B] dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {t.directory.categories[cat]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Directory Cards Grid with Curated Photography or Empty State */}
        {filteredItems.length === 0 ? (
          <div className="py-16 px-6 text-center rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#121A2A]">
            <h3 className="font-display text-2xl font-semibold text-[#181C24] dark:text-[#F4F3EF]">
              {t.directory.emptyTitle}
            </h3>
            <p className="mt-2 text-sm text-stone-600 dark:text-slate-300 max-w-md mx-auto">
              {t.directory.emptyBody}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 px-5 py-2.5 text-xs font-semibold text-white bg-[#263A7C] dark:bg-[#C9933B] dark:text-[#0B101B] rounded-md hover:opacity-95 transition-opacity cursor-pointer"
            >
              {t.directory.clearFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const name = lang === 'ar' ? item.nameAr : item.nameEn;
              const categoryLabel =
                lang === 'ar' ? item.categoryLabelAr : item.categoryLabelEn;
              const floorLabel = formatFloorLabel(item.floor, lang);
              const wing = lang === 'ar' ? item.wingAr : item.wingEn;
              const description = lang === 'ar' ? item.descriptionAr : item.descriptionEn;
              const isSaved = savedIds.includes(item.id);
              const accentHex = CATEGORY_ACCENT_COLOR[item.category];
              const isImgFailed = failedImages[item.id];

              return (
                <article
                  key={item.id}
                  data-testid="directory-card"
                  className="group flex flex-col justify-between rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#121A2A] card-luxury hover:border-[#C9933B]/60 dark:hover:border-[#DFB464]/55 overflow-hidden"
                >
                  {/* Card Media Preview */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-stone-200 dark:bg-slate-900 shrink-0">
                    {!isImgFailed ? (
                      <img
                        src={item.image}
                        alt={name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover card-media-img"
                      />
                    ) : (
                      <div
                        className="w-full h-full flex items-center justify-center p-6 text-white"
                        style={{ backgroundColor: accentHex }}
                      >
                        <span className="font-display text-2xl">{name}</span>
                      </div>
                    )}
                    <div className="card-media-veil" aria-hidden="true" />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/30 via-transparent to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px]"
                      style={{ backgroundColor: accentHex }}
                    />
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                          <span className="font-semibold" style={{ color: accentHex }}>
                            {categoryLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{floorLabel}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onToggleSave(item.id)}
                          aria-label={
                            isSaved
                              ? `${t.directory.modal.savedPlan}: ${name}`
                              : `${t.directory.modal.savePlan}: ${name}`
                          }
                          className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                            isSaved
                              ? 'text-[#263A7C] dark:text-[#DFB464]'
                              : 'text-stone-400 hover:text-[#263A7C] dark:hover:text-[#DFB464]'
                          }`}
                        >
                          {isSaved ? (
                            <Check className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Bookmark className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      <h3 className="font-display text-2xl font-semibold text-[#181C24] dark:text-[#F4F3EF] group-hover:text-[#263A7C] dark:group-hover:text-[#DFB464] transition-colors duration-200">
                        {name}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-slate-300 line-clamp-2">
                        {description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-stone-100 dark:border-slate-800/80 flex items-center justify-between gap-3">
                      <span className="text-xs text-stone-500 dark:text-slate-400 truncate">
                        {wing}
                      </span>

                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#263A7C] dark:text-[#DFB464] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263A7C] rounded-sm"
                      >
                        <span>{t.directory.viewDetails}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Accessible Venue Detail Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="venue-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-stone-200 dark:border-slate-700 bg-[#FAF9F6] dark:bg-[#121A2A] overflow-hidden shadow-2xl animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Preview Banner */}
            <div className="relative aspect-[16/8] bg-stone-200 dark:bg-slate-900">
              <img
                src={selectedItem.image}
                alt={lang === 'ar' ? selectedItem.nameAr : selectedItem.nameEn}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label={t.directory.modal.close}
                className="absolute top-3 end-3 p-2 rounded-md bg-black/55 text-white hover:bg-black/75 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-xs font-semibold text-[#C9933B] dark:text-[#DFB464]">
                {lang === 'ar'
                  ? selectedItem.categoryLabelAr
                  : selectedItem.categoryLabelEn}
              </p>
              <h3
                id="venue-modal-title"
                className="mt-1 font-display text-3xl font-semibold text-[#181C24] dark:text-[#F4F3EF]"
              >
                {lang === 'ar' ? selectedItem.nameAr : selectedItem.nameEn}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                {lang === 'ar' ? selectedItem.descriptionAr : selectedItem.descriptionEn}
              </p>

              <dl className="mt-5 space-y-3 border-t border-b border-stone-200 dark:border-slate-800 py-4 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2 text-stone-500 dark:text-slate-400">
                    <MapPin className="w-4 h-4 text-[#263A7C] dark:text-[#DFB464]" aria-hidden="true" />
                    <span>{t.directory.modal.level}</span>
                  </dt>
                  <dd className="font-medium text-[#181C24] dark:text-[#F4F3EF]">
                    {formatFloorLabel(selectedItem.floor, lang)} ·{' '}
                    {lang === 'ar' ? selectedItem.wingAr : selectedItem.wingEn}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2 text-stone-500 dark:text-slate-400">
                    <Car className="w-4 h-4 text-[#263A7C] dark:text-[#DFB464]" aria-hidden="true" />
                    <span>{t.directory.modal.parking}</span>
                  </dt>
                  <dd className="font-medium text-[#181C24] dark:text-[#F4F3EF]">
                    {selectedItem.parkingZone}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2 text-stone-500 dark:text-slate-400">
                    <Clock className="w-4 h-4 text-[#263A7C] dark:text-[#DFB464]" aria-hidden="true" />
                    <span>{t.directory.modal.hours}</span>
                  </dt>
                  <dd className="font-medium tabular-nums text-[#181C24] dark:text-[#F4F3EF]">
                    {selectedItem.hours}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2 text-stone-500 dark:text-slate-400">
                    <Phone className="w-4 h-4 text-[#263A7C] dark:text-[#DFB464]" aria-hidden="true" />
                    <span>{t.directory.modal.telephone}</span>
                  </dt>
                  <dd dir="ltr" className="font-medium tabular-nums text-[#181C24] dark:text-[#F4F3EF]">
                    {selectedItem.phone}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => onToggleSave(selectedItem.id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#263A7C] hover:bg-[#1B2B61] dark:bg-[#C9933B] dark:text-[#0B101B] dark:hover:bg-[#DFB464] rounded-md transition-colors cursor-pointer"
                >
                  {savedIds.includes(selectedItem.id) ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>{t.directory.modal.savedPlan}</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-4 h-4" aria-hidden="true" />
                      <span>{t.directory.modal.savePlan}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
