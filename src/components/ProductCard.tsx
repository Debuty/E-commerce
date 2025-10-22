'use client'; // Client Component - has interactive button

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { useAppDispatch } from '@/store/hooks';
import { addToCart } from '@/store/slices/cartSlice';
import StarFilledIcon from './icons/StarFilledIcon';
import StarEmptyIcon from './icons/StarEmptyIcon';
interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  const dispatch = useAppDispatch();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent Link navigation
    dispatch(addToCart(product));
  };

  return (
    <Link href={`/products/${product.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer h-full flex flex-col">
        {/* Product Image */}
        <div className="relative h-48 w-full bg-gray-200">
          {product.isNew &&
            <div className='absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded z-10'>New</div>
          }
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={priority}
            loading={priority ? "eager" : "lazy"}
          />
          {!product.inStock && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Out of Stock</span>
            </div>
          )}

        </div>

        {/* Product Info */}
        <div className="p-4 flex-1 flex flex-col">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
              {product.name}
            </h3>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
              {product.description}
            </p>
          </div>

          <div className="flex items-center justify-between mt-auto">
            {product.salePrice ? (
              <div className="flex flex-col">
                <span className="text-sm text-gray-500 line-through">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-2xl font-bold text-red-600">
                  ${product.salePrice.toFixed(2)}
                </span>
              </div>
            ) : (
              <span className="text-2xl font-bold text-blue-600">
                ${product.price.toFixed(2)}
              </span>
            )}

            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${product.inStock
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
            >
              {product.inStock ? 'Add to Cart' : 'Unavailable'}
            </button>

          </div>

        </div>

        {/* Rating Section */}
        <div className='flex items-center justify-between px-4 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 border-t border-gray-200'>
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="text-yellow-500">
                {i < Math.floor(product.rating) ? (
                  <StarFilledIcon  />
                ) : (
                  <StarEmptyIcon  />
                )}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-lg font-bold text-gray-800">{product.rating}</span>
            <br />
            <span className="text-sm text-gray-500">({product.reviewCount})</span>
          </div>
        </div>

      </div>

    </Link>
  );
}

