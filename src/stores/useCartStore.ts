import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem, CartWarning } from '../types';
import * as cartApi from '../mock/api';
import { setCart as setMockCart } from '../mock/store';

interface CartState {
  items: CartItem[];
  warnings: CartWarning[];
  isLoading: boolean;
  error: string | null;
  addItem: (productId: string, quantity: number) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  refreshPrices: () => Promise<void>;
  clearCart: () => Promise<void>;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      warnings: [],
      isLoading: false,
      error: null,

      addItem: async (productId, quantity) => {
        set({ isLoading: true, error: null });
        try {
          const items = await cartApi.addToCart(productId, quantity);
          set({ items, isLoading: false });
        } catch (e: any) {
          set({ error: e.message, isLoading: false });
          throw e;
        }
      },

      removeItem: async (productId) => {
        set({ isLoading: true, error: null });
        try {
          const items = await cartApi.removeFromCart(productId);
          set({ items, isLoading: false });
        } catch (e: any) {
          set({ error: e.message, isLoading: false });
        }
      },

      updateQuantity: async (productId, quantity) => {
        set({ isLoading: true, error: null });
        try {
          const items = await cartApi.updateCartItemQuantity(productId, quantity);
          set({ items, isLoading: false });
        } catch (e: any) {
          set({ error: e.message, isLoading: false });
        }
      },

      refreshPrices: async () => {
        try {
          const { items, warnings } = await cartApi.refreshCart();
          set({ items, warnings });
        } catch (e: any) {
          set({ error: e.message });
        }
      },

      clearCart: async () => {
        await cartApi.clearCart();
        set({ items: [], warnings: [] });
      },
    }),
    {
      name: '@ourmall_cart_store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ items: state.items }),
      onRehydrateStorage: () => (state) => {
        if (state?.items) {
          setMockCart([...state.items]);
        }
      },
    },
  ),
);
