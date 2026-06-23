import { Product, Discount, CartItem, CartDiscount, CartSummary, CartVendorGroup } from '../types';
import { getVendorById } from '../mock/store';

export function isOfferActive(discount: Discount | null): boolean {
  if (!discount) return false;
  return discount.expiresAt > Date.now();
}

export function calculateDiscountedPrice(basePrice: number, discount: Discount | null): number {
  if (!discount || !isOfferActive(discount)) return basePrice;
  if (discount.type === 'percentage') {
    return Math.round((basePrice * (1 - discount.value / 100)) * 100) / 100;
  }
  return Math.round(Math.max(0, basePrice - discount.value) * 100) / 100;
}

export function calculateSavings(basePrice: number, discount: Discount | null): number {
  if (!discount || !isOfferActive(discount)) return 0;
  return Math.round((basePrice - calculateDiscountedPrice(basePrice, discount)) * 100) / 100;
}

export function getEffectivePrice(product: Product) {
  const effectivePrice = calculateDiscountedPrice(product.basePrice, product.discount);
  const savings = calculateSavings(product.basePrice, product.discount);
  const isDiscounted = isOfferActive(product.discount);
  return { effectivePrice, savings, isDiscounted };
}

export const CART_DISCOUNTS: CartDiscount[] = [
  { id: 'cd1', type: 'percentage', value: 5, minCartTotal: 100, description: 'Spend \u20ac100+ get 5% off' },
  { id: 'cd2', type: 'percentage', value: 10, minCartTotal: 200, description: 'Spend \u20ac200+ get 10% off' },
];

export function getApplicableCartDiscount(subtotal: number): CartDiscount | null {
  const sorted = [...CART_DISCOUNTS].sort((a, b) => b.minCartTotal - a.minCartTotal);
  return sorted.find(d => subtotal >= d.minCartTotal) ?? null;
}

export function calculateCartDiscountAmount(subtotal: number, discount: CartDiscount | null): number {
  if (!discount) return 0;
  if (discount.type === 'percentage') {
    return Math.round((subtotal * discount.value / 100) * 100) / 100;
  }
  return Math.min(discount.value, subtotal);
}

export function groupCartByVendor(items: CartItem[]): CartVendorGroup[] {
  const groups = new Map<string, CartItem[]>();
  for (const item of items) {
    const existing = groups.get(item.vendorId) || [];
    existing.push(item);
    groups.set(item.vendorId, existing);
  }
  return Array.from(groups.entries()).map(([vendorId, groupItems]) => {
    const subtotal = groupItems.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
    const discountTotal = groupItems.reduce(
      (sum, i) => sum + (i.basePrice - i.unitPrice) * i.quantity,
      0
    );
    return {
      vendorId,
      vendorName: getVendorById(vendorId)?.name ?? 'Unknown Vendor',
      items: groupItems,
      subtotal: Math.round(subtotal * 100) / 100,
      discountTotal: Math.round(discountTotal * 100) / 100,
    };
  });
}

export function calculateCartSummary(items: CartItem[]): CartSummary {
  const subtotal = items.reduce((sum, i) => sum + i.basePrice * i.quantity, 0);
  const productDiscountTotal = items.reduce(
    (sum, i) => sum + (i.basePrice - i.unitPrice) * i.quantity,
    0
  );
  const afterProductDiscounts = subtotal - productDiscountTotal;
  const cartDiscount = getApplicableCartDiscount(afterProductDiscounts);
  const cartDiscountAmount = calculateCartDiscountAmount(afterProductDiscounts, cartDiscount);
  const grandTotal = Math.round((afterProductDiscounts - cartDiscountAmount) * 100) / 100;
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    productDiscountTotal: Math.round(productDiscountTotal * 100) / 100,
    cartDiscountAmount: Math.round(cartDiscountAmount * 100) / 100,
    cartDiscountLabel: cartDiscount?.description ?? null,
    grandTotal: Math.max(0, grandTotal),
    itemCount,
  };
}
