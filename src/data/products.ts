import { Product } from '@/types';

// Mock product data for our e-commerce store
// In a real app, this would come from a database or API
export const products: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 79.99,
    description: 'High-quality wireless headphones with noise cancellation. Perfect for music lovers and professionals.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    category: 'Electronics',
    inStock: true,
    isNew: false,
    salePrice: 69.99,
    rating: 4.5,
    reviewCount: 234
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 199.99,
    description: 'Feature-rich smartwatch with fitness tracking, heart rate monitor, and notifications.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
    category: 'Electronics',
    inStock: true,
    isNew: false,
    salePrice: 179.99,
    rating: 4.5,
    reviewCount: 189
  },
  {
    id: 3,
    name: 'Laptop Stand',
    price: 49.99,
    description: 'Ergonomic aluminum laptop stand. Adjustable height for better posture and comfort.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80',
    category: 'Accessories',
    inStock: true,
    isNew: false,
    salePrice: 39.99,
    rating: 4.5,
    reviewCount: 156
  },
  {
    id: 4,
    name: 'Mechanical Keyboard',
    price: 129.99,
    description: 'Premium mechanical keyboard with RGB lighting and customizable keys.',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80',
    category: 'Electronics',
    inStock: true,
    isNew: false,
    rating: 4.5,
    reviewCount: 312
  },
  {
    id: 5,
    name: 'Wireless Mouse',
    price: 39.99,
    description: 'Ergonomic wireless mouse with precision tracking and long battery life.',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&q=80',
    category: 'Electronics',
    inStock: false,
    isNew: false,
    rating: 4.5,
    reviewCount: 287
  },
  {
    id: 6,
    name: 'USB-C Hub',
    price: 59.99,
    description: '7-in-1 USB-C hub with HDMI, USB 3.0, SD card reader, and more.',
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&q=80',
    category: 'Accessories',
    inStock: true,
    isNew: false,
    rating: 4.5,
    reviewCount: 178
  },
  {
    id: 7,
    name: 'Portable Charger',
    price: 34.99,
    description: '20000mAh portable power bank with fast charging for all your devices.',
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&q=80',
    category: 'Accessories',
    inStock: true,
    isNew: false,
    rating: 4.5,
    reviewCount: 421
  },
  {
    id: 8,
    name: 'Webcam HD',
    price: 89.99,
    description: '1080p HD webcam with auto-focus and built-in microphone for video calls.',
    image: 'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=500&q=80',
    category: 'Electronics',
    inStock: true,
    isNew: false,
    rating: 4.5,
    reviewCount: 203
  },
  {
    id: 9,
    name: 'Phone Case',
    price: 24.99,
    description: 'Durable protective case with sleek design. Compatible with latest models.',
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&q=80',
    category: 'Accessories',
    inStock: true,
    isNew: false,
    rating: 4.5,
    reviewCount: 567
  },
  {
    id: 10,
    name: 'Bluetooth Speaker',
    price: 69.99,
    description: 'Portable waterproof Bluetooth speaker with 360° sound and 12-hour battery.',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80',
    category: 'Electronics',
    inStock: true,
    isNew: false,
    rating: 4.5,
    reviewCount: 345
  },
  {
    id: 11,
    name: 'Gaming Headset Pro',
    price: 149.99,
    description: 'Professional gaming headset with 7.1 surround sound, noise-canceling mic, and RGB lighting.',
    image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=500&q=80',
    category: 'Gaming',
    inStock: true,
    isNew: true,
    rating: 4.5,
    reviewCount: 128
  },
  {
    id: 12,
    name: 'Ergonomic Office Chair',
    price: 299.99,
    description: 'Premium ergonomic chair with lumbar support, adjustable armrests, and breathable mesh.',
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=500&q=80',
    category: 'Office',
    inStock: true,
    isNew: true,
    rating: 4.5,
    reviewCount: 95
  },
  {
    id: 13,
    name: 'Studio Monitor Speakers',
    price: 249.99,
    description: 'Professional studio monitors with crystal-clear audio and deep bass response.',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500&q=80',
    category: 'Audio',
    inStock: true,
    isNew: true,
    rating: 4.5,
    reviewCount: 76
  },
  {
    id: 14,
    name: 'Gaming Mouse RGB',
    price: 79.99,
    description: 'High-precision gaming mouse with 16000 DPI, programmable buttons, and RGB effects.',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&q=80',
    category: 'Gaming',
    inStock: true,
    isNew: true,
    rating: 4,
    reviewCount: 142
  },
  {
    id: 15,
    name: 'Desk Lamp LED',
    price: 59.99,
    description: 'Adjustable LED desk lamp with touch control, multiple brightness levels, and USB charging port.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&q=80',
    category: 'Office',
    inStock: true,
    isNew: true,
    rating: 1,
    reviewCount: 12
  }
];

// Helper function to get a product by ID
export const getProductById = (id: number): Product | undefined => {
  return products.find(product => product.id === id);
};

// Helper function to get products by category
export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};

// Helper function to get all categories
export const getCategories = (): string[] => {
  return Array.from(new Set(products.map(product => product.category)));
};

export const NumOfProducts = products.length
