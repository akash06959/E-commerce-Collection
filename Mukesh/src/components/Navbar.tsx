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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? 'bg-earth-50/95 backdrop-blur-xl shadow-md border-b border-brand-200/50'
          : 'bg-earth-50 border-b border-brand-100/30'
          }`}
      >
        <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-brand-600 text-white p-2.5 rounded-xl shadow-lg shadow-brand-500/20 group-hover:scale-110 transition-transform duration-300">
              <Sparkles size={20} fill="currentColor" />
            </div>
            <span className="text-2xl font-black text-ink tracking-tight font-sans">
              Mukesh
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8 text-sm font-bold text-gray-500 font-sans">
            <Link href="/" className="hover:text-brand-600 transition-colors">
              Home
            </Link>
            <Link href="/shop" className="hover:text-brand-600 transition-colors">
              Shop
            </Link>
          </div>

          <form onSubmit={handleSearch} className="hidden lg:flex flex-1 max-w-md relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400 group-focus-within:text-brand-600 transition-colors" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search wellness..."
              className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 hover:bg-white hover:border-brand-300 focus:bg-white focus:border-brand-500 rounded-full text-sm transition-all shadow-sm focus:shadow-md focus:outline-none focus:ring-4 focus:ring-brand-500/10 text-ink"
            />
          </form>

          <div className="flex items-center gap-4 sm:gap-6">

            <Link href="/wishlist" className="relative group text-gray-500 hover:text-rose-500 transition-colors">
              <motion.div whileTap={{ scale: 0.9 }}>
                <Heart size={24} strokeWidth={2} />
              </motion.div>
              <AnimatePresence>
                {wishlist.length > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full ring-2 ring-white"
                  >
                    {wishlist.length}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            <Link href="/cart" className="relative group text-gray-500 hover:text-brand-600 transition-colors">
              <motion.div whileTap={{ scale: 0.9 }}>
                <ShoppingCart size={24} strokeWidth={2} />
              </motion.div>
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 bg-brand-600 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full ring-2 ring-white"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            <button
              className="md:hidden text-ink hover:text-brand-600 transition-colors"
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
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-20 left-0 right-0 bg-earth-50/98 backdrop-blur-md border-b border-brand-200/50 shadow-xl z-40 md:hidden overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-4">
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full bg-gray-50 pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-600 focus:outline-none"
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </form>
              <Link href="/" className="text-lg font-medium text-ink py-2 border-b border-gray-50 hover:text-brand-600" onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </Link>
              <Link href="/shop" className="text-lg font-medium text-ink py-2 border-b border-gray-50 hover:text-brand-600" onClick={() => setIsMobileMenuOpen(false)}>
                Shop
              </Link>
              <Link href="/wishlist" className="text-lg font-medium text-ink py-2 flex justify-between hover:text-brand-600" onClick={() => setIsMobileMenuOpen(false)}>
                Wishlist <span className="text-rose-500 font-bold">{wishlist.length}</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}