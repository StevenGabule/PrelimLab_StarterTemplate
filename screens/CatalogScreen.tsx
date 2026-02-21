/**
 * TASK 4: Integration & Demo Screen (25 points)
 * 
 * Integrate all components and demonstrate their functionality.
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  Switch,
  Alert,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Product, ProductCategory, SortOption } from '../types';
import { useProductFilter } from '../hooks/useProductFilter';
import { ProductCard } from '../components/ProductCard';
import { mockProducts } from '../data/mockProducts';

// =============================================================================
// Categories for filter buttons
// =============================================================================
const CATEGORIES: Array<ProductCategory | 'all'> = [
  'all',
  'electronics',
  'clothing',
  'home',
  'sports',
  'books',
];

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: 'name', label: 'Name A-Z' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

// =============================================================================
// TODO: Implement the CatalogScreen component
// =============================================================================
export const CatalogScreen: React.FC = () => {
  // TODO 4.4: Track favorites state (2 points)
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  // TODO: Use the useProductFilter hook with mockProducts
  const {
    filteredProducts,
    filters,
    sortBy,
    setFilters,
    setSortBy,
    resetFilters,
    resultCount,
  } = useProductFilter(mockProducts);

  // TODO 4.4: Handle Add to Cart (2 points)
  const handleAddToCart = (product: Product): void => {
    // TODO: Show Alert with product name
    Alert.alert('Added to Cart', `${product.name} has been added to your cart!`);
  };

  // TODO 4.4: Handle Toggle Favorite (2 points)
  const handleToggleFavorite = (product: Product): void => {
    // TODO: Toggle the product in favorites set
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(product.id)) {
        next.delete(product.id);
      } else {
        next.add(product.id);
      }
      return next;
    });
  };

  // Check if a product is favorited
  const isFavorite = (productId: string): boolean => {
    return favorites.has(productId);
  };

  // TODO 4.3: Render individual product card (3 points)
  const renderProduct = ({ item }: { item: Product }) => {
    return (
      // TODO: Use ProductCard with all sub-components
      // <ProductCard
      //   product={item}
      //   onAddToCart={handleAddToCart}
      //   onToggleFavorite={handleToggleFavorite}
      //   isFavorite={isFavorite(item.id)}
      // >
      //   <ProductCard.Image showSaleBadge />
      //   <ProductCard.Info showRating showCategory />
      //   <ProductCard.Price showDiscount />
      //   <ProductCard.Actions />
      // </ProductCard>
      <View style={styles.placeholderCard}>
        <Text>TODO: Implement ProductCard for {item.name}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.header}>Product Catalog</Text>

      {/* TODO 4.2: Search Input (2 points) */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          // TODO: Connect to filters.searchQuery
          // value={filters.searchQuery}
          // onChangeText={(text) => setFilters({ searchQuery: text })}
        />
      </View>

      {/* TODO 4.2: Category Filter Buttons (2 points) */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
      >
        {CATEGORIES.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              // TODO: Add active style when category matches filters.category
            ]}
            // TODO: onPress={() => setFilters({ category })}
          >
            <Text style={styles.categoryButtonText}>
              {category === 'all' ? 'All' : category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* TODO 4.2: Filters Row (2 points) */}
      <View style={styles.filtersRow}>
        {/* In Stock Toggle */}
        <View style={styles.toggleContainer}>
          <Text style={styles.toggleLabel}>In Stock Only</Text>
          <Switch
            // TODO: Connect to filters.inStockOnly
            // value={filters.inStockOnly}
            // onValueChange={(value) => setFilters({ inStockOnly: value })}
          />
        </View>

        {/* TODO 4.2: Sort Picker (2 points) */}
        {/* You can use TouchableOpacity buttons or a Picker component */}
      </View>

      {/* Result Count */}
      <Text style={styles.resultCount}>
        Showing {resultCount} of {mockProducts.length} products
      </Text>

      {/* TODO 4.3: Product List (4 points) */}
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

// =============================================================================
// Styles (provided)
// =============================================================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    padding: 16,
    paddingTop: 8,
    color: '#333',
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  categoryScroll: {
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 20,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  categoryButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  categoryButtonText: {
    fontSize: 14,
    color: '#333',
    textTransform: 'capitalize',
  },
  categoryButtonTextActive: {
    color: '#fff',
  },
  filtersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleLabel: {
    marginRight: 8,
    fontSize: 14,
    color: '#666',
  },
  resultCount: {
    paddingHorizontal: 16,
    marginBottom: 8,
    fontSize: 14,
    color: '#666',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  placeholderCard: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
});
