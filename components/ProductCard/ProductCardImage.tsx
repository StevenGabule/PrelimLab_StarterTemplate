/**
 * TASK 3.3: ProductCard.Image (6 points)
 * 
 * Displays the product image with optional badges.
 */

import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import { useProductCard } from './ProductCardContext';

// =============================================================================
// TODO: Define props interface (1 point)
// =============================================================================
interface ProductCardImageProps {
  height?: number;
  showSaleBadge?: boolean;
}

// =============================================================================
// TODO: Implement the component (5 points)
// =============================================================================
export const ProductCardImage: React.FC<ProductCardImageProps> = ({
  height = 200,
  showSaleBadge = true,
}) => {
  // TODO: Get product from context
  const { product } = useProductCard();

  // TODO: Check if product is on sale (has originalPrice)
  const isOnSale = false; // TODO: Implement this

  return (
    <View style={[styles.container, { height }]}>
      {/* TODO: Add Image component */}
      {/* <Image source={{ uri: product.imageUrl }} style={styles.image} resizeMode="cover" /> */}

      {/* TODO: Show SALE badge if isOnSale && showSaleBadge */}

      {/* TODO: Show "Out of Stock" overlay if !product.inStock */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: '100%',
    backgroundColor: '#f0f0f0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  saleBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#f44336',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  saleText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  outOfStockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  outOfStockText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
