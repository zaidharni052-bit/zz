import { Eye, Plus, Search, X } from 'lucide-react';
import type { FilterCategory, Product, SortOption } from '../types';
import { formatCurrency } from '../utils/cart';
import { SmartImage } from './SmartImage';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface CollectionSectionProps {
  products: Product[];
  activeFilter: FilterCategory;
  sortBy: SortOption;
  searchQuery: string;
  onFilterChange: (filter: FilterCategory) => void;
  onSortChange: (sort: SortOption) => void;
  onSearchChange: (value: string) => void;
  onQuickView: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'new-arrivals', label: 'New Arrivals' },
  { id: 'apparel', label: 'Apparel' },
  { id: 'pants', label: 'Pants' },
  { id: 'footwear', label: 'Footwear' },
  { id: 'accessories', label: 'Accessories' },
];

export function CollectionSection({
  products,
  activeFilter,
  sortBy,
  searchQuery,
  onFilterChange,
  onSortChange,
  onSearchChange,
  onQuickView,
  onQuickAdd,
}: CollectionSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.08);

  return (
    <section
      id="collection"
      aria-label="Shop the collection"
      className="relative bg-[#0B0B0E] border-t border-white/8"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24 scroll-reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Header & Controls */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.14em] text-[#C9A45C]">
              Autumn / Winter Release
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-semibold tracking-[-0.02em] text-[#F5F5F3]">
              The Complete Collection
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8C96]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search coats, wool, boots..."
                aria-label="Search collection"
                className="h-10 w-full rounded-full border border-white/12 bg-[#141418] pl-10 pr-9 text-sm text-[#F5F5F3] placeholder:text-[#7E7E88] transition-colors focus:border-[#C9A45C] focus:outline-none sm:w-64"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9A9AA4] hover:text-[#F5F5F3] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <label className="sr-only" htmlFor="collection-sort">
              Sort collection
            </label>
            <select
              id="collection-sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="h-10 rounded-full border border-white/12 bg-[#141418] px-4 text-sm text-[#F5F5F3] cursor-pointer transition-colors focus:border-[#C9A45C] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mb-10 flex items-center gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Filter collection by category"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(tab.id)}
                className={`min-h-[40px] rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#C9A45C] text-[#08080A]'
                    : 'border border-white/10 bg-[#121216] text-[#B8B8C0] hover:border-white/25 hover:text-[#F5F5F3]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
          <span className="ml-auto hidden text-xs text-[#8E8E98] tabular-nums sm:inline whitespace-nowrap">
            {products.length} {products.length === 1 ? 'piece' : 'pieces'}
          </span>
        </div>

        {/* Uniform 3-Column Luxury Product Grid */}
        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-white/8 bg-[#121215] px-6 py-20 text-center">
            <p className="font-display text-xl font-medium text-[#F5F5F3]">
              No matching garments found
            </p>
            <p className="mt-2 max-w-md text-sm text-[#A1A1A6]">
              Try adjusting your search phrase or selecting another category from the archive.
            </p>
            <button
              type="button"
              onClick={() => {
                onFilterChange('all');
                onSearchChange('');
              }}
              className="mt-6 rounded-full bg-[#F5F5F3] px-5 py-2.5 text-xs font-semibold text-[#08080A] cursor-pointer hover:bg-[#C9A45C] transition-colors"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
            {products.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col"
              >
                {/* Media Frame */}
                <div className={`relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-white/8 ${product.backdropClass} transition-colors duration-300 group-hover:border-[#C9A45C]/40`}>
                  <button
                    type="button"
                    onClick={() => onQuickView(product)}
                    aria-label={`Inspect ${product.name}`}
                    className="block h-full w-full cursor-pointer text-left"
                  >
                    <SmartImage
                      src={product.image}
                      alt={product.name}
                      objectPosition={product.imagePosition}
                      scale={product.imageScale}
                      filter={product.imageFilter}
                      className="h-full w-full"
                      imgClassName="group-hover:scale-[1.04]"
                    />
                  </button>

                  {/* Single restrained top-left editorial label (zero pill spam) */}
                  {(product.isNewArrival || product.isLimited) && (
                    <span
                      className={`pointer-events-none absolute left-4 top-4 text-[11px] font-medium tracking-[0.12em] ${
                        product.id === 'puffer-ivory' ? 'text-[#18181B]' : 'text-[#DFBE7B]'
                      }`}
                    >
                      {product.isLimited ? 'Limited Run' : 'New Arrival'}
                    </span>
                  )}

                  {/* Quick hover actions */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-100 transition-all duration-200 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100">
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      className="flex flex-1 min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#F5F5F3] px-4 py-2 text-xs font-semibold text-[#08080A] cursor-pointer transition-colors hover:bg-[#C9A45C]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Quick Add</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      aria-label={`Quick view ${product.name}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0A0A0D]/85 text-[#F5F5F3] backdrop-blur-sm cursor-pointer transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C]"
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Clean unboxed metadata below image */}
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs text-[#9A9AA4]">
                      {product.categoryLabel}
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{product.origin}</span>
                    </p>
                    <h3 className="mt-1 font-display text-base font-semibold text-[#F5F5F3] truncate">
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="cursor-pointer transition-colors hover:text-[#C9A45C] text-left"
                      >
                        {product.name}
                      </button>
                    </h3>
                    <p className="mt-0.5 text-sm text-[#A1A1A6] truncate">
                      {product.tagline}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-[15px] font-semibold text-[#F5F5F3] tabular-nums">
                      {formatCurrency(product.price)}
                    </p>
                    {product.compareAtPrice && (
                      <p className="text-xs text-[#7E7E88] line-through tabular-nums">
                        {formatCurrency(product.compareAtPrice)}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
