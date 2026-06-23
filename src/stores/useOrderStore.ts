import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Order } from '../types';
import * as orderApi from '../mock/api';
import { useCartStore } from './useCartStore';

interface OrderState {
  orders: Order[];
  currentOrder: Order | null;
  isLoading: boolean;
  error: string | null;
  createOrder: () => Promise<Order>;
  fetchOrders: () => Promise<void>;
  fetchOrderById: (id: string) => Promise<void>;
  cancelOrder: (orderId: string) => Promise<void>;
  cancelItem: (orderId: string, subOrderId: string, itemId: string) => Promise<void>;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orders: [],
      currentOrder: null,
      isLoading: false,
      error: null,

      createOrder: async () => {
        set({ isLoading: true, error: null });
        try {
          const order = await orderApi.createOrder();
          useCartStore.getState().clearCart();
          set((s) => ({
            orders: [order, ...s.orders],
            currentOrder: order,
            isLoading: false,
          }));
          return order;
        } catch (e: any) {
          set({ error: e.message, isLoading: false });
          throw e;
        }
      },

      fetchOrders: async () => {
        set({ isLoading: true, error: null });
        try {
          const orders = await orderApi.fetchOrders();
          set({ orders, isLoading: false });
        } catch (e: any) {
          set({ error: e.message, isLoading: false });
        }
      },

      fetchOrderById: async (id) => {
        set({ isLoading: true, error: null });
        try {
          const order = await orderApi.fetchOrderById(id);
          set({ currentOrder: order, isLoading: false });
        } catch (e: any) {
          set({ error: e.message, isLoading: false });
        }
      },

      cancelOrder: async (orderId) => {
        set({ isLoading: true, error: null });
        try {
          const updated = await orderApi.cancelFullOrder(orderId);
          set((s) => ({
            orders: s.orders.map(o => (o.id === orderId ? updated : o)),
            currentOrder: s.currentOrder?.id === orderId ? updated : s.currentOrder,
            isLoading: false,
          }));
        } catch (e: any) {
          set({ error: e.message, isLoading: false });
          throw e;
        }
      },

      cancelItem: async (orderId, subOrderId, itemId) => {
        set({ isLoading: true, error: null });
        try {
          const updated = await orderApi.cancelOrderItem(orderId, subOrderId, itemId);
          set((s) => ({
            orders: s.orders.map(o => (o.id === orderId ? updated : o)),
            currentOrder: s.currentOrder?.id === orderId ? updated : s.currentOrder,
            isLoading: false,
          }));
        } catch (e: any) {
          set({ error: e.message, isLoading: false });
          throw e;
        }
      },
    }),
    {
      name: '@ourmall_order_store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ orders: state.orders }),
    },
  ),
);
