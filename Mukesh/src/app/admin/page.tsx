'use client'

import { useState, FormEvent } from 'react'
import { useProducts } from '@/context/ProductContext'
import { Product } from '@/data/products'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X, Edit2, Trash2, Save } from 'lucide-react'
import { toast } from 'sonner'

export default function AdminPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts()
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    image: '',
    category: '',
    description: '',
    ratingRate: '4.5',
    ratingCount: '0',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null)

  const categories = [
    'Vitality',
    'Stress Relief',
    'Pain Relief',
    'Grooming',
    'Skin Care',
    'Hair Care',
    'Wellness',
  ]

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      image: '',
      category: '',
      description: '',
      ratingRate: '4.5',
      ratingCount: '0',
    })
    setEditingId(null)
  }

  const loadProductForEdit = (product: Product) => {
    setFormData({
      name: product.name,
      price: product.price.toString(),
      image: product.image,
      category: product.category,
      description: product.description,
      ratingRate: product.rating.rate.toString(),
      ratingCount: product.rating.count.toString(),
    })
    setEditingId(product.id)
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Validate required fields
      if (!formData.name || !formData.price || !formData.image || !formData.category || !formData.description) {
        toast.error('Please fill in all required fields')
        setIsSubmitting(false)
        return
      }

      const price = parseFloat(formData.price)
      if (isNaN(price) || price <= 0) {
        toast.error('Please enter a valid price')
        setIsSubmitting(false)
        return
      }

      const ratingRate = parseFloat(formData.ratingRate)
      const ratingCount = parseInt(formData.ratingCount)

      if (isNaN(ratingRate) || ratingRate < 0 || ratingRate > 5) {
        toast.error('Rating must be between 0 and 5')
        setIsSubmitting(false)
        return
      }

      if (isNaN(ratingCount) || ratingCount < 0) {
        toast.error('Rating count must be a positive number')
        setIsSubmitting(false)
        return
      }

      const productData = {
        name: formData.name.trim(),
        price: price,
        image: formData.image.trim(),
        category: formData.category,
        description: formData.description.trim(),
        rating: {
          rate: ratingRate,
          count: ratingCount,
        },
      }

      if (editingId) {
        // Update existing product
        updateProduct(editingId, productData)
        toast.success('Product updated successfully!')
      } else {
        // Add new product
        addProduct(productData)
        toast.success('Product added successfully!')
      }

      // Reset form
      resetForm()
    } catch (error) {
      toast.error(editingId ? 'Failed to update product. Please try again.' : 'Failed to add product. Please try again.')
      console.error('Error saving product:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = (id: number) => {
    deleteProduct(id)
    toast.success('Product deleted successfully!')
    setDeleteConfirmId(null)
    if (editingId === id) {
      resetForm()
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 mt-20 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-lg p-8"
      >
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Admin Panel</h1>
          <p className="text-gray-600">
            {editingId ? 'Edit product' : 'Add new products to your Ayurveda shop'}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Total Products: <span className="font-semibold">{products.length}</span>
          </p>
          {editingId && (
            <button
              onClick={resetForm}
              className="mt-4 text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1"
            >
              <X size={16} />
              Cancel editing
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Product Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
              Product Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              placeholder="e.g., Himalayan Shilajit Resin"
            />
          </div>

          {/* Price and Category Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="price" className="block text-sm font-semibold text-gray-700 mb-2">
                Price ($) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                placeholder="45.00"
              />
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-2">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all bg-white"
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label htmlFor="image" className="block text-sm font-semibold text-gray-700 mb-2">
              Image URL <span className="text-red-500">*</span>
            </label>
            <input
              type="url"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              placeholder="https://images.unsplash.com/photo-..."
            />
            {formData.image && (
              <div className="mt-3">
                <img
                  src={formData.image}
                  alt="Preview"
                  className="w-32 h-32 object-cover rounded-lg border border-gray-200"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none"
              placeholder="Enter product description..."
            />
          </div>

          {/* Rating Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="ratingRate" className="block text-sm font-semibold text-gray-700 mb-2">
                Rating (0-5)
              </label>
              <input
                type="number"
                id="ratingRate"
                name="ratingRate"
                value={formData.ratingRate}
                onChange={handleChange}
                min="0"
                max="5"
                step="0.1"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                placeholder="4.5"
              />
            </div>

            <div>
              <label htmlFor="ratingCount" className="block text-sm font-semibold text-gray-700 mb-2">
                Rating Count
              </label>
              <input
                type="number"
                id="ratingCount"
                name="ratingCount"
                value={formData.ratingCount}
                onChange={handleChange}
                min="0"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                placeholder="0"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4 flex gap-3">
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-300 focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all"
              >
                <X size={20} />
                <span>Cancel</span>
              </button>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`${editingId ? 'flex-1' : 'w-full'} flex items-center justify-center gap-2 px-6 py-4 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>{editingId ? 'Updating...' : 'Adding...'}</span>
                </>
              ) : (
                <>
                  {editingId ? <Save size={20} /> : <Plus size={20} />}
                  <span>{editingId ? 'Update Product' : 'Add Product'}</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Products List with Edit/Delete */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Current Products ({products.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`bg-gray-50 rounded-lg p-4 border-2 transition-all ${
                  editingId === product.id ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200'
                }`}
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-32 object-cover rounded-lg mb-2"
                  />
                  {editingId === product.id && (
                    <div className="absolute top-2 right-2 bg-indigo-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                      Editing
                    </div>
                  )}
                </div>
                <h3 className="font-semibold text-sm text-gray-900 truncate mb-1">{product.name}</h3>
                <p className="text-indigo-600 font-bold mb-1">${product.price.toFixed(2)}</p>
                <p className="text-xs text-gray-500 mb-3">{product.category}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => loadProductForEdit(product)}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-indigo-600 text-white text-xs font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    <Edit2 size={14} />
                    Edit
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(product.id)}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-red-600 text-white text-xs font-semibold rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </motion.div>
            ))}
            {products.length === 0 && (
              <div className="col-span-full text-center py-12 text-gray-500">
                <p>No products yet. Add your first product above!</p>
              </div>
            )}
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        <AnimatePresence>
          {deleteConfirmId && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-50"
                onClick={() => setDeleteConfirmId(null)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
              >
                <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Product?</h3>
                  <p className="text-gray-600 mb-6">
                    Are you sure you want to delete this product? This action cannot be undone.
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setDeleteConfirmId(null)}
                      className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleDelete(deleteConfirmId)}
                      className="flex-1 px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
