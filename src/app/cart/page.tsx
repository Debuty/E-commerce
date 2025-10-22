'use client'; // Client Component - uses cart context

import Image from 'next/image';
import Link from 'next/link';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { removeFromCart, updateQuantity, clearCart } from '@/store/slices/cartSlice';
import TrashIcon from '@/components/icons/TrashIcon';
import PlusIcon from '@/components/icons/PlusIcon';
import MinusIcon from '@/components/icons/MinusIcon';

export default function CartPage() {
  const cart = useAppSelector(state => state.cart.items);
  const cartTotal = useAppSelector(state => state.cart.total);
  const cartItemCount = useAppSelector(state => state.cart.itemCount);
  const dispatch = useAppDispatch();
  
  // Handle quantity change
  const handleQuantityChange = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) return; // Don't allow 0 or negative
    dispatch(updateQuantity({ productId, quantity: newQuantity }));
  };
  
  // Empty cart state
  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-8">Add some products to get started!</p>
          <Link 
            href="/products" 
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Shop Products
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
          <p className="text-gray-600">
            {cartItemCount} {cartItemCount === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>
        <button
          onClick={() => dispatch(clearCart())}
          className="text-red-600 hover:text-red-700 font-medium"
        >
          Clear Cart
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => (
            <div 
              key={item.id} 
              className="bg-white rounded-lg shadow-md p-6 flex gap-6"
            >
              {/* Product Image */}
              <Link href={`/products/${item.id}`} className="relative w-24 h-24 flex-shrink-0 bg-gray-200 rounded-lg overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </Link>
              
              {/* Product Info */}
              <div className="flex-1 flex flex-col">
                <Link href={`/products/${item.id}`}>
                  <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 mb-1">
                    {item.name}
                  </h3>
                </Link>
                <p className="text-sm text-gray-600 mb-3">{item.category}</p>
                
                <div className="flex items-center justify-between mt-auto">
                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <MinusIcon />
                    </button>
                    <span className="text-lg font-semibold w-8 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 transition-colors"
                      aria-label="Increase quantity"
                    >
                      <PlusIcon />
                    </button>
                  </div>
                  
                  {/* Price */}
                  <div className="text-right">
                    <p className="text-xl font-bold text-blue-600">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <p className="text-sm text-gray-500">
                      ${item.price.toFixed(2)} each
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Remove Button */}
              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                className="text-red-600 hover:text-red-700 transition-colors"
                aria-label="Remove item"
              >
                <TrashIcon />
              </button>
            </div>
          ))}
        </div>
        
        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">
                  {cartTotal >= 50 ? 'FREE' : '$5.99'}
                </span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax (10%)</span>
                <span>${(cartTotal * 0.1).toFixed(2)}</span>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>Total</span>
                  <span className="text-blue-600">
                    ${(cartTotal + (cartTotal >= 50 ? 0 : 5.99) + cartTotal * 0.1).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
            
            {cartTotal < 50 && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-blue-800">
                  Add <span className="font-semibold">${(50 - cartTotal).toFixed(2)}</span> more to get free shipping! 🚚
                </p>
              </div>
            )}
            
            <button className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors mb-3">
              Proceed to Checkout
            </button>
            <Link 
              href="/products"
              className="block w-full text-center py-3 border-2 border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Continue Shopping
            </Link>
            
            <div className="mt-6 pt-6 border-t">
              <h3 className="font-semibold text-gray-900 mb-3">We Accept</h3>
              <div className="flex gap-2">
                <div className="bg-gray-100 px-3 py-2 rounded text-sm">💳 Visa</div>
                <div className="bg-gray-100 px-3 py-2 rounded text-sm">💳 MasterCard</div>
                <div className="bg-gray-100 px-3 py-2 rounded text-sm">💳 PayPal</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

