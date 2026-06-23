import { create } from 'zustand';
import { ProductFilters } from '../types';
import { debounce } from '../utils/formatters';

interface FilterState extends ProductFilters {
  searchInput: string;
  setSearch: (search: string) => void;
  setCategory: (categoryId: string | undefined) => void;
  setPriceRange: (min?: number, max?: number) => void;
  toggleStockFilter: () => void;
  resetFilters: () => void;
}

const debouncedSetSearch = debounce((set: (state: Partial<FilterState>) => void, search: string) => {
  set({ search: search || undefined });
}, 600);

export const useFilterStore = create<FilterState>((set) => ({
  search: undefined,
  searchInput: '',
  categoryId: undefined,
  minPrice: undefined,
  maxPrice: undefined,
  inStockOnly: false,

  setSearch: (search) => {
    set({ searchInput: search });
    debouncedSetSearch(set, search);
  },
  setCategory: (categoryId) => set({ categoryId }),
  setPriceRange: (minPrice, maxPrice) => set({ minPrice, maxPrice }),
  toggleStockFilter: () => set((s) => ({ inStockOnly: !s.inStockOnly })),
  resetFilters: () =>
    set({ search: undefined, categoryId: undefined, minPrice: undefined, maxPrice: undefined, inStockOnly: false }),
}));
