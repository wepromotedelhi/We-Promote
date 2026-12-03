import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { UI_COPY } from '../data/agencyData';
import { formatINR, PACKAGE_CATEGORIES, SERVICE_PACKAGES } from '../data/packages';
import { LanguageCode, PackageCategory, ServicePackage } from '../types/store';
import { PackageCardVisual } from './PackageCardVisual';

interface PackageCatalogProps {
  language: LanguageCode;
  onSelectPackage: (pkg: ServicePackage) => void;
}

type SortOption = 'featured' | 'popular' | 'price-asc' | 'price-desc';

export const PackageCatalog: React.FC<PackageCatalogProps> = ({
  language,
  onSelectPackage,
}) => {
  const [activeCategory, setActiveCategory] = useState<PackageCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showAllExtended, setShowAllExtended] = useState(false);

  const copy = UI_COPY[language];

  const filteredPackages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = SERVICE_PACKAGES.filter((pkg) => {
      const matchesCategory =
        activeCategory === 'All' ||
        pkg.category === activeCategory ||
        pkg.secondaryCategories?.includes(activeCategory);

      if (!matchesCategory) {
        return false;
      }

      if (pkg.isExtendedCatalog && !showAllExtended && activeCategory === 'All' && !query) {
        return false;
      }

      if (!query) {
        return true;
      }

      return (
        pkg.title.toLowerCase().includes(query) ||
        pkg.category.toLowerCase().includes(query) ||
        pkg.shortDescription.toLowerCase().includes(query) ||
        pkg.deliverables.some((d) => d.toLowerCase().includes(query))
      );
    });

    if (sortBy === 'popular') {
      return [...list].sort((a, b) => b.boughtCountNumeric - a.boughtCountNumeric);
    }
    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.minPrice - b.minPrice);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.minPrice - a.minPrice);
    }
    return list;
  }, [activeCategory, searchQuery, sortBy, showAllExtended]);

  const hiddenExtendedCount = useMemo(() => {
    if (showAllExtended || activeCategory !== 'All' || searchQuery.trim() !== '') {
      return 0;
    }
    return SERVICE_PACKAGES.filter((p) => p.isExtendedCatalog).length;
  }, [showAllExtended, activeCategory, searchQuery]);

  const formatPriceRange = (pkg: ServicePackage) => {
    if (pkg.maxPrice && pkg.maxPrice > pkg.minPrice) {
      return `${formatINR(pkg.minPrice)} – ${formatINR(pkg.maxPrice)}`;
    }
    return formatINR(pkg.minPrice);
  };

  return (
    <section id="shop" className="border-b border-zinc-200 bg-[#FAFAFA] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-500">
              {copy.catalogKicker}
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              {copy.catalogTitle}
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-72">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search packages (Reels, Google, SEO)..."
                aria-label="Search digital marketing packages"
                className="h-10 w-full rounded-lg border border-zinc-300 bg-white pr-9 pl-10 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-blue-700 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-zinc-400 hover:text-zinc-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="catalog-sort" className="text-xs font-medium text-zinc-500">
                Sort
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 rounded-lg border border-zinc-300 bg-white px-3 text-xs font-semibold text-zinc-800 focus:border-blue-700 focus:outline-none"
              >
                <option value="featured">Featured Order</option>
                <option value="popular">Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Package categories"
          className="mt-7 flex items-center gap-1.5 overflow-x-auto pb-2"
        >
          {PACKAGE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`h-10 rounded-lg px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                  isActive
                    ? 'bg-zinc-950 text-white'
                    : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredPackages.length === 0 ? (
          <div className="mt-10 rounded-xl border border-zinc-200 bg-white px-6 py-14 text-center">
            <p className="font-display text-lg font-semibold text-zinc-900">
              No packages matched "{searchQuery}"
            </p>
            <p className="mt-1 text-sm text-zinc-600">
              Try clearing your filter or search for Instagram, WhatsApp, Google, or Website Design.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="mt-5 inline-flex h-10 items-center rounded-lg bg-zinc-950 px-5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPackages.map((pkg) => (
              <article
                key={pkg.id}
                onClick={() => onSelectPackage(pkg)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md"
              >
                <PackageCardVisual pkg={pkg} />

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span className="font-medium text-zinc-700">{pkg.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{pkg.boughtPastMonth}</span>
                  </div>

                  <h3 className="mt-2 font-display text-base font-semibold leading-snug text-zinc-950 transition-colors group-hover:text-blue-700">
                    {pkg.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600">
                    {pkg.shortDescription}
                  </p>

                  <div className="mt-auto mt-5 flex items-center justify-between gap-3 border-t border-zinc-100 pt-4">
                    <div className="min-w-0">
                      <span className="block text-[11px] font-medium text-zinc-400">
                        {pkg.maxPrice ? 'Price range' : 'Package price'}
                      </span>
                      <span className="font-mono text-sm font-semibold text-zinc-950 tabular-nums">
                        {formatPriceRange(pkg)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPackage(pkg);
                      }}
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-zinc-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
                    >
                      <span>{pkg.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {hiddenExtendedCount > 0 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllExtended(true)}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-7 text-sm font-semibold text-zinc-900 transition-colors hover:border-zinc-950 hover:bg-zinc-50 whitespace-nowrap shrink-0"
            >
              Load More ({hiddenExtendedCount} SEO, Ads &amp; Website Packages)
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
