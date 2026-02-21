/**
 * TASK 1: TypeScript Interfaces (15 points)
 * 
 * Complete all the interfaces and types below.
 * DO NOT use 'any' type - you will lose points!
 */

// =============================================================================
// TODO 1.1: ProductCategory Type (2 points)
// Define a union type with: 'electronics' | 'clothing' | 'home' | 'sports' | 'books'
// =============================================================================
export type ProductCategory = 'electronics'; // TODO: Add remaining categories

// =============================================================================
// TODO 1.2: Product Interface (4 points)
// Define all required properties for a product
// =============================================================================
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  // TODO: Add these properties:
  // - originalPrice (optional number, for sale items)
  // - imageUrl (string)
  // - category (ProductCategory)
  // - rating (number, 1-5)
  // - reviewCount (number)
  // - inStock (boolean)
  // - tags (string array)
}

// =============================================================================
// TODO 1.3: FilterOptions Interface (4 points)
// Define the shape of filter options
// =============================================================================
export interface FilterOptions {
  searchQuery: string;
  // TODO: Add these properties:
  // - category (ProductCategory | 'all')
  // - minPrice (number)
  // - maxPrice (number)
  // - inStockOnly (boolean)
  // - minRating (number)
}

// =============================================================================
// TODO 1.4: SortOption Type (3 points)
// Define sort options and the hook return type
// =============================================================================
export type SortOption = 'price-asc'; // TODO: Add 'price-desc' | 'rating' | 'name'

export interface UseProductFilterReturn {
  filteredProducts: Product[];
  filters: FilterOptions;
  sortBy: SortOption;
  // TODO: Add these function signatures:
  // - setFilters: (filters: Partial<FilterOptions>) => void
  // - setSortBy: (sort: SortOption) => void
  // - resetFilters: () => void
  // - resultCount: number
}
