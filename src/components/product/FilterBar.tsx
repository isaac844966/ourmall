import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  Modal,
} from 'react-native';
import { colors, spacing, borderRadius, fontSizes } from '../../theme';
import { useFilterStore } from '../../stores/useFilterStore';
import { categories } from '../../mock/store';
import { Button } from '../common/Button';
import { CustomInput } from '../common/CustomInput';
import { CustomText } from '../common/CustomText';

export function FilterBar() {
  const filters = useFilterStore();
  const [showFilters, setShowFilters] = useState(false);
  const [tempMinPrice, setTempMinPrice] = useState('');
  const [tempMaxPrice, setTempMaxPrice] = useState('');

  const activeFilterCount =
    (filters.categoryId ? 1 : 0) +
    (filters.minPrice !== undefined ? 1 : 0) +
    (filters.maxPrice !== undefined ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0);

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <CustomInput
          style={styles.searchInput}
          placeholder="Search products..."
          value={filters.searchInput}
          onChangeText={filters.setSearch}
        />
        <Pressable
          style={[styles.filterButton, activeFilterCount > 0 && styles.filterButtonActive]}
          onPress={() => setShowFilters(true)}
        >
          <CustomText variant="captionMedium" style={[styles.filterButtonText, activeFilterCount > 0 && { color: colors.white }]}>
            Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </CustomText>
        </Pressable>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
        <Pressable
          style={[styles.chip, !filters.categoryId && styles.chipActive]}
          onPress={() => filters.setCategory(undefined)}
        >
          <CustomText variant="captionMedium" style={[styles.chipText, !filters.categoryId && styles.chipTextActive]}>All</CustomText>
        </Pressable>
        {categories.map(cat => (
          <Pressable
            key={cat.id}
            style={[styles.chip, filters.categoryId === cat.id && styles.chipActive]}
            onPress={() => filters.setCategory(filters.categoryId === cat.id ? undefined : cat.id)}
          >
            <CustomText variant="captionMedium" style={[styles.chipText, filters.categoryId === cat.id && styles.chipTextActive]}>
              {cat.name}
            </CustomText>
          </Pressable>
        ))}
      </ScrollView>

      <Modal visible={showFilters} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <CustomText variant="h2" style={styles.modalTitle}>Filters</CustomText>

            <CustomText variant="captionMedium" style={styles.sectionLabel}>Price Range</CustomText>
            <View style={styles.priceRow}>
              <CustomInput
                style={styles.priceInput}
                placeholder="Min"
                keyboardType="numeric"
                value={tempMinPrice}
                onChangeText={setTempMinPrice}
              />
              <CustomText variant="body" style={styles.priceSep}>-</CustomText>
              <CustomInput
                style={styles.priceInput}
                placeholder="Max"
                keyboardType="numeric"
                value={tempMaxPrice}
                onChangeText={setTempMaxPrice}
              />
            </View>

            <Pressable style={styles.toggleRow} onPress={filters.toggleStockFilter}>
              <CustomText variant="bodyMedium" style={styles.toggleLabel}>In Stock Only</CustomText>
              <View style={[styles.toggle, filters.inStockOnly && styles.toggleActive]}>
                <View style={[styles.toggleKnob, filters.inStockOnly && styles.toggleKnobActive]} />
              </View>
            </Pressable>

            <View style={styles.modalButtons}>
              <Button
                title="Reset"
                variant="outline"
                size="sm"
                onPress={() => {
                  filters.resetFilters();
                  setTempMinPrice('');
                  setTempMaxPrice('');
                  setShowFilters(false);
                }}
              />
              <Button
                title="Apply"
                size="sm"
                onPress={() => {
                  filters.setPriceRange(
                    tempMinPrice ? Number(tempMinPrice) : undefined,
                    tempMaxPrice ? Number(tempMaxPrice) : undefined,
                  );
                  setShowFilters(false);
                }}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  searchInput: {
    flex: 1,
  },
  filterButton: {
    height: 40,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
  },
  filterButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterButtonText: {
    color: colors.textSecondary,
  },
  chips: {
    paddingHorizontal: spacing.lg,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background,
    marginRight: spacing.sm,
  },
  chipActive: {
    backgroundColor: colors.primary,
  },
  chipText: {
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: colors.white,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    padding: spacing.xxl,
    paddingBottom: 40,
  },
  modalTitle: {
    fontSize: fontSizes.title,
    color: colors.textPrimary,
    marginBottom: spacing.xl,
  },
  sectionLabel: {
    fontSize: fontSizes.base,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  priceInput: {
    flex: 1,
  },
  priceSep: {
    color: colors.textTertiary,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  toggleLabel: {
    color: colors.textPrimary,
  },
  toggle: {
    width: 48,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.border,
    padding: 2,
  },
  toggleActive: {
    backgroundColor: colors.primary,
  },
  toggleKnob: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  toggleKnobActive: {
    transform: [{ translateX: 20 }],
  },
  modalButtons: {
    flexDirection: 'row',
    gap: spacing.md,
    justifyContent: 'flex-end',
  },
});
