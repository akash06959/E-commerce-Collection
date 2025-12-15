'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ShoppingCart,
  Search,
  Sparkles,
  Heart,
  Menu,
  X,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

import { useCart } from '@/context/CartContext'
import { useWishlist } from '@/context/WishlistContext'

export default function Navbar() {
  const router = useRouter()
  const { cart } = useCart()
  const { wishlist } = useWishlist()

  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-500 bg-earth-50/95 backdrop-blur-md shadow-sm border-b border-brand-950/5 py-4`}
      >
        <div className="container mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl md:text-3xl font-serif font-black text-brand-950 tracking-wide">
              MACERATION
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-12 text-xs font-bold tracking-widest uppercase text-brand-950/80 font-sans">
            <Link href="/" className="hover:text-brand-600 transition-colors relative group">
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/shop" className="hover:text-brand-600 transition-colors relative group">
              Shop
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </div>

          <div className="flex items-center gap-6">
            <form onSubmit={handleSearch} className="hidden lg:flex relative group">
              <button type="submit" className="absolute left-0 top-1/2 -translate-y-1/2 text-brand-950/50 group-focus-within:text-brand-600 transition-colors">
                <Search size={16} />
              </button>
              <input
                type="text"
                placeholder="SEARCH"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-b border-brand-950/20 py-1 pl-6 pr-2 text-xs font-sans placeholder:text-brand-950/30 focus:outline-none focus:border-brand-600 transition-all w-32 focus:w-48 text-brand-950"
              />
            </form>

            <Link href="/wishlist" className="relative group text-brand-950/70 hover:text-brand-700 transition-colors">
              <motion.div whileTap={{ scale: 0.9 }}>
                <Heart size={20} className="stroke-2" />
              </motion.div>
              <AnimatePresence>
                {wishlist.length > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1.5 -right-1.5 bg-brand-700 text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full"
                  >
                    {wishlist.length}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            <Link href="/cart" className="relative group text-brand-950/70 hover:text-brand-700 transition-colors">
              <motion.div whileTap={{ scale: 0.9 }}>
                <ShoppingCart size={20} className="stroke-2" />
              </motion.div>
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1.5 -right-1.5 bg-brand-700 text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            <button
              className="md:hidden text-brand-950 hover:text-brand-600 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 bg-earth-50 z-40 md:hidden pt-24 px-6 overflow-y-auto"
          >
            <div className="flex flex-col gap-6 items-center text-center">
              <form onSubmit={handleSearch} className="w-full relative mb-8">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-950/40" size={18} />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full bg-white pl-12 pr-4 py-4 rounded-none border-b border-brand-950/10 focus:ring-0 focus:outline-none font-serif text-brand-950"
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </form>
              <Link href="/" className="text-3xl font-serif text-brand-950 hover:text-brand-700" onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </Link>
              <Link href="/shop" className="text-3xl font-serif text-brand-950 hover:text-brand-700" onClick={() => setIsMobileMenuOpen(false)}>
                Shop
              </Link>
              <Link href="/wishlist" className="text-3xl font-serif text-brand-950 hover:text-brand-700" onClick={() => setIsMobileMenuOpen(false)}>
                Wishlist
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}