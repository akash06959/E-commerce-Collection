'use client'

import { useState, Suspense, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { products, Product } from '@/data/products'
import ProductGridCard from '@/components/ProductGridCard'
import { motion, AnimatePresence } from 'framer-motion'
import { Filter, X, SlidersHorizontal } from 'lucide-react'

// --- Component for the main shop content ---
function ShopContent() {
  const searchParams = useSearchParams()
  const initialGender = searchParams.get('gender')
  const initialCategory = searchParams.get('category')

  const [selectedGender, setSelectedGender] = useState<'Men' | 'Women'>('Men')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [showFilters, setShowFilters] = useState(false)

  // Sync state with URL params on load/change
  useEffect(() => {
    if (initialGender && (initialGender === 'Men' || initialGender === 'Women')) {
      setSelectedGender(initialGender)
    } else {
      setSelectedGender('Men')
    }

    if (initialCategory) {
      setSelectedCategory(initialCategory)
    } else {
      setSelectedCategory('All')
    }
  }, [initialGender, initialCategory])

  // -- Extract Unique Categories based on active Gender --
  const categories = ['All', ...Array.from(new Set(
    products
      .filter(p => p.gender === selectedGender)
      .map(p => p.category)
  ))]

  // -- Filter Logic --
  // We filter purely on the client side for this demo.
  const filteredProducts = products.filter(product => {
    // Strict equality since we no longer support 'All' gender view
    const matchesGender = product.gender === selectedGender
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    return matchesGender && matchesCategory
  })

  return (
    <div className="min-h-screen bg-white">

      {/* --- Shop Header --- */}
      <div className="bg-stone-50 border-b border-stone-200 mt-40">
        <div className="container mx-auto px-4 py-16 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-black mb-4 tracking-tight"
          >
            The Collection
          </motion.h1>
          <p className="text-gray-600 max-w-xl mx-auto text-lg">
            Explore our meticulously crafted garments, designed for comfort and style.
          </p>
        </div>
      </div>

      {/* --- Main Content Area --- */}
      <div className="container mx-auto px-4 py-8 max-w-7xl">

        {/* --- Toolbar / Mobile Filter Toggle --- */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4 sticky top-16 z-30 bg-white/80 backdrop-blur-md p-2 rounded-xl border border-gray-100 shadow-sm">

          {/* Gender Tabs */}
          <div className="flex p-1 bg-gray-100 rounded-lg">
            {(['Men', 'Women'] as const).map((gender) => (
              <button
                key={gender}
                onClick={() => setSelectedGender(gender)}
                className={`px-6 py-2 rounded-md text-sm font-bold transition-all ${selectedGender === gender
                  ? 'bg-white text-black shadow-sm'
                  : 'text-gray-500 hover:text-black'
                  }`}
              >
                {gender}
              </button>
            ))}
          </div>

          {/* Results Count & Filter Toggle */}
          <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
            <span className="text-sm font-medium text-gray-500">
              {filteredProducts.length} Results
            </span>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg text-sm font-bold"
            >
              <Filter size={16} /> Filters
            </button>
          </div>
        </div>

        <div className="flex gap-8 items-start">

          {/* --- Sidebar (Desktop) --- */}
          <div className="hidden md:block w-64 flex-shrink-0 sticky top-32">
            <div className="mb-8">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                <SlidersHorizontal size={16} /> Categories
              </h3>
              <div className="flex flex-col gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${selectedCategory === cat
                      ? 'bg-black text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* --- Products Grid --- */}
          <div className="flex-1 w-full">
            {filteredProducts.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6"
              >
                <AnimatePresence>
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ProductGridCard product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="py-20 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                <p className="text-gray-500 text-lg">No products match your selection.</p>
                <button
                  onClick={() => { setSelectedGender('Men'); setSelectedCategory('All'); }}
                  className="mt-4 px-6 py-2 bg-black text-white rounded-full text-sm font-bold hover:bg-gray-800"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>

        </div>

        {/* --- Mobile Sidebar Overlay --- */}
        <AnimatePresence>
          {showFilters && (
            <>
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-40 md:hidden"
                onClick={() => setShowFilters(false)}
              />
              <motion.div
                initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="fixed top-0 right-0 bottom-0 w-80 bg-white z-50 p-6 shadow-2xl md:hidden overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-xl font-bold">Filters</h2>
                  <button onClick={() => setShowFilters(false)} className="p-2 bg-gray-100 rounded-full">
                    <X size={20} />
                  </button>
                </div>

                <h3 className="font-bold mb-4">Categories</h3>
                <div className="flex flex-col gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => { setSelectedCategory(cat); setShowFilters(false); }}
                      className={`text-left px-4 py-3 rounded-xl font-medium ${selectedCategory === cat
                        ? 'bg-black text-white'
                        : 'bg-gray-50 text-gray-900 border border-gray-100'
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </div>
  )
}

export default function Shop() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <ShopContent />
    </Suspense>
  )
}
