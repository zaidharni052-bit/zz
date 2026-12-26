import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { FilterCategory } from '../types';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectFilter: (filter: FilterCategory) => void;
}

export function Footer({ onNavigate, onSelectFilter }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const handleSubscribe = (event: React.FormEvent) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus('error');
      return;
    }
    setStatus('subscribed');
    setEmail('');
  };

  return (
    <footer className="bg-[#060607] border-t border-white/8 text-[#A1A1A6]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <p className="font-display text-xl font-bold tracking-[0.2em] text-[#F5F5F3]">
              SOVRAN
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#9A9AA4]">
              Modern menswear defined by architectural outerwear, tailored wool, and restrained gold craftsmanship.
            </p>
          </div>

          {/* Shop links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#F5F5F3] mb-4">
              Collection
            </h3>
            <ul className="space-y-2.5 text-sm">
              {([
                ['new-arrivals', 'New Arrivals'],
                ['apparel', 'Apparel'],
                ['pants', 'Pants'],
                ['footwear', 'Footwear'],
                ['accessories', 'Accessories'],
              ] as const).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectFilter(id);
                      onNavigate('collection');
                    }}
                    className="cursor-pointer transition-colors hover:text-[#C9A45C]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* House links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#F5F5F3] mb-4">
              House
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('hero')}
                  className="cursor-pointer transition-colors hover:text-[#C9A45C]"
                >
                  Featured Editions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="cursor-pointer transition-colors hover:text-[#C9A45C]"
                >
                  Our Craft
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cursor-pointer transition-colors hover:text-[#C9A45C]"
                >
                  Showroom
                </button>
              </li>
            </ul>
          </div>

          {/* Private Release List */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#F5F5F3] mb-4">
              Private Release List
            </h3>
            <p className="text-sm text-[#9A9AA4] mb-4">
              Receive early access to numbered outerwear drops and seasonal tailoring lookbooks.
            </p>
            {status === 'subscribed' ? (
              <p className="inline-flex items-center gap-2 text-sm text-[#DFBE7B]">
                <Check className="h-4 w-4" aria-hidden="true" />
                You are on the private release list.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="Enter your email"
                    className="h-11 flex-1 rounded-full border border-white/12 bg-[#121215] px-4 text-sm text-[#F5F5F3] placeholder:text-[#6E6E78] focus:border-[#C9A45C] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Join private release list"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C9A45C] text-[#08080A] cursor-pointer transition-colors hover:bg-[#DFBE7B]"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                {status === 'error' && (
                  <p className="text-xs text-[#F87171]">Please enter a valid email address.</p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-6 text-xs text-[#7E7E88] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} SOVRAN Menswear. All rights reserved.</p>
          <p>Dark Tailoring · Signature Outerwear · Fine Leather Goods</p>
        </div>
      </div>
    </footer>
  );
}
