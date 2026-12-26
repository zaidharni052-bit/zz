import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addItemToCart,
  calculateCartTotals,
  createOrderConfirmation,
  filterAndSortProducts,
  removeCartItem,
  updateCartItemQuantity,
  validateCheckoutForm,
  validateContactForm,
} from './cart';
import { PRODUCTS } from '../data/catalog';

test('addItemToCart adds new item and increments identical variant', () => {
  const coat = PRODUCTS[0];
  let cart = addItemToCart([], coat, 'Obsidian Black', '40');
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = addItemToCart(cart, coat, 'Obsidian Black', '40');
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);

  cart = addItemToCart(cart, coat, 'Burnished Gold', '42');
  assert.equal(cart.length, 2);
});

test('updateCartItemQuantity decrements, removes at zero, and caps at 20', () => {
  const belt = PRODUCTS.find((p) => p.id === 'belt-signature-gold')!;
  let cart = addItemToCart([], belt, 'Black / Gold', '90', 2);
  const key = cart[0].key;

  cart = updateCartItemQuantity(cart, key, -1);
  assert.equal(cart[0].quantity, 1);

  cart = updateCartItemQuantity(cart, key, 25);
  assert.equal(cart[0].quantity, 20);

  cart = updateCartItemQuantity(cart, key, -20);
  assert.equal(cart.length, 0);
});

test('removeCartItem drops matching line only', () => {
  const coat = PRODUCTS[0];
  const pants = PRODUCTS.find((p) => p.category === 'pants')!;
  let cart = addItemToCart([], coat, 'Obsidian Black', '40');
  cart = addItemToCart(cart, pants, 'Obsidian Black', '32');

  cart = removeCartItem(cart, cart[0].key);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].productId, pants.id);
});

test('calculateCartTotals applies free shipping threshold correctly', () => {
  const belt = PRODUCTS.find((p) => p.id === 'belt-signature-gold')!; // $115
  const cartBelow = addItemToCart([], belt, 'Black / Gold', '90');
  const totalsBelow = calculateCartTotals(cartBelow, 250, 18);
  assert.equal(totalsBelow.subtotal, 115);
  assert.equal(totalsBelow.shipping, 18);
  assert.equal(totalsBelow.total, 133);
  assert.equal(totalsBelow.remainingForFreeShipping, 135);

  const jacket = PRODUCTS[0]; // $295
  const cartAbove = addItemToCart([], jacket, 'Obsidian Black', '40');
  const totalsAbove = calculateCartTotals(cartAbove, 250, 18);
  assert.equal(totalsAbove.shipping, 0);
  assert.equal(totalsAbove.total, 295);
  assert.equal(totalsAbove.freeShippingProgress, 100);
});

test('filterAndSortProducts filters by category, new arrivals, and query', () => {
  const pants = filterAndSortProducts(PRODUCTS, 'pants', 'featured');
  assert.ok(pants.length >= 2);
  assert.ok(pants.every((item) => item.category === 'pants'));

  const newArrivals = filterAndSortProducts(PRODUCTS, 'new-arrivals', 'price-asc');
  assert.ok(newArrivals.every((item) => item.isNewArrival));
  for (let i = 1; i < newArrivals.length; i += 1) {
    assert.ok(newArrivals[i].price >= newArrivals[i - 1].price);
  }

  const watchMatch = filterAndSortProducts(PRODUCTS, 'all', 'featured', 'sapphire');
  assert.equal(watchMatch.length, 1);
  assert.equal(watchMatch[0].id, 'watch-champagne-gold');
});

test('validateCheckoutForm and validateContactForm reject invalid inputs', () => {
  const invalidCheckout = validateCheckoutForm({
    fullName: '',
    phone: '12',
    address: 'Hi',
    city: '',
    postalCode: '',
    paymentMethod: 'cod',
  });
  assert.equal(invalidCheckout.valid, false);
  assert.ok(invalidCheckout.errors.fullName);
  assert.ok(invalidCheckout.errors.phone);

  const validCheckout = validateCheckoutForm({
    fullName: 'Ari Karim',
    phone: '+964 750 123 4567',
    address: '42 Citadel Boulevard',
    city: 'Duhok',
    postalCode: '42001',
    paymentMethod: 'cod',
  });
  assert.equal(validCheckout.valid, true);

  const invalidContact = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    topic: 'Styling',
    message: 'Short',
  });
  assert.equal(invalidContact.valid, false);
  assert.ok(invalidContact.errors.email);
  assert.ok(invalidContact.errors.message);

  const order = createOrderConfirmation(
    addItemToCart([], PRODUCTS[0], 'Obsidian Black', '40'),
    {
      fullName: 'Ari Karim',
      phone: '+964 750 123 4567',
      address: '42 Citadel Boulevard',
      city: 'Duhok',
      postalCode: '42001',
      paymentMethod: 'cod',
    },
    1088,
  );
  assert.equal(order.orderNumber, 'SV-1088');
  assert.equal(order.total, 295);
});
