'use client'

import { useState, useEffect, ChangeEvent, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { products, Product } from '@/data/products'
import ProductGridCard from '@/components/ProductGridCard'
import ProductCard from '@/components/ProductCard'
import FilterSidebar from '@/components/FilterSidebar'
import { Filter, X, Search, Grid, List } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

type GenderTab = 'Men' | 'Women'
type ViewMode = 'grid' | 'list'

function ShopContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  
  // --- STATE ---
  const [activeGender, setActiveGender] = useState<GenderTab>('Men')
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [price, setPrice] = useState(1000)
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<ViewMode>('grid')

  const categories = ['Shirts', 'Jeans', 'Kurtas', 'Skirts']

  // --- FILTER LOGIC ---
  const runFilter = (
    gender: GenderTab,
    cats: string[],
    priceLimit: number,
    query: string
  ) => {
    let result = products.filter((p) => p.gender === gender)

    if (cats.length > 0) {
      result = result.filter((p) => cats.includes(p.category))
    }

    result = result.filter((p) => p.price <= priceLimit)

    if (query) {
      result = result.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    }

    setFilteredProducts(result)
    console.log('Filtered products:', result.length, 'for gender:', gender)
  }

  // --- INITIAL LOAD ---
  useEffect(() => {
    const urlCategory = searchParams.get('category')
    const urlGender = searchParams.get('gender')

    let currentGender: GenderTab = 'Men'
    if (urlGender === 'Men' || urlGender === 'Women') {
      currentGender = urlGender as GenderTab
      setActiveGender(currentGender)
    } else {
      setActiveGender('Men')
    }
    
    if (urlCategory && categories.includes(urlCategory)) {
      setSelectedCategories([urlCategory])
      setShowFilters(true)
      runFilter(currentGender, [urlCategory], price, '')
    } else {
      setSelectedCategories([])
      runFilter(currentGender, [], price, '')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]) 

  // --- HANDLERS ---
  const handleGenderChange = (gender: GenderTab) => {
    setActiveGender(gender)
    runFilter(gender, selectedCategories, price, searchQuery)
  }

  const handleCategoryChange = (category: string, isChecked: boolean) => {
    const newCats = isChecked 
      ? [...selectedCategories, category] 
      : selectedCategories.filter(c => c !== category)
    
    setSelectedCategories(newCats)
    runFilter(activeGender, newCats, price, searchQuery)
  }

  const handlePriceChange = (val: string) => {
    const p = Number(val)
    setPrice(p)
    runFilter(activeGender, selectedCategories, p, searchQuery)
  }

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value
    setSearchQuery(q)
    runFilter(activeGender, selectedCategories, price, q)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Gender Selection */}
      <div className="bg-black text-white py-16 mt-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Shop {activeGender}&apos;s Collection
            </h1>
            <p className="text-gray-300 text-lg">
              Discover premium fashion for {activeGender.toLowerCase()}
            </p>
          </motion.div>

          {/* New Gender Selection Style */}
          <div className="flex justify-center gap-4">
            {(['Men', 'Women'] as GenderTab[]).map((gender) => (
              <motion.button
                key={gender}
                onClick={() => handleGenderChange(gender)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 ${
                  activeGender === gender
                    ? 'bg-white text-black shadow-2xl'
                    : 'bg-gray-900 text-gray-300 hover:bg-gray-800 hover:text-white border-2 border-transparent'
                }`}
              >
                {gender}
                {activeGender === gender && (
                  <motion.div
                    layoutId="activeGender"
                    className="absolute inset-0 bg-white rounded-lg"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{gender}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Search and Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 w-full lg:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder={`Search ${activeGender}...`}
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
              />
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'grid' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Grid size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'list' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                <List size={20} />
              </button>
            </div>

            {/* Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                showFilters
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
              }`}
            >
              {showFilters ? <X size={20} /> : <Filter size={20} />}
              <span>Filters</span>
            </button>
          </div>
        </div>

        <div className="flex items-start gap-6">
          {/* Filter Sidebar */}
          <AnimatePresence>
            {showFilters && (
              <>
                {/* Mobile Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                  onClick={() => setShowFilters(false)}
                />
                
                {/* Mobile Filter Drawer */}
                <motion.div
                  initial={{ x: -300 }}
                  animate={{ x: 0 }}
                  exit={{ x: -300 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="fixed top-0 left-0 bottom-0 z-50 w-3/4 max-w-xs bg-white p-6 shadow-2xl overflow-y-auto lg:hidden"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold">Filters</h2>
                    <button onClick={() => setShowFilters(false)} className="p-2 bg-gray-100 rounded-full">
                      <X size={20} />
                    </button>
                  </div>
                  <FilterSidebar
                    categories={categories}
                    selectedCategories={selectedCategories}
                    price={price}
                    onCategoryChange={handleCategoryChange}
                    onPriceChange={handlePriceChange}
                  />
                </motion.div>

                {/* Desktop Sidebar */}
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 280, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="hidden lg:block flex-shrink-0 overflow-hidden"
                >
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <FilterSidebar
                      categories={categories}
                      selectedCategories={selectedCategories}
                      price={price}
                      onCategoryChange={handleCategoryChange}
                      onPriceChange={handlePriceChange}
                    />
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Products Section */}
          <div className="flex-1 min-w-0">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-gray-600 font-medium">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
              </p>
            </div>

            {/* Products Grid/List */}
            {filteredProducts.length > 0 ? (
              <motion.div
                layout
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                    : 'flex flex-col gap-4'
                }
              >
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    {viewMode === 'grid' ? (
                      <ProductGridCard product={product} />
                    ) : (
                      <ProductCard product={product} />
                    )}
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-xl border-2 border-dashed border-gray-200 py-20 text-center"
              >
                <p className="text-lg text-gray-500 mb-4">No products found.</p>
                <button
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedCategories([])
                    setPrice(1000)
                    runFilter(activeGender, [], 1000, '')
                  }}
                  className="px-6 py-2 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
                >
                  Clear filters
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Shop() {
  return (
    <Suspense fallback={<div className="p-20 text-center text-gray-400">Loading Shop...</div>}>
      <ShopContent />
    </Suspense>
  )
}
