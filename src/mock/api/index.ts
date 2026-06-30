import { CartItem, CartWarning, ProductFilters, ProductWithVendor, PaginatedResponse, Order, SubOrder, OrderItem, OrderItemStatus } from '../../types';
import { getCart, setCart, getProducts, getProductById, getVendorById, getCategoryById, getOrders, addOrder, updateOrder, updateProductStock } from '../store';
import { calculateDiscountedPrice, isOfferActive, calculateCartSummary, groupCartByVendor, getApplicableCartDiscount, calculateCartDiscountAmount } from '../../utils/pricing';

// ── helpers ──

function delay(min = 200, max = 500): Promise<void> {
  const ms = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise(resolve => setTimeout(resolve, ms));
}

function maybeError(rate = 0.05): void {
  if (Math.random() < rate) {
    throw new Error('Network error: Please try again');
  }
}

function paginate<T>(items: T[], page: number, pageSize: number): PaginatedResponse<T> {
  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return {
    items: items.slice(start, end),
    page,
    pageSize,
    totalItems,
    totalPages,
    hasMore: page < totalPages,
  };
}

// ── product api ──

function enrichProduct(p: ReturnType<typeof getProducts>[number]): ProductWithVendor {
  return {
    ...p,
    vendor: getVendorById(p.vendorId)!,
    category: getCategoryById(p.categoryId)!,
  };
}

export async function fetchProducts(
  filters: ProductFilters = {},
  page = 1,
  pageSize = 10,
): Promise<PaginatedResponse<ProductWithVendor>> {
  await delay(300, 600);
  maybeError(0.05);

  let items = getProducts();

  if (filters.search) {
    const q = filters.search.toLowerCase();
    items = items.filter(
      p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q),
    );
  }

  if (filters.categoryId) {
    items = items.filter(p => p.categoryId === filters.categoryId);
  }

  if (filters.inStockOnly) {
    items = items.filter(p => p.stock > 0);
  }

  if (filters.minPrice !== undefined) {
    items = items.filter(p => {
      const price = calculateDiscountedPrice(p.basePrice, isOfferActive(p.discount) ? p.discount : null);
      return price >= filters.minPrice!;
    });
  }

  if (filters.maxPrice !== undefined) {
    items = items.filter(p => {
      const price = calculateDiscountedPrice(p.basePrice, isOfferActive(p.discount) ? p.discount : null);
      return price <= filters.maxPrice!;
    });
  }

  const enriched = items.map(enrichProduct);
  return paginate(enriched, page, pageSize);
}

export async function fetchProductById(id: string): Promise<ProductWithVendor | null> {
  await delay(150, 300);
  maybeError(0.03);
  const p = getProductById(id);
  if (!p) return null;
  return enrichProduct(p);
}

// ── cart api ──

export async function addToCart(productId: string, quantity: number): Promise<CartItem[]> {
  await delay(150, 300);
  maybeError(0.03);

  const product = getProductById(productId);
  if (!product) throw new Error('Product not found');
  if (product.stock <= 0) throw new Error('Product is out of stock');

  const cart = getCart();
  const existing = cart.find(i => i.productId === productId);
  const currentQty = existing ? existing.quantity : 0;
  const requestedQty = currentQty + quantity;
  const finalQty = Math.min(requestedQty, product.stock);

  if (finalQty <= 0) throw new Error('Cannot add to cart: insufficient stock');

  const effectivePrice = calculateDiscountedPrice(
    product.basePrice,
    isOfferActive(product.discount) ? product.discount : null,
  );

  if (existing) {
    existing.quantity = finalQty;
    existing.unitPrice = effectivePrice;
    existing.discount = isOfferActive(product.discount) ? product.discount : null;
  } else {
    cart.push({
      productId: product.id,
      vendorId: product.vendorId,
      name: product.name,
      imageUrl: product.imageUrl,
      quantity: finalQty,
      unitPrice: effectivePrice,
      basePrice: product.basePrice,
      discount: isOfferActive(product.discount) ? product.discount : null,
      addedAt: Date.now(),
    });
  }

  setCart([...cart]);
  return getCart();
}

export async function updateCartItemQuantity(productId: string, quantity: number): Promise<CartItem[]> {
  await delay(100, 200);

  const cart = getCart();
  const item = cart.find(i => i.productId === productId);
  if (!item) throw new Error('Item not in cart');

  if (quantity <= 0) {
    return removeFromCart(productId);
  }

  const product = getProductById(productId);
  if (!product) throw new Error('Product no longer exists');

  item.quantity = Math.min(quantity, product.stock);
  setCart([...cart]);
  return getCart();
}

export async function removeFromCart(productId: string): Promise<CartItem[]> {
  await delay(100, 150);
  const cart = getCart().filter(i => i.productId !== productId);
  setCart(cart);
  return cart;
}

