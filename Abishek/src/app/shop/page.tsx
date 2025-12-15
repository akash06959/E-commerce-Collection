'use client'

import { useState, useEffect, useMemo, useRef, ChangeEvent, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Product } from '@/data/products'
import { useProducts } from '@/context/ProductContext'
import ProductGridCard from '@/components/ProductGridCard'
import FilterSidebar from '@/components/FilterSidebar'
import { X, Search, ChevronDown, SlidersHorizontal } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'rating'

function ShopContent() {
  const searchParams = useSearchParams()
  const { products } = useProducts()

  // --- STATE ---
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [visualProducts, setVisualProducts] = useState<Product[]>([]) // For sorting display
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [sortBy, setSortBy] = useState<SortOption>('recommended')
  const [isSortOpen, setIsSortOpen] = useState(false)

  // Get unique categories from products
  const categories = products && products.length > 0
    ? Array.from(new Set(products.map(p => p.category)))
    : []

  // Calculate max price
  const maxPrice = useMemo(() => {
    if (products && products.length > 0) {
      return Math.ceil(Math.max(...products.map(p => p.price)) * 1.2)
    }
    return 100
  }, [products])

  const [price, setPrice] = useState(10000)
  const priceInitialized = useRef(false)

  // --- FILTER LOGIC ---
  const runFilter = (
    cats: string[],
    priceLimit: number,
    query: string,
    productsToFilter: Product[] = products
  ) => {
    if (!productsToFilter || productsToFilter.length === 0) {
      setFilteredProducts([])
      return
    }

    let result = productsToFilter

    if (cats.length > 0) {
      result = result.filter((p) => cats.includes(p.category))
    }

    result = result.filter((p) => p.price <= priceLimit)

    if (query) {
      result = result.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    }

    setFilteredProducts(result)
  }

  // --- SORT LOGIC ---
  useEffect(() => {
    let sorted = [...filteredProducts]
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        sorted.sort((a, b) => b.rating.rate - a.rating.rate)
        break
      default:
        // recommended - default order
        break
    }
    setVisualProducts(sorted)
  }, [filteredProducts, sortBy])

  // Update price when products load
  useEffect(() => {
    if (products && products.length > 0 && maxPrice > 0 && maxPrice !== 100) {
      if (!priceInitialized.current) {
        setPrice(maxPrice)
        priceInitialized.current = true
      }
    }
  }, [maxPrice, products])

  // --- INITIAL LOAD & URL PARAMS ---
  useEffect(() => {
    if (!products || products.length === 0) return

    const urlCategory = searchParams.get('category')
    if (urlCategory) {
      const categoryExists = products.some(p => p.category === urlCategory)
      if (categoryExists && !selectedCategories.includes(urlCategory)) {
        setSelectedCategories([urlCategory])
      }
    }
  }, [searchParams, products])

  // --- RUN FILTER WHEN INPUTS CHANGE ---
  useEffect(() => {
    if (!products) return
    runFilter(selectedCategories, price, searchQuery, products)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, selectedCategories, price, searchQuery])

  // --- HANDLERS ---
  const handleCategoryChange = (category: string, isChecked: boolean) => {
    const newCats = isChecked
      ? [...selectedCategories, category]
      : selectedCategories.filter(c => c !== category)
    setSelectedCategories(newCats)
  }

  const handlePriceChange = (val: string) => {
    setPrice(Number(val))
  }

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategories([])
    setPrice(maxPrice)
    setSortBy('recommended')
  }

  // Prevent body scroll when filter is open
  useEffect(() => {
    if (isFilterOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => { document.body.style.overflow = 'unset' }
  }, [isFilterOpen])

  return (
    <div className="min-h-screen bg-earth-50">

      {/* --- HEADER --- */}
      <div className="bg-earth-100 pt-12 pb-8 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto space-y-4"
        >
          <p className="text-xs font-sans font-bold tracking-[0.3em] uppercase text-brand-950/40">
            Curated For You
          </p>
          <h1 className="text-4xl md:text-6xl font-serif font-medium text-brand-950">
            The Collection
          </h1>
          <p className="text-brand-950/60 font-sans text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Discover a symphony of scents designed to evoke memory, emotion, and presence.
          </p>
        </motion.div>
      </div>

      {/* --- UTILITY BAR (Sticky) --- */}
      <div className="sticky top-16 md:top-20 z-30 bg-white/80 backdrop-blur-md border-b border-brand-950/5">
        <div className="container mx-auto max-w-7xl px-6 h-16 flex items-center justify-between gap-4">

          {/* Left: Filter Toggle */}
          <button
            onClick={() => setIsFilterOpen(true)}
            className="group flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-widest text-brand-950 hover:text-brand-600 transition-colors"
          >
            <div className="p-2 bg-earth-100 group-hover:bg-brand-950 group-hover:text-earth-50 rounded-full transition-colors">
              <SlidersHorizontal size={14} />
            </div>
            <span className="hidden md:inline">Filter</span>
            {(selectedCategories.length > 0 || price < maxPrice) && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-950 text-[10px] text-white">
                {selectedCategories.length + (price < maxPrice ? 1 : 0)}
              </span>
            )}
          </button>

          {/* Center: Search */}
          <div className="flex-1 max-w-xs md:max-w-md relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={14} className="text-brand-950/30" />
            </div>
            <input
              type="text"
              placeholder="Search essences..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full bg-earth-100/50 hover:bg-earth-100 focus:bg-white rounded-full border border-transparent focus:border-brand-950/10 py-2 pl-10 pr-4 text-xs font-sans tracking-wide text-brand-950 placeholder:text-brand-950/30 focus:outline-none transition-all text-center focus:text-left"
            />
          </div>

          {/* Right: Sort */}
          <div className="relative">
            <button
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-widest text-brand-950 hover:text-brand-600 transition-colors"
            >
              <span className="hidden md:inline text-brand-950/40">Sort:</span>
              <span>
                {sortBy === 'recommended' && 'Recommended'}
                {sortBy === 'price-asc' && 'Price Low'}
                {sortBy === 'price-desc' && 'Price High'}
                {sortBy === 'rating' && 'Top Rated'}
              </span>
              <ChevronDown size={14} className={`transition-transform duration-300 ${isSortOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {isSortOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-full mt-4 w-56 bg-white border border-brand-950/5 shadow-2xl p-2 z-40 rounded-sm"
                >
                  <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-brand-950/30 px-4 py-2">Sort Order</div>
                  {[
                    { label: 'Recommended', value: 'recommended' },
                    { label: 'Price: Low to High', value: 'price-asc' },
                    { label: 'Price: High to Low', value: 'price-desc' },
                    { label: 'Top Rated', value: 'rating' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setSortBy(option.value as SortOption)
                        setIsSortOpen(false)
                      }}
                      className={`w-full text-left px-4 py-3 text-xs font-sans uppercase tracking-wider hover:bg-earth-100 transition-colors rounded-sm ${sortBy === option.value ? 'bg-earth-50 font-bold text-brand-950' : 'text-brand-950/60'}`}
                    >
                      {option.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="container mx-auto max-w-[1920px] px-6 py-8 min-h-[60vh]">
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-12">
          <AnimatePresence mode='popLayout'>
            {visualProducts.length > 0 ? (
              visualProducts.map((product) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProductGridCard product={product} />
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-40 text-center space-y-6 flex flex-col items-center"
              >
                <div className="h-px w-20 bg-brand-950/10 mb-4"></div>
                <p className="text-brand-950/50 font-serif text-2xl italic">
                  "Discovery requires patience. No scents found."
                </p>
                <button
                  onClick={clearFilters}
                  className="inline-block border-b border-brand-950 text-xs font-sans font-bold uppercase tracking-widest text-brand-950 hover:border-transparent transition-all pb-1 mt-4"
                >
                  Reset All Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* --- FILTER DRAWER --- */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
              className="fixed inset-0 bg-brand-950/20 backdrop-blur-sm z-[60]"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 z-[70] w-full max-w-[400px] bg-white shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-8 border-b border-brand-950/5">
                <h2 className="text-2xl font-serif font-medium text-brand-950">Refine Selection</h2>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="p-2 hover:bg-earth-100 rounded-full transition-colors text-brand-950"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8">
                <FilterSidebar
                  categories={categories}
                  selectedCategories={selectedCategories}
                  price={price}
                  maxPrice={maxPrice}
                  onCategoryChange={handleCategoryChange}
                  onPriceChange={(val) => handlePriceChange(val)}
                  showTitle={false}
                />
              </div>

              <div className="p-8 border-t border-brand-950/5 bg-earth-50">
                <button
                  onClick={() => {
                    clearFilters()
                    setIsFilterOpen(false)
                  }}
                  className="w-full py-3 mb-3 text-xs font-sans font-bold uppercase tracking-widest text-brand-950/40 hover:text-brand-950 transition-colors"
                >
                  Clear All Filters
                </button>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="w-full py-4 bg-brand-950 text-earth-50 text-xs font-sans font-bold uppercase tracking-widest hover:bg-brand-900 transition-colors shadow-lg shadow-brand-950/20"
                >
                  Show {filteredProducts.length} Results
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  )
}

export default function Shop() {
  return (
    <Suspense fallback={
      <div className="h-screen w-full flex items-center justify-center bg-earth-50">
        <div className="text-brand-950 font-serif animate-pulse">Loading Collection...</div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  )
}
