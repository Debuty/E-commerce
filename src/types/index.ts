// Product interface - defines the structure of a product
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  inStock: boolean;
  isNew: boolean;
  salePrice?: number;
  rating: number;
  reviewCount: number;
}

// Cart item interface - extends Product with quantity
export interface CartItem extends Product {
  quantity: number;
}

// Redux store types are now defined in store/index.ts

