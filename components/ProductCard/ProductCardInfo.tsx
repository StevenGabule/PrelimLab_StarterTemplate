/**
 * TASK 3.4: ProductCard.Info (6 points)
 * 
 * Displays product name, description, rating, and category.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useProductCard } from './ProductCardContext';

// =============================================================================
// TODO: Define props interface (1 point)
// =============================================================================
interface ProductCardInfoProps {
  showRating?: boolean;
  showCategory?: boolean;
  maxDescriptionLines?: number;
}

// =============================================================================
// TODO: Implement the component (5 points)
// =============================================================================
export const ProductCardInfo: React.FC<ProductCardInfoProps> = ({
  showRating = true,
  showCategory = false,
  maxDescriptionLines = 2,
}) => {
  // TODO: Get product from context
  const { product } = useProductCard();

  // Helper function to render star rating
  const renderStars = (rating: number): string => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '★'.repeat(fullStars);
    if (hasHalfStar) stars += '½';
    stars += '☆'.repeat(5 - Math.ceil(rating));
    return stars;
  };

  return (
    <View style={styles.container}>
      {/* TODO: Display product name */}
      <Text style={styles.name}>{product.name}</Text>

      {/* TODO: Display truncated description */}
      <Text style={styles.description} numberOfLines={maxDescriptionLines}>
        {product.description}
      </Text>

      {/* TODO: Conditionally show rating */}
      {showRating && (
        <View style={styles.ratingContainer}>
          {/* TODO: Show stars and review count */}
        </View>
      )}

      {/* TODO: Conditionally show category badge */}
      {showCategory && (
        <View style={styles.categoryBadge}>
          {/* TODO: Show category text */}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  stars: {
    color: '#FFD700',
    fontSize: 14,
    marginRight: 4,
  },
  reviewCount: {
    fontSize: 12,
    color: '#999',
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  categoryText: {
    fontSize: 12,
    color: '#1976d2',
    textTransform: 'capitalize',
  },
});
