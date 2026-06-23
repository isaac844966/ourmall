import { useState, useCallback, useEffect } from 'react';
import { ProductWithVendor } from '../types';
import { fetchProducts } from '../mock/api';
import { useFilterStore } from '../stores/useFilterStore';

export function useProductList() {
  const filters = useFilterStore();
  const [products, setProducts] = useState<ProductWithVendor[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = useCallback(
    async (pageNum: number, reset: boolean) => {
      if (reset) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }
      setError(null);
      try {
        const result = await fetchProducts(
          {
            search: filters.search,
            categoryId: filters.categoryId,
            minPrice: filters.minPrice,
            maxPrice: filters.maxPrice,
            inStockOnly: filters.inStockOnly,
          },
          pageNum,
          10,
        );
        setProducts((prev) => {
          if (reset) return result.items;
          const existingIds = new Set(prev.map((p) => p.id));
          const newItems = result.items.filter((p) => !existingIds.has(p.id));
          return [...prev, ...newItems];
        });
        setHasMore(result.hasMore);
        setPage(pageNum);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
        setLoadingMore(false);
        setRefreshing(false);
      }
    },
    [filters.search, filters.categoryId, filters.minPrice, filters.maxPrice, filters.inStockOnly],
  );

  useEffect(() => {
    setProducts([]);
    setPage(1);
    setHasMore(true);
    loadProducts(1, true);
  }, [filters.search, filters.categoryId, filters.minPrice, filters.maxPrice, filters.inStockOnly]);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    loadProducts(1, true);
  }, [loadProducts]);

  const handleLoadMore = useCallback(() => {
    if (hasMore && !loading && !loadingMore) {
      loadProducts(page + 1, false);
    }
  }, [hasMore, loading, loadingMore, page, loadProducts]);

  const handleOfferExpire = useCallback(() => {
    loadProducts(1, true);
  }, [loadProducts]);

  return {
    products,
    loading,
    loadingMore,
    refreshing,
    error,
    handleRefresh,
    handleLoadMore,
    handleOfferExpire,
    loadProducts,
  };
}
