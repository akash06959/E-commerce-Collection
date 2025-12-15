'use client'

import { Product } from '@/data/products'
import Link from 'next/link'
import Image from 'next/image'
import { ShoppingBag, Heart } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { useWishlist } from '@/context/WishlistContext'
import { toast } from 'sonner'

export default function ProductGridCard({ product }: { product: Product }) {
  const { addToCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const inWishlist = isInWishlist(product.id)

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation() // Prevent link navigation
    if (inWishlist) {
      removeFromWishlist(product.id)
      toast.info('Removed from wishlist')
    } else {
      addToWishlist(product)
      toast.success('Added to wishlist')
    }
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product)
    toast.success('Added to cart')
  }

  return (
    <div className="group h-full bg-white p-3 border border-brand-950/10 hover:border-brand-950/30 transition-all duration-300 hover:shadow-lg hover:shadow-brand-950/5">
      <div className="relative flex flex-col gap-3 h-full">
        <Link href={`/product/${product.id}`} className="relative block overflow-hidden bg-earth-100 aspect-[3/4]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-brand-950/0 group-hover:bg-brand-950/5 transition-colors duration-300" />

          {/* Wishlist Button */}
          <button
            onClick={handleWishlist}
            className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 ${inWishlist
                ? "bg-brand-950 text-white opacity-100 translate-y-0"
                : "bg-white/90 text-brand-950 hover:bg-brand-950 hover:text-white"
              }`}
            title={inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            <Heart size={16} fill={inWishlist ? "currentColor" : "none"} />
          </button>

          <button
            onClick={handleAddToCart}
            className="absolute bottom-0 right-0 left-0 bg-white/95 backdrop-blur-sm text-brand-900 py-3 translate-y-full transition-transform duration-300 group-hover:translate-y-0 font-sans text-[10px] md:text-xs uppercase tracking-widest hover:bg-brand-900 hover:text-white flex items-center justify-center gap-2"
          >
            <ShoppingBag size={14} />
            Add to Cart
          </button>
        </Link>

        <div className="text-center mt-auto pt-2">
          <h3 className="font-serif text-base text-brand-950 group-hover:text-brand-600 transition-colors mb-1">
            <Link href={`/product/${product.id}`}>{product.name}</Link>
          </h3>
          <p className="text-brand-950/50 text-[10px] font-sans uppercase tracking-wider mb-1">{product.category}</p>
          <p className="font-sans font-medium text-sm text-brand-900">${product.price.toFixed(2)}</p>
        </div>
      </div>
    </div>
  )
}