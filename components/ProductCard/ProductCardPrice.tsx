/**
 * TASK 3.5: ProductCard.Price (6 points)
 * 
 * Displays the product price with optional discount information.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useProductCard } from './ProductCardContext';

// =============================================================================
// TODO: Define props interface (1 point)
// =============================================================================
interface ProductCardPriceProps {
  showDiscount?: boolean;
  currencySymbol?: string;
}

// =============================================================================
// TODO: Implement the component (5 points)
// =============================================================================
export const ProductCardPrice: React.FC<ProductCardPriceProps> = ({
  showDiscount = true,
  currencySymbol = '$',
}) => {
  // TODO: Get product from context
  const { product } = useProductCard();

  // TODO: Check if product has originalPrice (is on sale)
  const hasDiscount = false; // TODO: Implement this

  // TODO: Calculate discount percentage
  // Formula: Math.round(((originalPrice - price) / originalPrice) * 100)
  const discountPercent = 0; // TODO: Implement this

  return (
    <View style={styles.container}>
      {/* TODO: Display current price */}
      <Text style={styles.price}>
        {currencySymbol}{product.price.toFixed(2)}
      </Text>

      {/* TODO: If hasDiscount && showDiscount, show original price with strikethrough */}
      {/* TODO: Also show discount percentage badge */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingBottom: 8,
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  discountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  originalPrice: {
    fontSize: 14,
    color: '#999',
    textDecorationLine: 'line-through',
    marginRight: 8,
  },
  discountBadge: {
    fontSize: 12,
    color: '#f44336',
    fontWeight: 'bold',
  },
});
