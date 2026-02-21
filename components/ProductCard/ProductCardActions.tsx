/**
 * TASK 3.6: ProductCard.Actions (6 points)
 * 
 * Displays action buttons: Add to Cart and Favorite.
 */

import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useProductCard } from './ProductCardContext';

// =============================================================================
// TODO: Define props interface (1 point)
// =============================================================================
interface ProductCardActionsProps {
  showAddToCart?: boolean;
  showFavorite?: boolean;
  addToCartLabel?: string;
}

// =============================================================================
// TODO: Implement the component (5 points)
// =============================================================================
export const ProductCardActions: React.FC<ProductCardActionsProps> = ({
  showAddToCart = true,
  showFavorite = true,
  addToCartLabel = 'Add to Cart',
}) => {
  // TODO: Get product and callbacks from context
  const { product, onAddToCart, onToggleFavorite, isFavorite } = useProductCard();

  return (
    <View style={styles.container}>
      {/* TODO: Add to Cart button */}
      {showAddToCart && (
        <TouchableOpacity
          style={[styles.cartButton, !product.inStock && styles.disabledButton]}
          // TODO: Call onAddToCart when pressed
          // TODO: Disable if product is out of stock
        >
          <Text style={styles.cartButtonText}>
            {/* TODO: Show "Out of Stock" if not in stock */}
            {addToCartLabel}
          </Text>
        </TouchableOpacity>
      )}

      {/* TODO: Favorite button */}
      {showFavorite && (
        <TouchableOpacity
          style={styles.favoriteButton}
          // TODO: Call onToggleFavorite when pressed
        >
          <Text style={styles.heartIcon}>
            {/* TODO: Show filled heart ❤️ if isFavorite, empty 🤍 if not */}
            🤍
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    gap: 8,
  },
  cartButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  cartButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  favoriteButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
  },
  heartIcon: {
    fontSize: 20,
  },
});
