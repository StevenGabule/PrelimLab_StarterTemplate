/**
 * TASK 3.2: ProductCard Main Component (6 points)
 * 
 * The main container that provides context to sub-components.
 * Uses the Compound Component pattern.
 */

import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Product } from '../../types';
import { ProductCardContext } from './ProductCardContext';
import { ProductCardImage } from './ProductCardImage';
import { ProductCardInfo } from './ProductCardInfo';
import { ProductCardPrice } from './ProductCardPrice';
import { ProductCardActions } from './ProductCardActions';

// =============================================================================
// TODO: Define props interface (2 points)
// =============================================================================
interface ProductCardProps {
  product: Product;
  children: React.ReactNode;
  variant?: 'vertical' | 'horizontal';
  // TODO: Add optional callback props:
  // - onAddToCart?: (product: Product) => void
  // - onToggleFavorite?: (product: Product) => void
  // - isFavorite?: boolean
}

// =============================================================================
// TODO: Implement the main component (4 points)
// =============================================================================
const ProductCardRoot: React.FC<ProductCardProps> = ({
  product,
  children,
  variant = 'vertical',
  // TODO: Destructure callback props
}) => {
  // TODO: Determine container style based on variant
  const containerStyle: ViewStyle = variant === 'horizontal' 
    ? styles.horizontal 
    : styles.vertical;

  // TODO: Wrap children with Context Provider
  // Pass product and callbacks to the context value
  return (
    <ProductCardContext.Provider 
      value={{ 
        product,
        // TODO: Add callbacks to context value
      }}
    >
      <View style={[styles.card, containerStyle]}>
        {children}
      </View>
    </ProductCardContext.Provider>
  );
};

// =============================================================================
// TODO: Export using Object.assign pattern (must have for compound components)
// =============================================================================
export const ProductCard = Object.assign(ProductCardRoot, {
  Image: ProductCardImage,
  Info: ProductCardInfo,
  Price: ProductCardPrice,
  Actions: ProductCardActions,
});

// =============================================================================
// Styles (provided)
// =============================================================================
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 16,
  },
  vertical: {
    width: '100%',
  },
  horizontal: {
    flexDirection: 'row',
  },
});
