import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import type { HeroThemeMode } from '../types';

interface HeaderProps {
  bagCount: number;
  isScrolled: boolean;
  heroThemeMode: HeroThemeMode;
  onOpenBag: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Featured' },
  { id: 'categories', label: 'Pillars' },
  { id: 'collection', label: 'Collection' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Header({
  bagCount,
  isScrolled,
  heroThemeMode,
  onOpenBag,
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLightOverlay = !isScrolled && heroThemeMode === 'light';

  const headerBg = isScrolled
    ? 'bg-[#08080A]/90 backdrop-blur-md border-b border-white/10'
    : 'bg-transparent border-b border-transparent';

  const primaryText = isLightOverlay ? 'text-[#111114]' : 'text-[#F5F5F3]';
  const navText = isLightOverlay
    ? 'text-[#3F3F46] hover:text-[#111114]'
    : 'text-[#B8B8C0] hover:text-[#F5F5F3]';
  const bagBtnClass = isLightOverlay
    ? 'bg-[#111114] text-[#F5F5F3] hover:bg-[#27272A]'
    : 'bg-[#F5F5F3] text-[#08080A] hover:bg-[#C9A45C]';

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-500 ${headerBg}`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('hero')}
          className={`font-display text-lg font-bold tracking-[0.18em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-300 ${primaryText}`}
          aria-label="SOVRAN home"
        >
          SOVRAN
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className={`group relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${navText}`}
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 ${
                  isLightOverlay ? 'bg-[#111114]' : 'bg-[#C9A45C]'
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Zone 3: Single primary action (plus mobile menu toggle on narrow screens) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping bag with ${bagCount} ${bagCount === 1 ? 'item' : 'items'}`}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 min-h-[38px] ${bagBtnClass}`}
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">Bag ({bagCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full cursor-pointer transition-colors ${primaryText} ${
              isLightOverlay ? 'hover:bg-black/10' : 'hover:bg-white/10'
            }`}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/10 bg-[#0A0A0D]/98 backdrop-blur-xl px-5 py-5"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="flex w-full items-center justify-between py-3 text-left text-base font-medium text-[#F5F5F3] border-b border-white/5 last:border-b-0 cursor-pointer hover:text-[#C9A45C] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
