'use client'

interface FilterSidebarProps {
  categories: string[]
  selectedCategories: string[]
  price: number
  maxPrice?: number
  onCategoryChange: (category: string, isChecked: boolean) => void
  onPriceChange: (price: string) => void
  showTitle?: boolean
}

export default function FilterSidebar({
  categories,
  selectedCategories,
  price,
  maxPrice = 1000,
  onCategoryChange,
  onPriceChange,
  showTitle = true,
}: FilterSidebarProps) {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-left-4 duration-700">
      {showTitle && (
        <div className="border-b border-brand-950/10 pb-6">
          <h2 className="text-2xl font-serif font-medium text-brand-950">Filtration</h2>
        </div>
      )}

      <div>
        <h3 className="mb-6 text-xs font-sans font-bold uppercase tracking-[0.2em] text-brand-950/40">
          Collection
        </h3>
        <div className="space-y-4">
          {categories.map((category) => (
            <label key={category} className="group flex cursor-pointer items-center">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  value={category}
                  checked={selectedCategories.includes(category)}
                  onChange={(e) => onCategoryChange(category, e.target.checked)}
                  className="peer h-4 w-4 cursor-pointer appearance-none border border-brand-950/20 bg-transparent transition-all checked:border-brand-950 checked:bg-brand-950 hover:border-brand-950/50"
                />
                <svg
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity peer-checked:opacity-100"
                  width="10"
                  height="10"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10 3L4.5 8.5L2 6"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span
                className={`ml-4 text-sm font-sans tracking-wide transition-colors ${selectedCategories.includes(category)
                  ? 'text-brand-950 font-medium'
                  : 'text-brand-950/60 group-hover:text-brand-950'
                  }`}
              >
                {category}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-brand-950/40">
            Price Range
          </h3>
          <span className="text-sm font-serif font-medium text-brand-950">${price}</span>
        </div>
        <input
          type="range"
          min="0"
          max={maxPrice}
          step={maxPrice > 100 ? 10 : 1}
          value={price}
          onChange={(e) => onPriceChange(e.target.value)}
          className="h-px w-full cursor-pointer appearance-none bg-brand-950/10 accent-brand-950"
        />
        <div className="mt-3 flex justify-between text-[10px] font-sans tracking-wider text-brand-950/40 uppercase">
          <span>$0</span>
          <span>${maxPrice}+</span>
        </div>
      </div>
    </div>
  )
}
