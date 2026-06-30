// ── Product ──

export interface Vendor {
  id: string;
  name: string;
  rating: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Discount {
  type: 'percentage' | 'fixed';
  value: number;
  expiresAt: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  basePrice: number;
  discount: Discount | null;
  vendorId: string;
  categoryId: string;
  stock: number;
  createdAt: number;
}

export interface ProductWithVendor extends Product {
  vendor: Vendor;
  category: Category;
}

export interface ProductFilters {
  search?: string;
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
}

// ── Cart ──

export interface CartItem {
  productId: string;
  vendorId: string;
  name: string;
  imageUrl: string;
  quantity: number;
  unitPrice: number;
  basePrice: number;
  discount: Discount | null;
  addedAt: number;
}

export interface CartVendorGroup {
  vendorId: string;
  vendorName: string;
  items: CartItem[];
  subtotal: number;
  discountTotal: number;
}

export interface CartDiscount {
  id: string;
  type: 'percentage' | 'fixed';
  value: number;
  minCartTotal: number;
  description: string;
}

export interface CartWarning {
  productId: string;
  type: 'price_changed' | 'offer_expired' | 'stock_reduced' | 'out_of_stock';
  message: string;
}

export interface CartSummary {
  subtotal: number;
  productDiscountTotal: number;
  cartDiscountAmount: number;
  cartDiscountLabel: string | null;
  grandTotal: number;
  itemCount: number;
}

// ── Order ──

export type OrderItemStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';

export type OrderStatus = 'active' | 'partially_cancelled' | 'fully_cancelled' | 'completed';

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  imageUrl: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  total: number;
  paidAmount: number;
  status: OrderItemStatus;
  cancelledAt?: number;
  refundAmount?: number;
}

export interface SubOrder {
  id: string;
  vendorId: string;
  vendorName: string;
  items: OrderItem[];
  subtotal: number;
  discountTotal: number;
  total: number;
}

export interface Order {
  id: string;
  subOrders: SubOrder[];
  subtotal: number;
  totalDiscount: number;
  cartDiscount: number;
  grandTotal: number;
  refundedAmount: number;
  status: OrderStatus;
  createdAt: number;
  updatedAt: number;
}

// ── API ──

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasMore: boolean;
}
