import { useEffect, useState } from 'react';
import { Check, ShieldCheck, Truck, X } from 'lucide-react';
import type { Product } from '../types';
import { formatCurrency } from '../utils/cart';
import { SmartImage } from './SmartImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, color: string, size: string) => void;
}

export function ProductModal({ product, onClose, onAddToBag }: ProductModalProps) {
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]?.name ?? 'Default');
      setSelectedSize(product.sizes[1] ?? product.sizes[0] ?? 'M');
    }
  }, [product]);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close product quick view"
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm cursor-pointer animate-backdrop-in"
      />

      {/* Panel */}
      <div className="relative z-10 grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-2xl border border-white/12 bg-[#101013] shadow-2xl md:grid-cols-12 animate-modal-in max-h-[90vh]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#08080A]/80 text-[#F5F5F3] backdrop-blur-sm cursor-pointer transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Left Image Stage */}
        <div className={`relative min-h-[280px] md:col-span-6 ${product.backdropClass}`}>
          <SmartImage
            src={product.image}
            alt={product.name}
            objectPosition={product.imagePosition}
            scale={product.imageScale}
            filter={product.imageFilter}
            className="h-full w-full"
          />
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="flex flex-col justify-between overflow-y-auto p-6 sm:p-8 md:col-span-6">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-[#C9A45C]">
              {product.categoryLabel}
              <span aria-hidden="true" className="mx-1.5 text-[#71717A]">·</span>
              <span className="text-[#A1A1A6]">{product.origin}</span>
            </p>

            <h2
              id="product-modal-title"
              className="mt-2 font-display text-2xl font-semibold text-[#F5F5F3] sm:text-3xl"
            >
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-display text-2xl font-semibold text-[#F5F5F3] tabular-nums">
                {formatCurrency(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-[#7E7E88] line-through tabular-nums">
                  {formatCurrency(product.compareAtPrice)}
                </span>
              )}
              <span className="ml-auto inline-flex items-center gap-1 text-xs text-[#DFBE7B]">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                In Stock
              </span>
            </div>

            <p className="mt-5 text-sm leading-[1.65] text-[#B4B4BC]">
              {product.description}
            </p>

            {/* Colorway Picker */}
            <div className="mt-6">
              <p className="mb-2.5 text-xs font-medium text-[#D4D4DA]">
                Finish: <span className="text-[#A1A1A6]">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {product.colors.map((color) => {
                  const isActive = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      aria-label={`Select color ${color.name}`}
                      aria-pressed={isActive}
                      className={`flex h-9 items-center gap-2 rounded-full border px-3 text-xs font-medium cursor-pointer transition-colors ${
                        isActive
                          ? 'border-[#C9A45C] bg-[#C9A45C]/12 text-[#F5F5F3]'
                          : 'border-white/12 text-[#B8B8C0] hover:border-white/30'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-white/25"
                        style={{ backgroundColor: color.swatch }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Picker */}
            <div className="mt-6">
              <p className="mb-2.5 text-xs font-medium text-[#D4D4DA]">
                Select size
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {product.sizes.map((size) => {
                  const isActive = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={isActive}
                      className={`min-h-[40px] min-w-[46px] rounded-full border px-3.5 text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
                        isActive
                          ? 'border-[#F5F5F3] bg-[#F5F5F3] text-[#08080A]'
                          : 'border-white/12 bg-[#16161B] text-[#E4E4E7] hover:border-white/30'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Craft specs */}
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/8 pt-5 text-xs">
              <div>
                <dt className="text-[#8E8E98]">Composition</dt>
                <dd className="mt-0.5 text-[#E4E4E7]">{product.fabric}</dd>
              </div>
              <div>
                <dt className="text-[#8E8E98]">Silhouette</dt>
                <dd className="mt-0.5 text-[#E4E4E7]">{product.fit}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 space-y-4">
            <button
              type="button"
              onClick={() => {
                onAddToBag(product, selectedColor, selectedSize);
                onClose();
              }}
              className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#C9A45C] px-6 py-3 text-sm font-semibold text-[#08080A] cursor-pointer transition-colors hover:bg-[#DFBE7B]"
            >
              Add to Bag — {formatCurrency(product.price)}
            </button>

            <div className="flex items-center justify-between text-xs text-[#9A9AA4]">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-[#C9A45C]" aria-hidden="true" />
                Free delivery over $250
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#C9A45C]" aria-hidden="true" />
                30-day exchanges
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