export async function refreshCart(): Promise<{ items: CartItem[]; warnings: CartWarning[] }> {
  await delay(100, 200);

  const cart = getCart();
  const warnings: CartWarning[] = [];
  const updatedCart: CartItem[] = [];

  for (const item of cart) {
    const product = getProductById(item.productId);
    if (!product) {
      warnings.push({
        productId: item.productId,
        type: 'out_of_stock',
        message: `${item.name} is no longer available`,
      });
      continue;
    }

    if (product.stock <= 0) {
      warnings.push({
        productId: item.productId,
        type: 'out_of_stock',
        message: `${item.name} is now out of stock`,
      });
      continue;
    }

    const newPrice = calculateDiscountedPrice(
      product.basePrice,
      isOfferActive(product.discount) ? product.discount : null,
    );
    const offerExpired = item.discount && !isOfferActive(product.discount);

    if (offerExpired) {
      warnings.push({
        productId: item.productId,
        type: 'offer_expired',
        message: `Offer expired on ${item.name} - price updated`,
      });
    } else if (Math.abs(newPrice - item.unitPrice) > 0.01) {
      warnings.push({
        productId: item.productId,
        type: 'price_changed',
        message: `Price changed for ${item.name}`,
      });
    }

    let qty = item.quantity;
    if (qty > product.stock) {
      qty = product.stock;
      warnings.push({
        productId: item.productId,
        type: 'stock_reduced',
        message: `Only ${product.stock} left for ${item.name}`,
      });
    }

    updatedCart.push({
      ...item,
      quantity: qty,
      unitPrice: newPrice,
      basePrice: product.basePrice,
      discount: isOfferActive(product.discount) ? product.discount : null,
    });
  }

  setCart(updatedCart);
  return { items: updatedCart, warnings };
}

export async function clearCart(): Promise<void> {
  setCart([]);
}

// ── order api ──

function getNextOrderCounter(): number {
  const orders = getOrders();
  if (orders.length === 0) return 1;
  const maxNum = Math.max(...orders.map(o => {
    const match = o.id.match(/ORD-(\d+)/);
    return match ? parseInt(match[1], 10) : 0;
  }));
  return maxNum + 1;
}

