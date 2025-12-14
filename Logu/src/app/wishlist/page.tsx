'use client'

import { useWishlist } from '@/context/WishlistContext'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import { Trash2, ShoppingBag, ArrowRight, HeartOff } from 'lucide-react'
import { toast } from 'sonner'

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  const handleRemove = (productId: number, productName: string) => {
    removeFromWishlist(productId);
    toast.error('Removed from wishlist');
  }

  const handleAddToCartAndNotify = (product: any) => {
    addToCart(product);
    removeFromWishlist(product.id);
    toast.success('Moved to bag');
  }

  return (
    <div className="min-h-screen bg-stone-50 pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-2">My Curated List</p>
            <h1 className="text-5xl md:text-6xl font-serif text-brand-900 leading-tight">
              Wishlist.
            </h1>
          </div>
          <div className="h-px bg-gray-200 flex-1 mx-8 hidden md:block relative top-[-10px]"></div>
          <p className="text-gray-500 font-medium whitespace-nowrap">
            {wishlist.length} {wishlist.length === 1 ? 'Item' : 'Items'} Saved
          </p>
        </div>

        {wishlist.length === 0 ? (
          <div className="min-h-[50vh] flex flex-col items-center justify-center text-center">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
              <HeartOff className="text-gray-300" size={32} />
            </div>
            <h2 className="text-3xl font-serif text-gray-900 mb-4">It's empty here.</h2>
            <p className="text-gray-500 max-w-md mb-8">
              "The joy of dressing is an art." - John Galliano. Start curating your art collection now.
            </p>
            <Link href="/shop" className="group flex items-center gap-4 text-brand-900 font-bold border-b border-brand-900 pb-1 hover:text-brand-700 hover:border-brand-700 transition-all">
              Explore Collection <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {wishlist.map((product) => (
              <div key={product.id} className="group flex flex-col pt-12">
                {/* Image Container with interesting offset/hover */}
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-200 mb-6">
                  {/* Decorative number */}
                  <span className="absolute -top-6 -left-2 text-9xl font-serif text-white opacity-0 group-hover:opacity-40 transition-opacity duration-500 z-10 select-none">
                    {(product.id).toString().padStart(2, '0')}
                  </span>

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 saturate-0 group-hover:saturate-100"
                  />

                  {/* Actions Overlay */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <button
                      onClick={() => handleRemove(product.id, product.name)}
                      className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                {/* Minimal Info */}
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-1">{product.category}</p>
                    <h3 className="text-xl font-serif text-brand-900 mb-2">{product.name}</h3>
                    <p className="text-lg font-medium text-gray-900">${product.price}</p>
                  </div>
                </div>

                <button
                  onClick={() => handleAddToCartAndNotify(product)}
                  className="mt-6 w-full py-4 border border-brand-900 text-brand-900 font-bold uppercase tracking-widest text-xs hover:bg-brand-900 hover:text-white transition-all"
                >
                  Add to Bag
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}