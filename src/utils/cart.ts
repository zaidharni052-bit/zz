import type {
  CartItem,
  CheckoutFormData,
  ContactFormData,
  FilterCategory,
  OrderConfirmation,
  Product,
  SortOption,
  ValidationResult,
} from '../types';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from '../data/catalog';

export function buildCartKey(productId: string, color: string, size: string): string {
  return `${productId}::${color.toLowerCase()}::${size.toLowerCase()}`;
}

export function addItemToCart(
  items: CartItem[],
  product: Pick<
    Product,
    'id' | 'name' | 'categoryLabel' | 'price' | 'image' | 'imagePosition' | 'imageScale' | 'backdropClass'
  >,
  color: string,
  size: string,
  quantity = 1,
): CartItem[] {
  const safeQty = Math.max(1, Math.floor(quantity));
  const key = buildCartKey(product.id, color, size);
  const existing = items.find((item) => item.key === key);

  if (existing) {
    return items.map((item) =>
      item.key === key ? { ...item, quantity: Math.min(20, item.quantity + safeQty) } : item,
    );
  }

  return [
    ...items,
    {
      key,
      productId: product.id,
      name: product.name,
      categoryLabel: product.categoryLabel,
      color,
      size,
      price: product.price,
      quantity: safeQty,
      image: product.image,
      imagePosition: product.imagePosition,
      imageScale: product.imageScale,
      backdropClass: product.backdropClass,
    },
  ];
}

export function updateCartItemQuantity(items: CartItem[], key: string, delta: number): CartItem[] {
  return items
    .map((item) =>
      item.key === key ? { ...item, quantity: Math.min(20, item.quantity + delta) } : item,
    )
    .filter((item) => item.quantity > 0);
}

export function removeCartItem(items: CartItem[], key: string): CartItem[] {
  return items.filter((item) => item.key !== key);
}

export function calculateCartTotals(
  items: CartItem[],
  freeThreshold = FREE_SHIPPING_THRESHOLD,
  shippingFee = STANDARD_SHIPPING_FEE,
): {
  itemCount: number;
  subtotal: number;
  shipping: number;
  total: number;
  remainingForFreeShipping: number;
  freeShippingProgress: number;
} {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= freeThreshold ? 0 : shippingFee;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, freeThreshold - subtotal);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / freeThreshold) * 100));

  return {
    itemCount,
    subtotal,
    shipping,
    total,
    remainingForFreeShipping,
    freeShippingProgress,
  };
}

export function filterAndSortProducts(
  products: Product[],
  filter: FilterCategory,
  sort: SortOption,
  query = '',
): Product[] {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory =
      filter === 'all'
        ? true
        : filter === 'new-arrivals'
          ? product.isNewArrival
          : product.category === filter;

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.tagline.toLowerCase().includes(normalizedQuery) ||
      product.categoryLabel.toLowerCase().includes(normalizedQuery) ||
      product.fabric.toLowerCase().includes(normalizedQuery)
    );
  });

  const sorted = [...filtered];
  if (sort === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sort === 'newest') {
    sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
  }

  return sorted;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function validateCheckoutForm(data: CheckoutFormData): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const phoneDigits = data.phone.replace(/\D/g, '');
  if (phoneDigits.length < 7) {
    errors.phone = 'Enter a valid phone number.';
  }
  if (!data.address.trim() || data.address.trim().length < 5) {
    errors.address = 'Please enter a delivery street address.';
  }
  if (!data.city.trim()) {
    errors.city = 'City is required.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactForm(data: ContactFormData): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please share your name.';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!data.message.trim() || data.message.trim().length < 10) {
    errors.message = 'Please include a short note (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createOrderConfirmation(
  items: CartItem[],
  form: CheckoutFormData,
  seedNumber = 1042,
): OrderConfirmation {
  const totals = calculateCartTotals(items);
  return {
    orderNumber: `SV-${seedNumber}`,
    createdAt: new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
    customerName: form.fullName.trim(),
    city: form.city.trim(),
    paymentMethod: form.paymentMethod,
    itemCount: totals.itemCount,
    subtotal: totals.subtotal,
    shipping: totals.shipping,
    total: totals.total,
    items: items.map((item) => ({ ...item })),
  };
}
