'use client'

import { useWishlist } from '@/context/WishlistContext'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import Image from 'next/image'
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  const handleRemove = (productId: number, productName: string) => {
    removeFromWishlist(productId);
    toast.error(`Removed ${productName} from wishlist.`, { duration: 2000 });
  }

  const handleAddToCartAndNotify = (product: any) => {
    addToCart(product);
    removeFromWishlist(product.id);
    toast.success(`Moved ${product.name} to cart!`, { duration: 2500 });
  }

  if (wishlist.length === 0) {
    return (
      <div className="bg-earth-50 min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="font-serif text-3xl md:text-5xl text-brand-950 mb-6">Your Wishlist is Empty</h1>
        <p className="text-brand-950/60 font-sans text-sm md:text-base max-w-md mb-10 leading-relaxed">
          Curate your personal collection of scents. Save your favorites here to revisit them later.
        </p>
        <Link
          href="/shop"
          className="bg-brand-950 text-white h-14 px-10 font-sans font-bold text-xs uppercase tracking-widest hover:bg-brand-900 transition-all flex items-center gap-3 shadow-lg shadow-brand-950/20"
        >
          Start Curating
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-earth-50 min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-center justify-between mb-16 border-b border-brand-950/10 pb-6">
          <h1 className="font-serif text-4xl text-brand-950">Your Curated List</h1>
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-brand-950/60">
            {wishlist.length} {wishlist.length === 1 ? 'Item' : 'Items'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatePresence>
            {wishlist.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative bg-white p-3 border border-brand-950/10 hover:border-brand-950/30 transition-all duration-300 hover:shadow-xl hover:shadow-brand-950/5"
              >
                {/* Image Container */}
                <div className="relative aspect-[3/4] bg-earth-100 overflow-hidden mb-4">
                  <Link href={`/product/${product.id}`}>
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>

                  <button
                    onClick={() => handleRemove(product.id, product.name)}
                    className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm p-2 text-brand-950/40 hover:text-red-600 transition-colors z-10 rounded-full"
                    title="Remove from wishlist"
                  >
                    <Trash2 size={16} />
                  </button>

                  <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => handleAddToCartAndNotify(product)}
                      className="w-full bg-brand-950/90 backdrop-blur text-white h-10 font-sans font-bold text-[10px] uppercase tracking-widest hover:bg-brand-950 transition-colors flex items-center justify-center gap-2"
                    >
                      <ShoppingBag size={14} /> Add to Cart
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div className="text-center">
                  <h3 className="font-serif text-lg text-brand-950 mb-1 truncate px-2">
                    <Link href={`/product/${product.id}`}>{product.name}</Link>
                  </h3>
                  <p className="text-[10px] font-sans font-bold uppercase tracking-widest text-brand-950/40 mb-2">{product.category}</p>
                  <p className="font-sans font-medium text-brand-950 pb-2">${product.price.toFixed(2)}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-16 text-center">
          <Link href="/shop" className="inline-flex items-center gap-2 text-brand-950 font-sans text-xs font-bold uppercase tracking-widest hover:underline decoration-1 underline-offset-4">
            Continue Shopping <ArrowRight size={14} />
          </Link>
        </div>

      </div>
    </div>
  )
}