/**
 * TASK 3.1: ProductCard Context (5 points)
 * 
 * Create the context for sharing product data between compound components.
 */

import { createContext, useContext } from 'react';
import { Product } from '../../types';

// =============================================================================
// TODO: Define the context type (2 points)
// =============================================================================
export interface ProductCardContextType {
  product: Product;
  // TODO: Add optional callback props:
  // - onAddToCart?: (product: Product) => void
  // - onToggleFavorite?: (product: Product) => void
  // - isFavorite?: boolean
}

// =============================================================================
// TODO: Create the context (1 point)
// =============================================================================
export const ProductCardContext = createContext<ProductCardContextType | null>(null);

// =============================================================================
// TODO: Create custom hook with error handling (2 points)
// Throw an error if used outside of ProductCard
// =============================================================================
export const useProductCard = (): ProductCardContextType => {
  const context = useContext(ProductCardContext);
  
  // TODO: Add error handling
  // if (!context) {
  //   throw new Error('ProductCard components must be used within ProductCard');
  // }
  
  return context as ProductCardContextType;
};
