'use client'; // Client Component - uses hooks and interactive elements

import Link from 'next/link';
import { useAppSelector } from '@/store/hooks';
import ShoppingCartIcon from './icons/ShoppingCartIcon';

export default function Header() {
  const cartItemCount = useAppSelector(state => state.cart.itemCount);
  console.log('cartItemCount', cartItemCount);
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700">
            TechStore
          </Link>
          
          {/* Navigation Links */}
          <div className="flex items-center gap-8">
            <Link 
              href="/" 
              prefetch={true}
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Home
            </Link>
            <Link 
              href="/products" 
              prefetch={true}
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Products
            </Link>
            <Link 
              href="/About" 
              prefetch={true}
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              About
            </Link>
            
            {/* Cart Icon with Badge */}
            <Link 
              href="/cart" 
              prefetch={true}
              className="relative text-gray-700 hover:text-blue-600 transition-colors"
              aria-label="Shopping cart"
            >
              <ShoppingCartIcon />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

