import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Instagram, Mail, Phone } from 'lucide-react';
import type { HeroEdition } from '../types';
import { formatCurrency } from '../utils/cart';

interface HeroShowcaseProps {
  editions: HeroEdition[];
  activeIndex: number;
  selectedSize: string;
  onSelectIndex: (index: number) => void;
  onSelectSize: (size: string) => void;
  onAddEditionToBag: (edition: HeroEdition, size: string) => void;
  onExploreCollection: () => void;
  onNavigateContact: () => void;
}

export function HeroShowcase({
  editions,
  activeIndex,
  selectedSize,
  onSelectIndex,
  onSelectSize,
  onAddEditionToBag,
  onExploreCollection,
  onNavigateContact,
}: HeroShowcaseProps) {
  const [scrollOffset, setScrollOffset] = useState(0);
  const active = editions[activeIndex];
  const nextIndex = (activeIndex + 1) % editions.length;
  const nextEdition = editions[nextIndex];
  const isLight = active.themeMode === 'light';

  useEffect(() => {
    const handleScroll = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const y = Math.min(window.scrollY, 700);
      setScrollOffset(y);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Ensure valid keyboard switching inside hero section
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowRight') {
      onSelectIndex((activeIndex + 1) % editions.length);
    } else if (event.key === 'ArrowLeft') {
      onSelectIndex((activeIndex - 1 + editions.length) % editions.length);
    }
  };

  return (
    <section
      id="hero"
      aria-label="Featured outerwear showcase"
      onKeyDown={handleKeyDown}
      style={{
        backgroundColor: active.canvasBg,
        color: active.primaryText,
      }}
      className="relative min-h-[100svh] w-full overflow-hidden pt-16 transition-colors duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
    >
      {/* Animated studio radial spotlight matching active colorway */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ background: active.radialGlow }}
      />

      {/* Subtle architectural floor shadow horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 transition-colors duration-700"
        style={{
          background: isLight
            ? 'linear-gradient(to top, rgba(190,190,186,0.5), transparent)'
            : 'linear-gradient(to top, rgba(8,8,10,0.92), transparent)',
        }}
      />

      {/* Main 3-column desktop hero stage inspired by the attached motion reference */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1440px] flex-col justify-between px-5 pb-8 pt-6 sm:px-8 lg:px-12 lg:pb-10 lg:pt-8">
        <div className="grid flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4">
          {/* LEFT COLUMN: Editorial Headline, Copy, Primary CTA */}
          <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-4">
            <p
              className="mb-4 text-xs font-medium tracking-[0.16em] transition-colors duration-500"
              style={{ color: active.mutedText }}
            >
              {active.indexLabel} / {String(editions.length).padStart(2, '0')} · {active.colorName}
            </p>

            <h1
              key={active.id}
              className="font-display text-[clamp(2.25rem,3.8vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.03em] animate-reveal-up"
              style={{ color: active.primaryText }}
            >
              {active.headlineLine1}
              <br />
              {active.headlineLine2}
            </h1>

            <p
              className="mt-5 max-w-[34ch] text-[15px] leading-[1.65] transition-colors duration-500"
              style={{ color: active.mutedText }}
            >
              {active.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onAddEditionToBag(active, selectedSize)}
                style={{
                  backgroundColor: active.accentBg,
                  color: active.accentText,
                }}
                className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Add to Bag</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onExploreCollection}
                style={{
                  color: active.primaryText,
                  borderColor: active.borderSubtle,
                }}
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-opacity duration-200 hover:opacity-75"
              >
                <span>View Collection</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* CENTER COLUMN: Floating Hero Garment Stage */}
          <div className="order-1 relative flex items-center justify-center lg:order-2 lg:col-span-5">
            <div
              className="relative flex aspect-square w-full max-w-[420px] items-center justify-center lg:max-w-[540px]"
              style={{
                transform: `translate3d(0, ${scrollOffset * 0.14}px, 0)`,
              }}
            >
              {/* Subtle soft radial halo underneath the garment */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[12%] rounded-full blur-3xl transition-colors duration-700"
                style={{
                  backgroundColor:
                    active.id === 'edition-gold'
                      ? 'rgba(204,132,36,0.28)'
                      : active.id === 'edition-ivory'
                        ? 'rgba(255,255,255,0.72)'
                        : 'rgba(201,164,92,0.10)',
                }}
              />

              {/* Garment image with smooth enter + gentle floating hover */}
              <div key={active.id} className="relative z-10 h-full w-full animate-garment-enter">
                <img
                  src={active.image}
                  alt={`${active.name} in ${active.colorName}`}
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className={`studio-garment-mask h-full w-full object-contain animate-hero-float select-none ${active.blendClass}`}
                />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Tabular Price, Circular Size Selector, Edition Switcher */}
          <div className="order-3 flex flex-col items-start gap-7 lg:order-3 lg:col-span-3 lg:items-end lg:text-right">
            {/* Edition / Price block */}
            <div>
              <p
                className="text-xs font-medium tracking-[0.06em] mb-1.5 transition-colors duration-500"
                style={{ color: active.mutedText }}
              >
                {active.name}
              </p>
              <div className="flex items-baseline gap-3 lg:justify-end">
                <span
                  className="font-display text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl"
                  style={{ color: active.primaryText }}
                >
                  {formatCurrency(active.price)}
                </span>
                <span
                  className="text-lg line-through tabular-nums opacity-55"
                  style={{ color: active.mutedText }}
                >
                  {formatCurrency(active.compareAtPrice)}
                </span>
              </div>
            </div>

            {/* Circular Size Picker matching video */}
            <div className="w-full lg:w-auto">
              <p
                className="mb-3 text-xs font-medium tracking-[0.06em] transition-colors duration-500"
                style={{ color: active.mutedText }}
              >
                Choose your size
              </p>
              <div className="flex items-center gap-2.5 lg:justify-end" role="group" aria-label="Select jacket size">
                {active.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => onSelectSize(size)}
                      aria-pressed={isSelected}
                      style={{
                        backgroundColor: isSelected
                          ? active.primaryText
                          : isLight
                            ? 'rgba(17,17,20,0.06)'
                            : 'rgba(255,255,255,0.08)',
                        color: isSelected
                          ? active.canvasBg
                          : active.primaryText,
                        borderColor: isSelected
                          ? active.primaryText
                          : active.borderSubtle,
                      }}
                      className="flex h-11 w-11 items-center justify-center rounded-full border text-sm font-medium tabular-nums cursor-pointer transition-transform duration-200 hover:scale-105"
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Colorway Edition Selector */}
            <div className="w-full lg:w-auto">
              <p
                className="mb-3 text-xs font-medium tracking-[0.06em] transition-colors duration-500"
                style={{ color: active.mutedText }}
              >
                Finish edition
              </p>
              <div className="flex items-center gap-3 lg:justify-end" role="group" aria-label="Select jacket edition">
                {editions.map((edition, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={edition.id}
                      type="button"
                      onClick={() => onSelectIndex(idx)}
                      aria-label={`View ${edition.name} in ${edition.colorName}`}
                      aria-pressed={isActive}
                      className={`group relative flex h-10 w-10 items-center justify-center rounded-full cursor-pointer transition-transform duration-200 hover:scale-105 ${
                        isActive ? 'ring-2 ring-offset-2' : 'opacity-75 hover:opacity-100'
                      }`}
                      style={{
                        borderColor: active.borderSubtle,
                        boxShadow: isActive ? `0 0 0 2px ${active.canvasBg}, 0 0 0 3.5px ${active.primaryText}` : undefined,
                      }}
                    >
                      <span
                        className="h-7 w-7 rounded-full border"
                        style={{
                          backgroundColor: edition.colorSwatch,
                          borderColor: isLight ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.28)',
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR: Social / Quick links (Left) · Centered Tagline · Next-Edition Thumbnail Preview (Right) */}
        <div className="mt-8 flex flex-col items-start justify-between gap-6 border-t pt-5 sm:flex-row sm:items-center lg:mt-4" style={{ borderColor: active.borderSubtle }}>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onNavigateContact}
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border cursor-pointer transition-opacity hover:opacity-100 opacity-75"
              style={{ borderColor: active.borderSubtle, color: active.primaryText }}
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onNavigateContact}
              aria-label="Email atelier"
              className="flex h-9 w-9 items-center justify-center rounded-full border cursor-pointer transition-opacity hover:opacity-100 opacity-75"
              style={{ borderColor: active.borderSubtle, color: active.primaryText }}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onNavigateContact}
              aria-label="Contact telephone"
              className="flex h-9 w-9 items-center justify-center rounded-full border cursor-pointer transition-opacity hover:opacity-100 opacity-75"
              style={{ borderColor: active.borderSubtle, color: active.primaryText }}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p
            className="text-center font-display text-sm font-medium tracking-[0.04em] transition-colors duration-500"
            style={{ color: active.mutedText }}
          >
            {active.bottomTagline}
          </p>

          {/* Interactive Next-Edition Floating Thumbnail (echoes video bottom-right switcher!) */}
          <button
            type="button"
            onClick={() => onSelectIndex(nextIndex)}
            aria-label={`Switch hero edition to ${nextEdition.name} in ${nextEdition.colorName}`}
            className="group flex items-center gap-3 rounded-xl border px-3 py-2 cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
            style={{
              borderColor: active.borderSubtle,
              backgroundColor: isLight ? 'rgba(17,17,20,0.05)' : 'rgba(255,255,255,0.04)',
            }}
          >
            <div className="text-left">
              <span
                className="block text-[11px] font-medium opacity-70"
                style={{ color: active.mutedText }}
              >
                Next edition
              </span>
              <span
                className="block text-xs font-semibold whitespace-nowrap"
                style={{ color: active.primaryText }}
              >
                {nextEdition.colorName}
              </span>
            </div>
            <div
              className="h-12 w-12 overflow-hidden rounded-lg border shrink-0"
              style={{
                backgroundColor: nextEdition.canvasBg,
                borderColor: active.borderSubtle,
              }}
            >
              <img
                src={nextEdition.image}
                alt={nextEdition.name}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-contain transition-transform duration-300 group-hover:scale-110 ${nextEdition.blendClass}`}
              />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
