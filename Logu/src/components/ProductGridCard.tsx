'use client'

import { Product } from '@/data/products'
import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { useState } from 'react'

export default function ProductGridCard({ product }: { product: Product }) {
  const { addToCart } = useCart()
  const [imageError, setImageError] = useState(false)

  return (
    <div className="group relative flex flex-col gap-3 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
      <Link href={`/product/${product.id}`} className="relative overflow-hidden rounded-xl bg-gray-100 aspect-square flex items-center justify-center">
        {!imageError ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-105"
            onError={() => setImageError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
            <span className="text-sm">Image not available</span>
          </div>
        )}
        
        <button
          onClick={(e) => {
            e.preventDefault();
            addToCart(product);
          }}
          className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-black shadow-lg opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-black hover:text-white z-10"
          title="Add to Cart"
        >
          <ShoppingBag size={20} />
        </button>
      </Link>

      <div>
        <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
          <Link href={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="text-gray-500 text-sm">{product.category}</p>
        <p className="font-bold text-gray-900 mt-1">${product.price.toFixed(2)}</p>
      </div>
    </div>
  )
}