'use client';

import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, X, ArrowRight, ShoppingBag } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart()
  const router = useRouter()

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const shipping = subtotal > 150 ? 0 : 12
  const total = subtotal + shipping // Simplified for clean look

  const handleUpdate = (id: number, val: number) => {
    if (val < 1) return removeFromCart(id);
    updateQuantity(id, val);
  }

  if (cart.length === 0) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-stone-100">
        <h1 className="font-serif text-4xl mb-4 text-stone-400">Your bag is empty.</h1>
        <Link href="/shop" className="text-black border-b border-black pb-1 hover:pb-2 transition-all">Start Shopping</Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white pt-28 pb-12">
      <div className="container mx-auto px-6 max-w-[1600px]">

        <div className="grid lg:grid-cols-[1fr_400px] gap-20">
          {/* Left Column: Items */}
          <div>
            <div className="flex items-end justify-between mb-12 border-b border-black pb-6">
              <h1 className="text-6xl font-serif tracking-tighter">Shopping Bag.</h1>
              <span className="text-xl font-medium">({cart.length})</span>
            </div>

            <div className="space-y-0">
              {cart.map((item) => (
                <div key={item.id} className="group relative grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr_auto] gap-8 py-12 border-b border-gray-100 last:border-0 hover:bg-stone-50 transition-colors px-4 -mx-4 rounded-xl">

                  {/* Image */}
                  <div className="relative aspect-[3/4] bg-gray-200">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>

                  {/* Details */}
                  <div className="py-2 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="text-2xl font-serif text-gray-900 mb-2">{item.name}</h3>
                        <button onClick={() => removeFromCart(item.id)} className="md:hidden text-gray-400 p-2"><X size={20} /></button>
                      </div>
                      <p className="text-gray-500">{item.category} — {item.gender}</p>
                    </div>

                    <div className="flex items-center gap-8 mt-auto">
                      <div className="flex items-center gap-4">
                        <button onClick={() => handleUpdate(item.id, item.quantity - 1)} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition-colors"><Minus size={12} /></button>
                        <span className="w-4 text-center font-medium">{item.quantity}</span>
                        <button onClick={() => handleUpdate(item.id, item.quantity + 1)} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition-colors"><Plus size={12} /></button>
                      </div>
                      <p className="font-serif text-xl">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>

                  {/* Desktop Remove */}
                  <div className="hidden md:flex flex-col justify-between items-end py-2">
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-black transition-colors"><X size={24} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Sticky Summary */}
          <div className="lg:sticky lg:top-32 h-fit">
            <div className="bg-stone-100 p-10 rounded-3xl">
              <h2 className="font-serif text-3xl mb-8">Summary</h2>

              <div className="space-y-4 mb-8 text-lg">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping}`}</span>
                </div>
              </div>

              <div className="flex justify-between text-2xl font-serif border-t border-gray-300 pt-6 mb-10">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button
                onClick={() => router.push('/checkout')}
                className="w-full bg-black text-white py-6 rounded-full font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
              >
                Checkout <ArrowRight size={20} />
              </button>

              <p className="text-center text-xs text-gray-400 mt-6 uppercase tracking-widest">Secure Checkout</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}