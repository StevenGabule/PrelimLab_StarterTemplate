/**
 * TASK 2: Custom Hook - useProductFilter (25 points)
 * 
 * Implement the filtering and sorting logic for products.
 * 
 * Requirements:
 * - Filter by search query (matches name OR description, case-insensitive)
 * - Filter by category (skip if 'all')
 * - Filter by price range (minPrice to maxPrice)
 * - Filter by stock availability (if inStockOnly is true)
 * - Filter by minimum rating
 * - Sort by: price-asc, price-desc, rating, name
 * - Use useMemo for filtered results
 * - Use useCallback for setFilters, setSortBy, resetFilters
 */

import { useState, useMemo, useCallback } from 'react';
import { Product, FilterOptions, SortOption, UseProductFilterReturn } from '../types';

// =============================================================================
// TODO 2.1: Define default filter state (3 points)
// =============================================================================
const defaultFilters: FilterOptions = {
  searchQuery: '',
  // TODO: Add remaining default values
  // category: 'all',
  // minPrice: 0,
  // maxPrice: Infinity,
  // inStockOnly: false,
  // minRating: 0,
};

// =============================================================================
// TODO 2.2-2.5: Implement the hook (22 points)
// =============================================================================
export function useProductFilter(products: Product[]): UseProductFilterReturn {
  // TODO: Create state for filters and sortBy
  const [filters, setFiltersState] = useState<FilterOptions>(defaultFilters);
  const [sortBy, setSortByState] = useState<SortOption>('name');

  // TODO 2.3: Implement filtering logic (10 points)
  // Use useMemo to cache the filtered results
  const filteredProducts = useMemo(() => {
    let result = products;

    // TODO: Filter by search query
    // Hint: Check if product.name or product.description includes searchQuery (case-insensitive)

    // TODO: Filter by category
    // Hint: Skip this filter if category is 'all'

    // TODO: Filter by price range
    // Hint: product.price should be >= minPrice AND <= maxPrice

    // TODO: Filter by inStockOnly
    // Hint: Only apply if inStockOnly is true

    // TODO: Filter by minRating
    // Hint: product.rating should be >= minRating

    // TODO 2.4: Implement sorting logic (5 points)
    // Sort the filtered results based on sortBy value

    return result;
  }, [products, filters, sortBy]);

  // TODO 2.5: Implement memoized functions (4 points)
  const setFilters = useCallback((newFilters: Partial<FilterOptions>) => {
    // TODO: Merge new filters with existing filters
  }, []);

  const setSortBy = useCallback((sort: SortOption) => {
    // TODO: Update sort state
  }, []);

  const resetFilters = useCallback(() => {
    // TODO: Reset to default filters and sort
  }, []);

  // TODO: Return the hook values
  return {
    filteredProducts,
    filters,
    sortBy,
    setFilters,
    setSortBy,
    resetFilters,
    resultCount: filteredProducts.length,
  };
}
