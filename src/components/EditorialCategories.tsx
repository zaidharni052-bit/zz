import { ArrowUpRight } from 'lucide-react';
import { PILLAR_CATEGORIES } from '../data/catalog';
import type { ProductCategory } from '../types';
import { SmartImage } from './SmartImage';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface EditorialCategoriesProps {
  onSelectCategory: (category: ProductCategory) => void;
}

const MARQUEE_ITEMS = [
  'Architectural Outerwear',
  'Italian Virgin Wool',
  'Goodyear-Welted Calfskin',
  'Brushed Champagne Gold',
  'Autumn / Winter Capsule',
  'Complimentary Express Delivery Over $250',
];

export function EditorialCategories({ onSelectCategory }: EditorialCategoriesProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.12);

  return (
    <section
      id="categories"
      aria-label="Wardrobe pillars"
      className="relative bg-[#08080A] border-t border-white/8"
    >
      {/* Subtle quiet editorial marquee ticker */}
      <div className="overflow-hidden border-b border-white/8 py-4" aria-hidden="true">
        <div className="flex w-max items-center gap-12 animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-12">
              <span className="font-display text-xs font-medium tracking-[0.2em] text-[#9A9AA4] whitespace-nowrap">
                {item}
              </span>
              <span className="text-[#C9A45C] text-xs">✦</span>
            </div>
          ))}
        </div>
      </div>

      <div
        ref={ref}
        className={`mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24 scroll-reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/8 pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.14em] text-[#C9A45C]">
              Wardrobe Architecture
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-semibold tracking-[-0.02em] text-[#F5F5F3]">
              Four pillars of modern dressing
            </h2>
          </div>
          <p className="max-w-[44ch] text-[15px] leading-[1.6] text-[#A1A1A6]">
            Every silhouette is designed to layer seamlessly from tailored cashmere coats to virgin wool trousers, calfskin boots, and brushed gold accents.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLAR_CATEGORIES.map((pillar, index) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => onSelectCategory(pillar.id)}
              style={{ transitionDelay: `${index * 60}ms` }}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-white/8 bg-[#101013] text-left cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A45C]/45"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#141418]">
                <SmartImage
                  src={pillar.image}
                  alt={pillar.title}
                  objectPosition={pillar.imagePosition}
                  scale={pillar.imageScale}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="mb-1 text-xs font-medium text-[#C9A45C] tabular-nums">
                    {pillar.number} · {pillar.countLabel}
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-[#F5F5F3]">
                      {pillar.title}
                    </h3>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-[#F5F5F3] transition-colors duration-200 group-hover:border-[#C9A45C] group-hover:bg-[#C9A45C] group-hover:text-[#08080A]">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#C2C2C9]">
                    {pillar.subtitle}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
