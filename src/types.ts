export type ProductCategory = 'apparel' | 'pants' | 'footwear' | 'accessories';

export type FilterCategory = 'all' | 'new-arrivals' | ProductCategory;

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export type HeroThemeMode = 'dark' | 'light';

export type PaymentMethod = 'cod' | 'card';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  price: number;
  compareAtPrice?: number;
  isNewArrival: boolean;
  isLimited?: boolean;
  tagline: string;
  description: string;
  fabric: string;
  fit: string;
  origin: string;
  sizes: string[];
  colors: {
    name: string;
    swatch: string;
  }[];
  image: string;
  imagePosition?: string;
  imageScale?: number;
  imageFilter?: string;
  backdropClass: string;
}

export interface HeroEdition {
  id: string;
  productId: string;
  indexLabel: string;
  name: string;
  colorName: string;
  colorSwatch: string;
  headlineLine1: string;
  headlineLine2: string;
  description: string;
  bottomTagline: string;
  price: number;
  compareAtPrice: number;
  sizes: string[];
  image: string;
  themeMode: HeroThemeMode;
  canvasBg: string;
  radialGlow: string;
  accentBg: string;
  accentText: string;
  borderSubtle: string;
  mutedText: string;
  primaryText: string;
  blendClass: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  categoryLabel: string;
  color: string;
  size: string;
  price: number;
  quantity: number;
  image: string;
  imagePosition?: string;
  imageScale?: number;
  backdropClass: string;
}

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMethod: PaymentMethod;
}

export interface ContactFormData {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface OrderConfirmation {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  city: string;
  paymentMethod: PaymentMethod;
  itemCount: number;
  subtotal: number;
  shipping: number;
  total: number;
  items: CartItem[];
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}
