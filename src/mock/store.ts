import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product, Vendor, Category, CartItem, Order } from '../types';
import seedData from './db.json';

// ── Database ──

interface Database {
  vendors: Vendor[];
  categories: Category[];
  products: Product[];
  cart: CartItem[];
  orders: Order[];
}

function applyDiscountExpiry(products: any[]): Product[] {
  const now = Date.now();
  const hours = (h: number) => h * 60 * 60 * 1000;
  const minutes = (m: number) => m * 60 * 1000;

  const expiryTimes = [
    minutes(1), minutes(45), null, hours(5), minutes(1.5),
    minutes(2), null, minutes(1), null, hours(4),
    hours(6), null, minutes(90), hours(8), null,
    hours(10), minutes(1.5), null, minutes(120), hours(12),
    hours(3), null, hours(7), minutes(90), null,
    hours(4), hours(2), null, hours(6), hours(10),
    null, minutes(120), hours(5), hours(3), null,
    hours(8), hours(2), null, minutes(60), hours(9),
  ];

  return products.map((p, i) => ({
    ...p,
    createdAt: now - hours(Math.floor(Math.random() * 200)),
    discount: p.discount
      ? { ...p.discount, expiresAt: now + (expiryTimes[i] ?? hours(1)) }
      : null,
  }));
}

const db: Database = {
  vendors: seedData.vendors as Vendor[],
  categories: seedData.categories as Category[],
  products: applyDiscountExpiry(seedData.products),
  cart: [],
  orders: [],
};

// ── Persistence (cart & orders only) ──

const STORAGE_KEYS = {
  cart: '@ourmall_cart',
  orders: '@ourmall_orders',
  stock: '@ourmall_stock',
};

async function persistCart() {
  try { await AsyncStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(db.cart)); } catch {}
}

async function persistOrders() {
  try { await AsyncStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(db.orders)); } catch {}
}

async function persistStock() {
  const stockMap = db.products.map(p => ({ id: p.id, stock: p.stock }));
  try { await AsyncStorage.setItem(STORAGE_KEYS.stock, JSON.stringify(stockMap)); } catch {}
}

// ── Init ──

export async function restoreDb(): Promise<void> {
  const freshProducts = applyDiscountExpiry(seedData.products);

  try {
    const [cartJson, ordersJson, stockJson] = await Promise.all([
      AsyncStorage.getItem(STORAGE_KEYS.cart),
      AsyncStorage.getItem(STORAGE_KEYS.orders),
      AsyncStorage.getItem(STORAGE_KEYS.stock),
    ]);

    db.cart = cartJson ? JSON.parse(cartJson) : [];
    db.orders = ordersJson ? JSON.parse(ordersJson) : [];

    if (stockJson) {
      const stockMap = new Map(JSON.parse(stockJson).map((s: any) => [s.id, s.stock]));
      db.products = freshProducts.map(p => ({
        ...p,
        stock: stockMap.has(p.id) ? (stockMap.get(p.id) as number) : p.stock,
      }));
    } else {
      db.products = freshProducts;
    }
  } catch {
    db.products = freshProducts;
  }
}

// ── Reads ──

export const getProducts = () => db.products;
export const getCart = () => db.cart;
export const getOrders = () => db.orders;
export const getVendorById = (id: string) => db.vendors.find(v => v.id === id);
export const getCategoryById = (id: string) => db.categories.find(c => c.id === id);
export const getProductById = (id: string) => db.products.find(p => p.id === id);

// ── Writes ──

export const setCart = (items: CartItem[]) => {
  db.cart = items;
  persistCart();
};

export const addOrder = (order: Order) => {
  db.orders.push(order);
  persistOrders();
};

export const updateOrder = (orderId: string, updater: (order: Order) => void) => {
  const order = db.orders.find(o => o.id === orderId);
  if (order) {
    updater(order);
    persistOrders();
  }
};

export const updateProductStock = (productId: string, newStock: number) => {
  const product = db.products.find(p => p.id === productId);
  if (product) {
    product.stock = Math.max(0, newStock);
    persistStock();
  }
};

// ── Exports ──

export const vendors = db.vendors;
export const categories = db.categories;
