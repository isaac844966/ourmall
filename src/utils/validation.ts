import { CartItem } from '../types';
import { getProductById } from '../mock/store';
import { isOfferActive, calculateDiscountedPrice } from './pricing';

export interface ValidationIssue {
  productId: string;
  type: 'out_of_stock' | 'insufficient_stock' | 'price_changed' | 'offer_expired';
  message: string;
}

export function validateCartForCheckout(items: CartItem[]): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  for (const item of items) {
    const product = getProductById(item.productId);

    if (!product) {
      issues.push({
        productId: item.productId,
        type: 'out_of_stock',
        message: `${item.name} is no longer available`,
      });
      continue;
    }

    if (product.stock <= 0) {
      issues.push({
        productId: item.productId,
        type: 'out_of_stock',
        message: `${item.name} is out of stock`,
      });
      continue;
    }

    if (product.stock < item.quantity) {
      issues.push({
        productId: item.productId,
        type: 'insufficient_stock',
        message: `Only ${product.stock} units available for ${item.name}`,
      });
    }

    const currentPrice = calculateDiscountedPrice(
      product.basePrice,
      isOfferActive(product.discount) ? product.discount : null,
    );
    if (Math.abs(currentPrice - item.unitPrice) > 0.01) {
      issues.push({
        productId: item.productId,
        type: 'price_changed',
        message: `Price changed for ${item.name}`,
      });
    }
  }

  return issues;
}
