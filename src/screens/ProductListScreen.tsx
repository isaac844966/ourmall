import React, { useCallback } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ProductWithVendor } from "../types";
import { useProductList } from "../hooks/useProductList";
import { spacing, commonStyles } from "../theme";
import { ProductCard } from "../components/product/ProductCard";
import { FilterBar } from "../components/product/FilterBar";
import { ProductListSkeleton } from "../components/product/ProductCardSkeleton";
import { ErrorState } from "../components/common/ErrorState";
import { EmptyState } from "../components/common/EmptyState";
import { RootStackParamList } from "../navigation/RootNavigator";

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function ProductListScreen() {
  const navigation = useNavigation<Nav>();
  const {
    products,
    loading,
    loadingMore,
    refreshing,
    error,
    handleRefresh,
    handleLoadMore,
    handleOfferExpire,
    loadProducts,
  } = useProductList();

  const renderItem = useCallback(
    ({ item }: { item: ProductWithVendor }) => (
      <ProductCard
        product={item}
        onPress={() =>
          navigation.navigate("ProductDetail", { productId: item.id })
        }
        onOfferExpire={handleOfferExpire}
      />
    ),
    [navigation, handleOfferExpire]
  );

  const renderFooter = () => {
    if (!loadingMore) return null;
    return <ProductListSkeleton />;
  };

  return (
    <View style={styles.container}>
      <FilterBar />
      {loading && products.length === 0 ? (
        <ProductListSkeleton />
      ) : error && products.length === 0 ? (
        <ErrorState message={error} onRetry={() => loadProducts(1, true)} />
      ) : (
        <FlatList
          data={products}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.3}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          ListFooterComponent={renderFooter}
          removeClippedSubviews
          maxToRenderPerBatch={4}
          windowSize={3}
          initialNumToRender={4}
          updateCellsBatchingPeriod={100}
          ListEmptyComponent={
            <EmptyState
              icon="search-outline"
              title="No products found"
              subtitle="Try adjusting your filters"
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: commonStyles.screenContainer,
  list: {
    paddingTop: spacing.md,
    paddingBottom: spacing.xxxl,
  },
});
