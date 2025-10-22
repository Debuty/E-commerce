import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, CartItem } from '@/types';

interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
}

const initialState: CartState = {
  items: [],
  total: 0,
  itemCount: 0,
};

// Load cart from localStorage on initialization
const loadCartFromStorage = (): CartItem[] => {
  if (typeof window !== 'undefined') {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  }
  return [];
};

// Save cart to localStorage
const saveCartToStorage = (cart: CartItem[]|number) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('cart', JSON.stringify(cart));
  }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    ...initialState,
    items: loadCartFromStorage(),
  },
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const product = action.payload;
      const existingItem = state.items.find(item => item.id === product.id);
      
      if (existingItem) {
        // Product already in cart - increase quantity
        existingItem.quantity += 1;
      } else {
        // New product - add to cart with quantity 1
        state.items.push({ ...product, quantity: 1 });
      }
      
      // Update totals
      state.total = state.items.reduce((total, item) => total + item.price * item.quantity, 0);
      state.itemCount = state.items.reduce((count, item) => count + item.quantity, 0);
      
      // Save to localStorage
      saveCartToStorage(state.items);
     
    },
    
    removeFromCart: (state, action: PayloadAction<number>) => {
      const productId = action.payload;
      state.items = state.items.filter(item => item.id !== productId);
      
      // Update totals
      state.total = state.items.reduce((total, item) => total + item.price * item.quantity, 0);
      state.itemCount = state.items.reduce((count, item) => count + item.quantity, 0);
      
      // Save to localStorage
      saveCartToStorage(state.items);
    },
    
    updateQuantity: (state, action: PayloadAction<{ productId: number; quantity: number }>) => {
      const { productId, quantity } = action.payload;
      
      if (quantity <= 0) {
        // If quantity is 0 or less, remove the item
        state.items = state.items.filter(item => item.id !== productId);
      } else {
        const item = state.items.find(item => item.id === productId);
        if (item) {
          item.quantity = quantity;
        }
      }
      
      // Update totals
      state.total = state.items.reduce((total, item) => total + item.price * item.quantity, 0);
      state.itemCount = state.items.reduce((count, item) => count + item.quantity, 0);
      
      // Save to localStorage
      saveCartToStorage(state.items);
    },
    
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      state.itemCount = 0;
      
      // Clear localStorage
      if (typeof window !== 'undefined') {
        localStorage.removeItem('cart');
      }
    },
    
    // Initialize cart from localStorage (for SSR compatibility)
    initializeCart: (state) => {
      const savedCart = loadCartFromStorage();
      state.items = savedCart;
      state.total = savedCart.reduce((total, item) => total + item.price * item.quantity, 0);
      state.itemCount = savedCart.reduce((count, item) => count + item.quantity, 0);
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart, initializeCart } = cartSlice.actions;
export default cartSlice.reducer;
