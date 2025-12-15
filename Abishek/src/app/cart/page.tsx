'use client';

import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ShieldCheck,
  Truck,
  ArrowRight,
  ArrowLeft
} from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { toast } from 'sonner'
import { Product } from '@/data/products'

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart()

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )
  const shipping = subtotal > 150 ? 0 : 12
  const tax = subtotal * 0.08
  const total = subtotal + tax + shipping

  const handleRemove = (productId: number, productName: string) => {
    removeFromCart(productId);
    toast.error(`Removed ${productName} from cart.`, { duration: 2000 });
  }

  const handleUpdateQuantity = (productId: number, productName: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      updateQuantity(productId, newQuantity);
      toast.error(`Removed ${productName} from cart.`, { duration: 2000 });
    } else {
      updateQuantity(productId, newQuantity);
    }
  }

  if (cart.length === 0) {
    return (
      <div className="bg-earth-50 min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="font-serif text-3xl md:text-5xl text-brand-950 mb-6">Your Cart is Empty</h1>
        <p className="text-brand-950/60 font-sans text-sm md:text-base max-w-md mb-10 leading-relaxed">
          It seems you haven't discovered your signature scent yet. Explore our collection to find the one.
        </p>
        <Link
          href="/shop"
          className="bg-brand-950 text-white h-14 px-10 font-sans font-bold text-xs uppercase tracking-widest hover:bg-brand-900 transition-all flex items-center gap-3 shadow-lg shadow-brand-950/20"
        >
          Explore Collection
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-earth-50 min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-center justify-between mb-16 border-b border-brand-950/10 pb-6">
          <h1 className="font-serif text-4xl text-brand-950">Your Selection</h1>
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-brand-950/60">
            {cart.length} {cart.length === 1 ? 'Item' : 'Items'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 lg:gap-24">

          {/* Cart Items List */}
          <div className="space-y-0">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                  className="group flex flex-col sm:flex-row gap-6 py-8 border-b border-brand-950/10 last:border-0"
                >
                  {/* Product Image */}
                  <div className="relative aspect-[3/4] w-full sm:w-32 bg-white p-2 border border-brand-950/10 shadow-sm shrink-0">
                    <div className="relative w-full h-full bg-earth-100 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover object-center"
                      />
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <Link href={`/product/${item.id}`} className="font-serif text-xl text-brand-950 hover:text-brand-700 transition-colors">
                          {item.name}
                        </Link>
                        <p className="font-sans font-medium text-lg text-brand-950">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                      <p className="text-brand-950/50 text-[10px] uppercase tracking-widest font-bold font-sans mb-4">{item.category}</p>
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="inline-flex items-center border border-brand-950/20 px-3 h-10 w-32 justify-between">
                        <button
                          onClick={() => handleUpdateQuantity(item.id, item.name, item.quantity - 1)}
                          className="text-brand-950/40 hover:text-brand-950 transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="font-sans text-sm font-medium text-brand-950">{item.quantity}</span>
                        <button
                          onClick={() => handleUpdateQuantity(item.id, item.name, item.quantity + 1)}
                          className="text-brand-950/40 hover:text-brand-950 transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        onClick={() => handleRemove(item.id, item.name)}
                        className="text-xs font-sans font-bold uppercase tracking-widest text-red-900/40 hover:text-red-800 transition-colors flex items-center gap-2"
                      >
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Checkout Summary */}
          <aside className="lg:sticky lg:top-32 h-fit">
            <div className="bg-white p-8 border border-brand-950/10 shadow-xl shadow-brand-950/5 space-y-8">
              <h2 className="font-serif text-2xl text-brand-950 mb-6">Order Summary</h2>

              <div className="space-y-4">
                <div className="flex justify-between text-brand-950/70 font-sans text-sm">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-brand-950/70 font-sans text-sm">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-brand-950/70 font-sans text-sm pb-4 border-b border-brand-950/10">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-baseline pt-2">
                  <span className="font-serif text-xl text-brand-950">Total</span>
                  <span className="font-sans font-medium text-xl text-brand-950">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <Link
                  href="/checkout"
                  className="w-full bg-brand-950 text-white h-14 font-sans font-bold text-xs uppercase tracking-widest hover:bg-brand-900 transition-all flex items-center justify-center gap-3 shadow-lg shadow-brand-950/20"
                >
                  Proceed to Checkout <ArrowRight size={16} />
                </Link>
                <Link
                  href="/shop"
                  className="w-full bg-transparent text-brand-950 border border-brand-950/20 h-12 font-sans font-bold text-[10px] uppercase tracking-widest hover:border-brand-950 transition-all flex items-center justify-center gap-2"
                >
                  Continue Shopping
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-4 pt-6 text-[10px] font-sans font-bold uppercase tracking-wider text-brand-950/50">
                <div className="flex items-center gap-3">
                  <Truck size={16} /> Free shipping over $150
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck size={16} /> Secure Checkout
                </div>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  )
}