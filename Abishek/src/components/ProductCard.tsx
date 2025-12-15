'use client'

import { Product } from '@/data/products'
import Link from 'next/link'
import Image from 'next/image'
import { Star, Heart } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { useWishlist } from '@/context/WishlistContext'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const router = useRouter()

  const isWishlisted = isInWishlist(product.id)

  const toggleWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id)
      toast.error(`Removed ${product.name} from wishlist.`, { duration: 2000 })
    } else {
      addToWishlist(product)
      toast.success(`Added ${product.name} to wishlist!`, { duration: 2000 })
    }
  }

  const handleAddToCart = () => {
    addToCart(product, 1)
    toast.success(`1 x ${product.name} added to cart!`, { duration: 2000 });
  }

  const handleBuyNow = () => {
    addToCart(product)
    toast.success(`Added 1 x ${product.name} to cart. Redirecting...`, { duration: 1500 });
    setTimeout(() => router.push('/checkout'), 1500);
  }


  return (
    <div className="flex flex-col sm:flex-row gap-6 bg-white border border-brand-100 p-6 hover:shadow-soft transition-all duration-500 group">

      <Link href={`/product/${product.id}`} className="relative w-full sm:w-48 flex-shrink-0 bg-earth-50 overflow-hidden aspect-[4/3] sm:aspect-auto sm:h-48">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, 192px"
          className="object-contain lg:object-cover object-center mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
          unoptimized
        />
        {product.price < 50 && (
          <span className="absolute top-0 left-0 bg-brand-600 text-white text-[10px] uppercase font-bold px-3 py-1 tracking-widest">
            Best Seller
          </span>
        )}
      </Link>

      <div className="flex-1 flex flex-col gap-2 min-w-0 justify-center">
        <div>
          <Link href={`/product/${product.id}`} className="block">
            <h3 className="text-xl font-serif font-medium text-brand-950 hover:text-brand-600 transition-colors truncate">
              {product.name}
            </h3>
          </Link>

          <div className="flex items-center gap-2 mt-2">
            <div className="flex text-brand-400 text-xs">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  fill={i < Math.round(product.rating.rate) ? "currentColor" : "none"}
                  className={i < Math.round(product.rating.rate) ? "text-brand-400" : "text-brand-100"}
                />
              ))}
            </div>
            <span className="text-xs text-brand-950/40 font-sans tracking-wide">
              ({product.rating.count} reviews)
            </span>
          </div>
        </div>

        <p className="text-sm text-ink/70 line-clamp-2 leading-relaxed font-sans font-light mt-2">
          {product.description}
        </p>

        <div className="text-xs text-brand-600 font-medium pt-3 mt-auto">
          <span className="font-bold tracking-wide uppercase">In Stock</span> • Free Shipping
        </div>
      </div>

      <div className="w-full sm:w-48 flex-shrink-0 flex flex-col justify-center sm:border-l sm:border-brand-50 sm:pl-8 mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-brand-50">
        <div className="mb-4">
          <div className="flex items-baseline gap-1">
            <span className="text-xs font-medium text-brand-950/50">$</span>
            <span className="text-3xl font-serif font-medium text-brand-950">{Math.floor(product.price)}</span>
            <span className="text-xs font-medium text-brand-950/50">.{product.price.toFixed(2).split('.')[1]}</span>
          </div>
          <p className="text-[10px] text-brand-950/40 uppercase tracking-widest">Tax included</p>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={handleAddToCart}
            className="w-full bg-brand-950 hover:bg-brand-800 text-white border border-brand-950 py-3 text-xs font-bold uppercase tracking-widest transition-all duration-300"
          >
            Add to Cart
          </button>

          <button
            onClick={toggleWishlist}
            className={`flex items-center justify-center gap-2 text-xs uppercase tracking-widest transition-colors py-1 ${isWishlisted ? 'text-brand-600' : 'text-brand-950/40 hover:text-brand-600'
              }`}
          >
            <Heart size={14} fill={isWishlisted ? "currentColor" : "none"} />
            <span className="font-medium">{isWishlisted ? 'Saved' : 'Save for Later'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
