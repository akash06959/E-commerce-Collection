'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { Product, products as defaultProducts } from '@/data/products'

interface ProductContextType {
  products: Product[]
  addProduct: (product: Omit<Product, 'id'>) => void
  updateProduct: (id: number, product: Partial<Product>) => void
  deleteProduct: (id: number) => void
}

const ProductContext = createContext<ProductContextType | null>(null)

export const ProductProvider = ({ children }: { children: React.ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([])

  // Load products from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedProducts = localStorage.getItem('products')
      if (storedProducts) {
        try {
          const parsed = JSON.parse(storedProducts)
          // Check if parsed is an array and has items, otherwise use default products
          if (Array.isArray(parsed) && parsed.length > 0) {
            setProducts(parsed)
          } else {
            // If empty array or invalid, use default products
            setProducts(defaultProducts)
            localStorage.setItem('products', JSON.stringify(defaultProducts))
          }
        } catch (error) {
          console.error("Failed to parse products", error)
          // If parsing fails, use default products
          setProducts(defaultProducts)
          localStorage.setItem('products', JSON.stringify(defaultProducts))
        }
      } else {
        // Initialize with default products
        setProducts(defaultProducts)
        localStorage.setItem('products', JSON.stringify(defaultProducts))
      }
    }
  }, [])

  // Save products to localStorage whenever they change
  useEffect(() => {
    if (typeof window !== 'undefined' && products.length > 0) {
      localStorage.setItem('products', JSON.stringify(products))
    }
  }, [products])

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newId = products.length > 0 
      ? Math.max(...products.map(p => p.id)) + 1 
      : 1
    
    const newProduct: Product = {
      ...productData,
      id: newId,
    }
    
    setProducts([...products, newProduct])
  }

  const updateProduct = (id: number, productData: Partial<Product>) => {
    setProducts(
      products.map((product) =>
        product.id === id ? { ...product, ...productData } : product
      )
    )
  }

  const deleteProduct = (id: number) => {
    setProducts(products.filter((product) => product.id !== id))
  }

  return (
    <ProductContext.Provider
      value={{ products, addProduct, updateProduct, deleteProduct }}
    >
      {children}
    </ProductContext.Provider>
  )
}

export const useProducts = () => {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error("useProducts must be used within a ProductProvider")
  }
  return context
}

export default ProductProvider
