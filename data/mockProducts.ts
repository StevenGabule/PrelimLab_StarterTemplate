/**
 * Mock Product Data
 * 
 * This file is PROVIDED FOR YOU - no changes needed!
 * Use this data in your CatalogScreen.
 * 
 * Note: Make sure your Product interface matches this data structure.
 */

import { Product } from '../types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-canceling headphones with 30-hour battery life. Perfect for music lovers and professionals.',
    price: 79.99,
    originalPrice: 129.99,
    imageUrl: 'https://picsum.photos/seed/headphones/400/400',
    category: 'electronics',
    rating: 4.5,
    reviewCount: 234,
    inStock: true,
    tags: ['wireless', 'bluetooth', 'noise-canceling'],
  },
  {
    id: '2',
    name: 'Cotton Casual T-Shirt',
    description: 'Comfortable 100% cotton t-shirt. Available in multiple colors. Machine washable.',
    price: 24.99,
    imageUrl: 'https://picsum.photos/seed/tshirt/400/400',
    category: 'clothing',
    rating: 4.2,
    reviewCount: 89,
    inStock: true,
    tags: ['cotton', 'casual', 'comfortable'],
  },
  {
    id: '3',
    name: 'Smart LED Desk Lamp',
    description: 'Adjustable brightness and color temperature. USB charging port included. Touch control.',
    price: 45.00,
    originalPrice: 59.99,
    imageUrl: 'https://picsum.photos/seed/lamp/400/400',
    category: 'home',
    rating: 4.7,
    reviewCount: 156,
    inStock: true,
    tags: ['smart', 'LED', 'adjustable'],
  },
  {
    id: '4',
    name: 'Yoga Mat Premium',
    description: 'Extra thick 6mm yoga mat with carrying strap. Non-slip surface for all yoga styles.',
    price: 35.00,
    imageUrl: 'https://picsum.photos/seed/yogamat/400/400',
    category: 'sports',
    rating: 4.8,
    reviewCount: 312,
    inStock: true,
    tags: ['yoga', 'fitness', 'non-slip'],
  },
  {
    id: '5',
    name: 'JavaScript: The Good Parts',
    description: 'Classic programming book by Douglas Crockford. Essential reading for JS developers.',
    price: 29.99,
    imageUrl: 'https://picsum.photos/seed/jsbook/400/400',
    category: 'books',
    rating: 4.6,
    reviewCount: 567,
    inStock: false, // OUT OF STOCK
    tags: ['programming', 'javascript', 'web development'],
  },
  {
    id: '6',
    name: 'Wireless Gaming Mouse',
    description: 'High precision gaming mouse with RGB lighting. 16000 DPI optical sensor.',
    price: 59.99,
    originalPrice: 79.99,
    imageUrl: 'https://picsum.photos/seed/mouse/400/400',
    category: 'electronics',
    rating: 4.4,
    reviewCount: 445,
    inStock: true,
    tags: ['gaming', 'wireless', 'RGB'],
  },
  {
    id: '7',
    name: 'Running Shoes Pro',
    description: 'Lightweight running shoes with responsive cushioning. Breathable mesh upper.',
    price: 89.99,
    imageUrl: 'https://picsum.photos/seed/shoes/400/400',
    category: 'sports',
    rating: 4.3,
    reviewCount: 201,
    inStock: true,
    tags: ['running', 'athletic', 'lightweight'],
  },
  {
    id: '8',
    name: 'Minimalist Wall Clock',
    description: 'Modern silent wall clock. Battery operated. Perfect for home or office.',
    price: 28.00,
    imageUrl: 'https://picsum.photos/seed/clock/400/400',
    category: 'home',
    rating: 4.1,
    reviewCount: 78,
    inStock: true,
    tags: ['minimalist', 'silent', 'modern'],
  },
];
