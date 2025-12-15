'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { CreditCard, ShieldCheck, Check, ArrowRight, ShoppingBag, Truck } from 'lucide-react'
import Image from 'next/image'

interface FormErrors {
  name?: string
  email?: string
  address?: string
  cardNumber?: string
  expiryDate?: string
  cvv?: string
}

const checkoutSteps = ['Cart', 'Details', 'Payment', 'Done']

export default function Checkout() {
  const { cart, clearCart } = useCart()
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const validateCardNumber = (cardNumber: string) =>
    /^\d{13,19}$/.test(cardNumber.replace(/\s/g, ''))
  const validateExpiryDate = (expiryDate: string) => /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryDate)
  const validateCVV = (cvv: string) => /^\d{3,4}$/.test(cvv)

  const formatCardNumber = (value: string) =>
    value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19)
  const formatExpiryDate = (value: string) =>
    value
      .replace(/\D/g, '')
      .replace(/^(\d{2})(\d)/, '$1/$2')
      .slice(0, 5)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    let formattedValue = value

    if (name === 'cardNumber') formattedValue = formatCardNumber(value)
    else if (name === 'expiryDate') formattedValue = formatExpiryDate(value)
    else if (name === 'cvv') formattedValue = value.replace(/\D/g, '').slice(0, 4)

    setFormData((prev) => ({ ...prev, [name]: formattedValue }))
    if (errors[name as keyof FormErrors]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim() || !validateEmail(formData.email))
      newErrors.email = 'Valid email required'
    if (!formData.address.trim()) newErrors.address = 'Address required'
    if (!formData.cardNumber || !validateCardNumber(formData.cardNumber))
      newErrors.cardNumber = 'Valid card required'
    if (!formData.expiryDate || !validateExpiryDate(formData.expiryDate))
      newErrors.expiryDate = 'Valid expiry required'
    if (!formData.cvv || !validateCVV(formData.cvv)) newErrors.cvv = 'Valid CVV required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (cart.length === 0) return
    if (!validateForm()) return

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    clearCart()
    router.push('/order-success')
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

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  return (
    <div className="bg-earth-50 min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-12 border-b border-brand-950/10 pb-6">
          <h1 className="font-serif text-4xl text-brand-950">Secure Checkout</h1>
        </div>

        <div className="flex justify-between max-w-md mb-16">
          {checkoutSteps.map((step, index) => (
            <div key={step} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-sans transition-colors ${index <= 2 ? 'bg-brand-950 text-white' : 'bg-brand-950/10 text-brand-950/40'
                  }`}
              >
                {index < 2 ? <Check size={14} /> : index + 1}
              </div>
              <span
                className={`text-xs font-bold uppercase tracking-widest font-sans transition-colors ${index <= 2 ? 'text-brand-950' : 'text-brand-950/40'
                  }`}
              >
                {step}
              </span>
            </div>
          ))}
        </div>

        <div className="grid gap-16 lg:grid-cols-3">
          {/* LEFT: FORM */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-12">
              {/* Shipping Section */}
              <section className="bg-white p-8 border border-brand-950/10 shadow-xl shadow-brand-950/5">
                <h2 className="text-xl font-serif text-brand-950 mb-8 flex items-center gap-3">
                  <span className="w-1 h-6 bg-brand-950 block"></span>
                  Shipping Details
                </h2>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-950/50 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full bg-earth-50/50 border ${errors.name ? 'border-red-500' : 'border-brand-950/10'
                        } px-4 py-4 outline-none focus:border-brand-950 transition-colors font-sans text-brand-950 text-sm placeholder:text-brand-950/30`}
                      placeholder="John Doe"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-[10px] uppercase font-bold tracking-wider mt-2">{errors.name}</p>
                    )}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-950/50 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full bg-earth-50/50 border ${errors.email ? 'border-red-500' : 'border-brand-950/10'
                        } px-4 py-4 outline-none focus:border-brand-950 transition-colors font-sans text-brand-950 text-sm placeholder:text-brand-950/30`}
                      placeholder="john@example.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-[10px] uppercase font-bold tracking-wider mt-2">{errors.email}</p>
                    )}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-950/50 mb-2">
                      Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className={`w-full bg-earth-50/50 border ${errors.address ? 'border-red-500' : 'border-brand-950/10'
                        } px-4 py-4 outline-none focus:border-brand-950 transition-colors font-sans text-brand-950 text-sm placeholder:text-brand-950/30`}
                      placeholder="123 Main St"
                    />
                    {errors.address && (
                      <p className="text-red-500 text-[10px] uppercase font-bold tracking-wider mt-2">{errors.address}</p>
                    )}
                  </div>
                </div>
              </section>

              {/* Payment Section */}
              <section className="bg-white p-8 border border-brand-950/10 shadow-xl shadow-brand-950/5">
                <h2 className="text-xl font-serif text-brand-950 mb-8 flex items-center gap-3">
                  <span className="w-1 h-6 bg-brand-950 block"></span>
                  Payment Method
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-950/50 mb-2">
                      Card Number
                    </label>
                    <div className="relative">
                      <CreditCard className="absolute left-4 top-4 text-brand-950/40" size={20} />
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        maxLength={19}
                        className={`w-full bg-earth-50/50 border ${errors.cardNumber ? 'border-red-500' : 'border-brand-950/10'
                          } pl-12 pr-4 py-4 outline-none focus:border-brand-950 transition-colors font-mono text-brand-950 text-sm placeholder:text-brand-950/30`}
                        placeholder="0000 0000 0000 0000"
                      />
                    </div>
                    {errors.cardNumber && (
                      <p className="text-red-500 text-[10px] uppercase font-bold tracking-wider mt-2">{errors.cardNumber}</p>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-950/50 mb-2">
                        Expiry
                      </label>
                      <input
                        type="text"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleChange}
                        maxLength={5}
                        className={`w-full bg-earth-50/50 border ${errors.expiryDate ? 'border-red-500' : 'border-brand-950/10'
                          } px-4 py-4 outline-none focus:border-brand-950 transition-colors font-sans text-center text-brand-950 text-sm placeholder:text-brand-950/30`}
                        placeholder="MM/YY"
                      />
                      {errors.expiryDate && (
                        <p className="text-red-500 text-[10px] uppercase font-bold tracking-wider mt-2">{errors.expiryDate}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-950/50 mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleChange}
                        maxLength={4}
                        className={`w-full bg-earth-50/50 border ${errors.cvv ? 'border-red-500' : 'border-brand-950/10'
                          } px-4 py-4 outline-none focus:border-brand-950 transition-colors font-sans text-center text-brand-950 text-sm placeholder:text-brand-950/30`}
                        placeholder="123"
                      />
                      {errors.cvv && (
                        <p className="text-red-500 text-[10px] uppercase font-bold tracking-wider mt-2">{errors.cvv}</p>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full bg-brand-950 text-white h-16 font-sans font-bold text-xs uppercase tracking-widest hover:bg-brand-900 transition-all flex items-center justify-center gap-3 shadow-lg shadow-brand-950/20 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
              >
                {isSubmitting ? (
                  <span className="animate-pulse">Processing Payment...</span>
                ) : (
                  <>
                    Pay ${total.toFixed(2)} <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* RIGHT: SUMMARY */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-white p-8 border border-brand-950/10 shadow-xl shadow-brand-950/5">
              <h3 className="font-serif text-2xl text-brand-950 mb-8">In Your Bag</h3>
              <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-brand-950/20 scrollbar-track-transparent">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative w-16 h-20 bg-earth-100 flex-shrink-0 border border-brand-950/10">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-serif text-brand-950 line-clamp-1 mb-1">
                        {item.name}
                      </h4>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-brand-950/50 mb-2">Qty: {item.quantity}</p>
                      <p className="font-sans font-medium text-sm text-brand-950">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-brand-950/10">
                <div className="flex justify-between text-brand-950/60 text-sm font-sans">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-brand-950/60 text-sm font-sans">
                  <span>Taxes</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-brand-950/60 text-sm font-sans">
                  <span>Shipping</span>
                  <span className="text-brand-950 font-bold">Free</span>
                </div>
                <div className="flex justify-between items-baseline pt-4 border-t border-brand-950/10">
                  <span className="font-serif text-xl text-brand-950">Total</span>
                  <span className="font-sans font-medium text-xl text-brand-950">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3 text-[10px] uppercase font-bold tracking-widest text-brand-950/40 bg-earth-50 p-4 border border-brand-950/5">
                <ShieldCheck className="text-brand-950" size={16} />
                <span>SSL Secured Payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
