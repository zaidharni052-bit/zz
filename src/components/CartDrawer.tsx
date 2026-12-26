import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { CartItem, CheckoutFormData, OrderConfirmation } from '../types';
import {
  calculateCartTotals,
  createOrderConfirmation,
  formatCurrency,
  validateCheckoutForm,
} from '../utils/cart';
import { FREE_SHIPPING_THRESHOLD } from '../data/catalog';
import { SmartImage } from './SmartImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onOrderComplete: (order: OrderConfirmation) => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

const INITIAL_CHECKOUT: CheckoutFormData = {
  fullName: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  paymentMethod: 'cod',
};

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onOrderComplete,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [form, setForm] = useState<CheckoutFormData>(INITIAL_CHECKOUT);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderConfirmation | null>(null);

  if (!isOpen) return null;

  const totals = calculateCartTotals(items);

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setConfirmedOrder(null);
    }
    onClose();
  };

  const handleCheckoutSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateCheckoutForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    const orderNumberSeed = 1042 + Math.floor((Date.now() / 1000) % 900);
    const order = createOrderConfirmation(items, form, orderNumberSeed);
    setConfirmedOrder(order);
    setStep('confirmed');
    setForm(INITIAL_CHECKOUT);
    onOrderComplete(order);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close shopping bag"
        onClick={handleClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-xs cursor-pointer animate-backdrop-in"
      />

      {/* Slide-over panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0D0D10] shadow-2xl animate-drawer-in">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-white/8 px-6 py-5">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to shopping bag"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#B8B8C0] cursor-pointer hover:bg-white/10 hover:text-[#F5F5F3]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <h2 className="font-display text-lg font-semibold text-[#F5F5F3] tabular-nums">
              {step === 'bag'
                ? `Your Bag (${totals.itemCount})`
                : step === 'checkout'
                  ? 'Express Checkout'
                  : 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-[#D4D4DA] cursor-pointer transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* CONFIRMED VIEW */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-10 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#C9A45C]/15 text-[#C9A45C]">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="text-xs font-medium tracking-[0.12em] text-[#C9A45C] tabular-nums">
              Order #{confirmedOrder.orderNumber}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#F5F5F3]">
              Preparing your shipment
            </h3>
            <p className="mt-2 max-w-xs text-sm text-[#A1A1A6]">
              Thank you, {confirmedOrder.customerName}. Your order to {confirmedOrder.city} is confirmed with{' '}
              {confirmedOrder.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card Payment'}.
            </p>

            <div className="mt-8 w-full rounded-xl border border-white/8 bg-[#141418] p-5 text-left text-sm">
              <div className="flex justify-between border-b border-white/8 pb-3 text-[#A1A1A6]">
                <span>Date</span>
                <span className="text-[#F5F5F3] tabular-nums">{confirmedOrder.createdAt}</span>
              </div>
              <div className="flex justify-between border-b border-white/8 py-3 text-[#A1A1A6]">
                <span>Pieces</span>
                <span className="text-[#F5F5F3] tabular-nums">{confirmedOrder.itemCount}</span>
              </div>
              <div className="flex justify-between border-b border-white/8 py-3 text-[#A1A1A6]">
                <span>Shipping</span>
                <span className="text-[#F5F5F3] tabular-nums">
                  {confirmedOrder.shipping === 0 ? 'Complimentary' : formatCurrency(confirmedOrder.shipping)}
                </span>
              </div>
              <div className="flex justify-between pt-3 font-semibold text-[#F5F5F3]">
                <span>Total</span>
                <span className="tabular-nums">{formatCurrency(confirmedOrder.total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="mt-8 min-h-[46px] w-full rounded-full bg-[#F5F5F3] px-6 py-2.5 text-sm font-semibold text-[#08080A] cursor-pointer hover:bg-[#C9A45C] transition-colors"
            >
              Continue Exploring
            </button>
          </div>
        )}

        {/* EMPTY BAG VIEW */}
        {step === 'bag' && items.length === 0 && (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-[#141418] text-[#9A9AA4]">
              <ShoppingBag className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-semibold text-[#F5F5F3]">
              Your bag is empty
            </h3>
            <p className="mt-2 max-w-xs text-sm text-[#A1A1A6]">
              Select a piece from our signature outerwear, tailoring, footwear, or accessories collection.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-7 rounded-full bg-[#C9A45C] px-6 py-2.5 text-xs font-semibold text-[#08080A] cursor-pointer hover:bg-[#DFBE7B] transition-colors"
            >
              Browse Collection
            </button>
          </div>
        )}

        {/* POPULATED BAG VIEW */}
        {step === 'bag' && items.length > 0 && (
          <>
            {/* Free shipping meter */}
            <div className="border-b border-white/8 bg-[#121216] px-6 py-3.5">
              <div className="flex items-center justify-between text-xs">
                {totals.remainingForFreeShipping > 0 ? (
                  <span className="text-[#C4C4CC]">
                    Add{' '}
                    <strong className="font-semibold text-[#F5F5F3] tabular-nums">
                      {formatCurrency(totals.remainingForFreeShipping)}
                    </strong>{' '}
                    more for complimentary express shipping
                  </span>
                ) : (
                  <span className="font-medium text-[#DFBE7B]">
                    Unlocked complimentary express shipping
                  </span>
                )}
                <span className="text-[#8E8E98] tabular-nums">
                  {formatCurrency(FREE_SHIPPING_THRESHOLD)}
                </span>
              </div>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#C9A45C] transition-all duration-300"
                  style={{ width: `${totals.freeShippingProgress}%` }}
                />
              </div>
            </div>

            {/* Line Items */}
            <ul className="flex-1 divide-y divide-white/8 overflow-y-auto px-6">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-5">
                  <div className={`h-24 w-20 shrink-0 overflow-hidden rounded-lg border border-white/8 ${item.backdropClass}`}>
                    <SmartImage
                      src={item.image}
                      alt={item.name}
                      objectPosition={item.imagePosition}
                      scale={item.imageScale}
                      className="h-full w-full"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-sm font-semibold text-[#F5F5F3] truncate">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#7E7E88] hover:text-[#F87171] cursor-pointer p-0.5 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs text-[#9A9AA4]">
                        {item.color}
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        Size {item.size}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-white/12 bg-[#141418]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#D4D4DA] cursor-pointer hover:text-[#C9A45C]"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="min-w-[24px] text-center text-xs font-medium text-[#F5F5F3] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#D4D4DA] cursor-pointer hover:text-[#C9A45C]"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="text-sm font-semibold text-[#F5F5F3] tabular-nums">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Footer Totals & Checkout CTA */}
            <div className="border-t border-white/10 bg-[#101014] px-6 py-5 space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#A1A1A6]">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-[#E4E4E7]">{formatCurrency(totals.subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#A1A1A6]">
                  <span>Shipping</span>
                  <span className="tabular-nums text-[#E4E4E7]">
                    {totals.shipping === 0 ? 'Complimentary' : formatCurrency(totals.shipping)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-white/8 pt-2.5 text-base font-semibold text-[#F5F5F3]">
                  <span>Total</span>
                  <span className="tabular-nums">{formatCurrency(totals.total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#C9A45C] px-6 py-3 text-sm font-semibold text-[#08080A] cursor-pointer transition-colors hover:bg-[#DFBE7B]"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}

        {/* CHECKOUT FORM VIEW */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} noValidate className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              <div>
                <label htmlFor="checkout-name" className="mb-1.5 block text-xs font-medium text-[#D4D4DA]">
                  Full name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, fullName: e.target.value }));
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                  }}
                  placeholder="Ari Karim"
                  className="h-11 w-full rounded-lg border border-white/12 bg-[#141418] px-3.5 text-sm text-[#F5F5F3] placeholder:text-[#6E6E78] focus:border-[#C9A45C] focus:outline-none"
                />
                {errors.fullName && <p className="mt-1 text-xs text-[#F87171]">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="checkout-phone" className="mb-1.5 block text-xs font-medium text-[#D4D4DA]">
                  Phone number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, phone: e.target.value }));
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                  }}
                  placeholder="+964 750 123 4567"
                  className="h-11 w-full rounded-lg border border-white/12 bg-[#141418] px-3.5 text-sm text-[#F5F5F3] placeholder:text-[#6E6E78] focus:border-[#C9A45C] focus:outline-none"
                />
                {errors.phone && <p className="mt-1 text-xs text-[#F87171]">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="checkout-address" className="mb-1.5 block text-xs font-medium text-[#D4D4DA]">
                  Delivery address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  value={form.address}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, address: e.target.value }));
                    if (errors.address) setErrors((prev) => ({ ...prev, address: '' }));
                  }}
                  placeholder="Street, building, floor"
                  className="h-11 w-full rounded-lg border border-white/12 bg-[#141418] px-3.5 text-sm text-[#F5F5F3] placeholder:text-[#6E6E78] focus:border-[#C9A45C] focus:outline-none"
                />
                {errors.address && <p className="mt-1 text-xs text-[#F87171]">{errors.address}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="checkout-city" className="mb-1.5 block text-xs font-medium text-[#D4D4DA]">
                    City
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, city: e.target.value }));
                      if (errors.city) setErrors((prev) => ({ ...prev, city: '' }));
                    }}
                    placeholder="Duhok"
                    className="h-11 w-full rounded-lg border border-white/12 bg-[#141418] px-3.5 text-sm text-[#F5F5F3] placeholder:text-[#6E6E78] focus:border-[#C9A45C] focus:outline-none"
                  />
                  {errors.city && <p className="mt-1 text-xs text-[#F87171]">{errors.city}</p>}
                </div>

                <div>
                  <label htmlFor="checkout-postal" className="mb-1.5 block text-xs font-medium text-[#D4D4DA]">
                    Postal code
                  </label>
                  <input
                    id="checkout-postal"
                    type="text"
                    value={form.postalCode}
                    onChange={(e) => setForm((prev) => ({ ...prev, postalCode: e.target.value }))}
                    placeholder="Optional"
                    className="h-11 w-full rounded-lg border border-white/12 bg-[#141418] px-3.5 text-sm text-[#F5F5F3] placeholder:text-[#6E6E78] focus:border-[#C9A45C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2">
                <p className="mb-2 text-xs font-medium text-[#D4D4DA]">Payment method</p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, paymentMethod: 'cod' }))}
                    aria-pressed={form.paymentMethod === 'cod'}
                    className={`min-h-[42px] rounded-lg border px-3 text-xs font-semibold cursor-pointer transition-colors ${
                      form.paymentMethod === 'cod'
                        ? 'border-[#C9A45C] bg-[#C9A45C]/15 text-[#F5F5F3]'
                        : 'border-white/12 bg-[#141418] text-[#A1A1A6] hover:border-white/25'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, paymentMethod: 'card' }))}
                    aria-pressed={form.paymentMethod === 'card'}
                    className={`min-h-[42px] rounded-lg border px-3 text-xs font-semibold cursor-pointer transition-colors ${
                      form.paymentMethod === 'card'
                        ? 'border-[#C9A45C] bg-[#C9A45C]/15 text-[#F5F5F3]'
                        : 'border-white/12 bg-[#141418] text-[#A1A1A6] hover:border-white/25'
                    }`}
                  >
                    Card on Dispatch
                  </button>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 bg-[#101014] px-6 py-5 space-y-3">
              <div className="flex justify-between text-base font-semibold text-[#F5F5F3]">
                <span>Total due</span>
                <span className="tabular-nums">{formatCurrency(totals.total)}</span>
              </div>
              <button
                type="submit"
                className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#C9A45C] px-6 py-3 text-sm font-semibold text-[#08080A] cursor-pointer transition-colors hover:bg-[#DFBE7B]"
              >
                Confirm Order
              </button>
            </div>
          </form>
        )}
      </aside>
    </div>
  );
}
