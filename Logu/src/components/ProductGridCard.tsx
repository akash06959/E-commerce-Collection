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
    <div className="group relative z-0 flex flex-col gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <Link href={`/product/${product.id}`} className="relative block overflow-hidden rounded-xl bg-gray-100 aspect-[3/4]">
        {!imageError ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            onError={() => setImageError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
            <span className="text-sm">Image not available</span>
          </div>
        )}

        <button
          onClick={(e) => {
            e.preventDefault();
            addToCart(product);
          }}
          className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black text-white shadow-lg opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-gray-800 z-10"
          title="Add to Cart"
        >
          <ShoppingBag size={18} />
        </button>
      </Link>

      <div className="relative z-10 pt-3">
        <h3 className="font-bold text-black group-hover:text-orange-600 transition-colors truncate">
          <Link href={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="text-gray-600 text-sm font-medium">{product.category}</p>
        <p className="font-bold text-black mt-1">${product.price.toFixed(2)}</p>
      </div>
    </div>
  )
}