export async function createOrder(): Promise<Order> {
  await delay(500, 800);
  maybeError(0.05);

  const { items, warnings } = await refreshCart();
  if (items.length === 0) throw new Error('Cart is empty');

  const stockErrors = warnings.filter(w => w.type === 'out_of_stock');
  if (stockErrors.length > 0) {
    throw new Error(`Some items are unavailable: ${stockErrors.map(w => w.message).join(', ')}`);
  }

  for (const item of items) {
    const product = getProductById(item.productId);
    if (!product || product.stock < item.quantity) {
      throw new Error(`Insufficient stock for ${item.name}`);
    }
  }

  const summary = calculateCartSummary(items);
  const vendorGroups = groupCartByVendor(items);
  const orderId = `ORD-${String(getNextOrderCounter()).padStart(4, '0')}`;

  const afterProductDiscounts = summary.subtotal - summary.productDiscountTotal;
  const cartDiscount = getApplicableCartDiscount(afterProductDiscounts);
  const totalCartDiscount = calculateCartDiscountAmount(afterProductDiscounts, cartDiscount);

  const subOrders: SubOrder[] = vendorGroups.map((group, idx) => {
    const subOrderItems: OrderItem[] = group.items.map((item, itemIdx) => {
      const lineDiscount = (item.basePrice - item.unitPrice) * item.quantity;
      return {
        id: `${orderId}-I${idx}-${itemIdx}`,
        productId: item.productId,
        productName: item.name,
        imageUrl: item.imageUrl,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        discount: Math.round(lineDiscount * 100) / 100,
        total: Math.round(item.unitPrice * item.quantity * 100) / 100,
        paidAmount: Math.round(item.unitPrice * item.quantity * 100) / 100,
        status: 'pending' as OrderItemStatus,
      };
    });

    const subTotal = subOrderItems.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    const subDiscount = subOrderItems.reduce((s, i) => s + i.discount, 0);

    return {
      id: `${orderId}-V-${group.vendorId}`,
      vendorId: group.vendorId,
      vendorName: group.vendorName,
      items: subOrderItems,
      subtotal: Math.round(subTotal * 100) / 100,
      discountTotal: Math.round(subDiscount * 100) / 100,
      total: Math.round(subTotal * 100) / 100,
    };
  });

  if (totalCartDiscount > 0) {
    const totalBeforeCartDiscount = subOrders.reduce((s, so) => s + so.total, 0);
    for (const subOrder of subOrders) {
      const soWeight = subOrder.total / totalBeforeCartDiscount;
      const soPortion = Math.round(totalCartDiscount * soWeight * 100) / 100;
      subOrder.total = Math.round((subOrder.total - soPortion) * 100) / 100;

      // distribute cart discount to each item's paidAmount
      const itemsTotal = subOrder.items.reduce((s, i) => s + i.total, 0);
      for (const item of subOrder.items) {
        const itemWeight = itemsTotal > 0 ? item.total / itemsTotal : 0;
        const itemPortion = Math.round(soPortion * itemWeight * 100) / 100;
        item.paidAmount = Math.round((item.total - itemPortion) * 100) / 100;
      }
    }
  }

  for (const item of items) {
    const product = getProductById(item.productId);
    if (product) {
      updateProductStock(product.id, product.stock - item.quantity);
    }
  }

  const order: Order = {
    id: orderId,
    subOrders,
    subtotal: summary.subtotal,
    totalDiscount: summary.productDiscountTotal,
    cartDiscount: totalCartDiscount,
    grandTotal: summary.grandTotal,
    refundedAmount: 0,
    status: 'active',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  addOrder(order);
  await clearCart();

  return order;
}

export async function fetchOrders(): Promise<Order[]> {
  await delay(200, 400);
  return [...getOrders()].reverse();
}

export async function fetchOrderById(id: string): Promise<Order | null> {
  await delay(150, 300);
  return getOrders().find(o => o.id === id) ?? null;
}

export async function cancelOrderItem(
  orderId: string,
  subOrderId: string,
  itemId: string,
): Promise<Order> {
  await delay(300, 500);
  maybeError(0.03);

  let result: Order | null = null;

  updateOrder(orderId, (order) => {
    const subOrder = order.subOrders.find(so => so.id === subOrderId);
    if (!subOrder) throw new Error('Sub-order not found');

    const item = subOrder.items.find(i => i.id === itemId);
    if (!item) throw new Error('Item not found');

    if (item.status === 'shipped' || item.status === 'delivered' || item.status === 'cancelled') {
      throw new Error(`Cannot cancel item in ${item.status} status`);
    }

    item.status = 'cancelled';
    item.cancelledAt = Date.now();
    item.refundAmount = item.paidAmount ?? item.total;

    const product = getProductById(item.productId);
    if (product) {
      updateProductStock(product.id, product.stock + item.quantity);
    }

    const activeItems = subOrder.items.filter(i => i.status !== 'cancelled');
    subOrder.total = Math.round(
      activeItems.reduce((s, i) => s + (i.paidAmount ?? i.total), 0) * 100
    ) / 100;

    order.refundedAmount = Math.round(
      order.subOrders
        .flatMap(so => so.items)
        .filter(i => i.status === 'cancelled')
        .reduce((s, i) => s + (i.refundAmount ?? 0), 0) * 100
    ) / 100;

    const allItems = order.subOrders.flatMap(so => so.items);
    const allCancelled = allItems.every(i => i.status === 'cancelled');
    const someCancelled = allItems.some(i => i.status === 'cancelled');

    if (allCancelled) {
      order.status = 'fully_cancelled';
    } else if (someCancelled) {
      order.status = 'partially_cancelled';
    }

    order.updatedAt = Date.now();
    result = { ...order };
  });

  if (!result) throw new Error('Order not found');
  return result;
}

export async function cancelFullOrder(orderId: string): Promise<Order> {
  await delay(400, 600);
  maybeError(0.03);

  let result: Order | null = null;

  updateOrder(orderId, (order) => {
    for (const subOrder of order.subOrders) {
      for (const item of subOrder.items) {
        if (item.status === 'pending' || item.status === 'confirmed') {
          item.status = 'cancelled';
          item.cancelledAt = Date.now();
          item.refundAmount = item.paidAmount ?? item.total;

          const product = getProductById(item.productId);
          if (product) {
            updateProductStock(product.id, product.stock + item.quantity);
          }
        }
      }
      const activeItems = subOrder.items.filter(i => i.status !== 'cancelled');
      subOrder.total = Math.round(
        activeItems.reduce((s, i) => s + (i.paidAmount ?? i.total), 0) * 100
      ) / 100;
    }

    const allItems = order.subOrders.flatMap(so => so.items);
    const allCancelled = allItems.every(i => i.status === 'cancelled');

    order.refundedAmount = Math.round(
      allItems
        .filter(i => i.status === 'cancelled')
        .reduce((s, i) => s + (i.refundAmount ?? 0), 0) * 100
    ) / 100;

    order.status = allCancelled ? 'fully_cancelled' : 'partially_cancelled';
    order.updatedAt = Date.now();
    result = { ...order };
  });

  if (!result) throw new Error('Order not found');
  return result;
}
