import { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { HERO_EDITIONS, PRODUCTS } from './data/catalog';
import type {
  CartItem,
  FilterCategory,
  HeroEdition,
  Product,
  ProductCategory,
  SortOption,
} from './types';
import {
  addItemToCart,
  calculateCartTotals,
  filterAndSortProducts,
  removeCartItem,
  updateCartItemQuantity,
} from './utils/cart';
import { Header } from './components/Header';
import { HeroShowcase } from './components/HeroShowcase';
import { EditorialCategories } from './components/EditorialCategories';
import { CollectionSection } from './components/CollectionSection';
import { AboutContactSection } from './components/AboutContactSection';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';

const STORAGE_CART_KEY = 'sovran_bag_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroSize, setHeroSize] = useState('40');
  const [isScrolled, setIsScrolled] = useState(false);

  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');

  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persist cart to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  // Track scroll position for header surface morphing
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Dismiss modals/drawers on Escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProduct(null);
        setIsBagOpen(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  // Auto-hide toast
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const activeEdition = HERO_EDITIONS[heroIndex];
  const cartTotals = useMemo(() => calculateCartTotals(cartItems), [cartItems]);

  const filteredProducts = useMemo(
    () => filterAndSortProducts(PRODUCTS, activeFilter, sortBy, searchQuery),
    [activeFilter, sortBy, searchQuery],
  );

  const navigateToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPillar = (category: ProductCategory) => {
    setActiveFilter(category);
    navigateToSection('collection');
  };

  const handleAddHeroEdition = (edition: HeroEdition, size: string) => {
    const matchingProduct = PRODUCTS.find((p) => p.id === edition.productId);
    if (!matchingProduct) return;

    setCartItems((prev) => addItemToCart(prev, matchingProduct, edition.colorName, size, 1));
    setIsBagOpen(true);
    setToastMessage(`Added ${edition.name} (${size})`);
  };

  const handleAddProduct = (product: Product, color: string, size: string) => {
    setCartItems((prev) => addItemToCart(prev, product, color, size, 1));
    setIsBagOpen(true);
    setToastMessage(`Added ${product.name} (${size})`);
  };

  const handleQuickAdd = (product: Product) => {
    const defaultColor = product.colors[0]?.name ?? 'Obsidian Black';
    const defaultSize = product.sizes[1] ?? product.sizes[0] ?? 'M';
    setCartItems((prev) => addItemToCart(prev, product, defaultColor, defaultSize, 1));
    setToastMessage(`Added ${product.name} · Size ${defaultSize}`);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) => updateCartItemQuantity(prev, key, delta));
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => removeCartItem(prev, key));
  };

  const handleOrderComplete = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen bg-[#08080A] text-[#F5F5F3]">
      <Header
        bagCount={cartTotals.itemCount}
        isScrolled={isScrolled}
        heroThemeMode={activeEdition.themeMode}
        onOpenBag={() => setIsBagOpen(true)}
        onNavigate={navigateToSection}
      />

      <main>
        <HeroShowcase
          editions={HERO_EDITIONS}
          activeIndex={heroIndex}
          selectedSize={heroSize}
          onSelectIndex={setHeroIndex}
          onSelectSize={setHeroSize}
          onAddEditionToBag={handleAddHeroEdition}
          onExploreCollection={() => navigateToSection('collection')}
          onNavigateContact={() => navigateToSection('contact')}
        />

        <EditorialCategories onSelectCategory={handleSelectPillar} />

        <CollectionSection
          products={filteredProducts}
          activeFilter={activeFilter}
          sortBy={sortBy}
          searchQuery={searchQuery}
          onFilterChange={setActiveFilter}
          onSortChange={setSortBy}
          onSearchChange={setSearchQuery}
          onQuickView={setSelectedProduct}
          onQuickAdd={handleQuickAdd}
        />

        <AboutContactSection />
      </main>

      <Footer
        onNavigate={navigateToSection}
        onSelectFilter={setActiveFilter}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddProduct}
      />

      <CartDrawer
        isOpen={isBagOpen}
        items={cartItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onOrderComplete={handleOrderComplete}
      />

      {/* Quiet bottom confirmation toast */}
      {toastMessage && !isBagOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full border border-[#C9A45C]/40 bg-[#121215]/95 px-4 py-2.5 text-xs font-medium text-[#F5F5F3] shadow-xl backdrop-blur-md animate-reveal-up"
        >
          <Check className="h-3.5 w-3.5 text-[#C9A45C]" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
