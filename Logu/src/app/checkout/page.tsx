'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { ArrowLeft, ArrowRight, Lock, CreditCard } from 'lucide-react'

export default function Checkout() {
  const { cart, clearCart } = useCart()
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Form State
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvc: ''
  })

  // Error State
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const total = subtotal

  // Formatters
  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    const matches = v.match(/\d{4,16}/g)
    const match = matches && matches[0] || ''
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    if (parts.length) {
      return parts.join(' ')
    } else {
      return value
    }
  }

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4)
    }
    return v
  }

  // Input Handlers
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    let formattedValue = value

    if (name === 'cardNumber') {
      formattedValue = formatCardNumber(value)
      // Limit to 19 characters (16 digits + 3 spaces)
      if (formattedValue.length > 19) return;
    }
    if (name === 'expiry') {
      // Prevent typing more than 5 chars (MM/YY)
      if (value.length > 5) return;
      formattedValue = formatExpiry(value)
    }
    if (name === 'cvc') {
      formattedValue = value.replace(/\D/g, '').slice(0, 3)
    }

    setFormData(prev => ({ ...prev, [name]: formattedValue }))
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors: { [key: string]: string } = {}

    // Card Validation: Simple check for length (16 digits + spaces implies length 19, or just check digit count)
    const digitsOnly = formData.cardNumber.replace(/\D/g, '')
    if (digitsOnly.length !== 16) {
      newErrors.cardNumber = 'Card number must be 16 digits'
    }

    // Expiry Validation
    if (!/^\d{2}\/\d{2}$/.test(formData.expiry)) {
      newErrors.expiry = 'Format: MM/YY'
    } else {
      // Basic check for valid month
      const month = parseInt(formData.expiry.substring(0, 2))
      if (month < 1 || month > 12) newErrors.expiry = 'Invalid month'
    }

    // CVV Validation
    if (formData.cvc.length !== 3) {
      newErrors.cvc = 'CVV must be 3 digits'
    }

    if (!formData.email) newErrors.email = 'Email required'
    if (!formData.firstName) newErrors.firstName = 'First Name required'
    if (!formData.address) newErrors.address = 'Address required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    clearCart()
    router.push('/order-success')
  }

  if (cart.length === 0 && !isSubmitting) return null;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">

      {/* 1. LEFT COLUMN: SUMMARY (Dark Brand Color) */}
      <div className="lg:w-[45%] bg-[#0a0a0a] text-white p-8 lg:p-16 flex flex-col justify-between order-first lg:order-last min-h-[300px] lg:min-h-screen relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

        <div className="relative z-10">
          <div className="mb-12">
            <h2 className="text-3xl font-serif mb-8 text-gray-200">Order Summary</h2>
            <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-4 scrollbar-hide">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-6">
                  <div className="relative w-20 h-24 bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={item.image} className="w-full h-full object-cover opacity-80" />
                  </div>
                  <div className="flex-1 pt-1">
                    <h4 className="font-serif text-lg text-white">{item.name}</h4>
                    <p className="text-gray-400 text-sm mb-2">{item.category}</p>
                    <p className="text-gray-300">Qty: {item.quantity} × ${item.price}</p>
                  </div>
                  <p className="font-medium text-lg">${(item.price * item.quantity).toFixed(0)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 space-y-3">
            <div className="flex justify-between text-gray-400">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between text-3xl font-serif mt-6">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="mt-12 text-xs text-gray-500 flex items-center gap-2">
          <Lock size={12} /> Secure 256-bit SSL Encrypted Payment
        </div>
      </div>

      {/* 2. RIGHT COLUMN: FORM (Light) */}
      <div className="lg:w-[55%] p-8 lg:p-20 order-last lg:order-first">
        <div className="max-w-xl mx-auto">
          <Link href="/cart" className="inline-flex items-center text-sm font-bold text-gray-400 hover:text-black mb-12 transition-colors">
            <ArrowLeft size={16} className="mr-2" /> Return to Bag
          </Link>

          <h1 className="text-4xl font-serif text-black mb-12">Checkout</h1>

          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Email */}
            <section>
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Contact</h3>
              <div className="relative">
                <input
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full border-b ${errors.email ? 'border-red-500' : 'border-gray-200'} py-4 text-lg outline-none focus:border-black transition-all bg-transparent placeholder-gray-300`}
                />
                {errors.email && <p className="absolute text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>
            </section>

            {/* Shipping */}
            <section>
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Shipping Address</h3>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                <div className="relative col-span-1">
                  <input name="firstName" type="text" placeholder="First Name" value={formData.firstName} onChange={handleInputChange} className="w-full border-b border-gray-200 py-4 text-lg outline-none focus:border-black transition-all bg-transparent placeholder-gray-300" />
                  {errors.firstName && <p className="absolute text-xs text-red-500 mt-1">{errors.firstName}</p>}
                </div>
                <div className="relative col-span-1">
                  <input name="lastName" type="text" placeholder="Last Name" value={formData.lastName} onChange={handleInputChange} className="w-full border-b border-gray-200 py-4 text-lg outline-none focus:border-black transition-all bg-transparent placeholder-gray-300" />
                </div>
                <div className="relative col-span-2">
                  <input name="address" type="text" placeholder="Address" value={formData.address} onChange={handleInputChange} className="w-full border-b border-gray-200 py-4 text-lg outline-none focus:border-black transition-all bg-transparent placeholder-gray-300" />
                  {errors.address && <p className="absolute text-xs text-red-500 mt-1">{errors.address}</p>}
                </div>
                <div className="relative col-span-1">
                  <input name="city" type="text" placeholder="City" value={formData.city} onChange={handleInputChange} className="w-full border-b border-gray-200 py-4 text-lg outline-none focus:border-black transition-all bg-transparent placeholder-gray-300" />
                </div>
                <div className="relative col-span-1">
                  <input name="zip" type="text" placeholder="Zip Code" value={formData.zip} onChange={handleInputChange} className="w-full border-b border-gray-200 py-4 text-lg outline-none focus:border-black transition-all bg-transparent placeholder-gray-300" />
                </div>
              </div>
            </section>

            {/* Payment */}
            <section>
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Payment</h3>
              <div className={`bg-gray-50 border ${Object.keys(errors).some(k => ['cardNumber', 'expiry', 'cvc'].includes(k)) ? 'border-red-200' : 'border-gray-100'} rounded-xl p-6`}>
                <div className="flex items-center gap-4 mb-6 text-gray-400">
                  <CreditCard size={24} className="text-black" />
                  <span className="text-sm font-medium text-black">Credit Card</span>
                </div>
                <div className="space-y-4">
                  <div className="relative">
                    <input
                      name="cardNumber"
                      type="text"
                      placeholder="Card Number (16 digits)"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      className={`w-full bg-white border ${errors.cardNumber ? 'border-red-500' : 'border-gray-200'} rounded-lg px-4 py-3 outline-none focus:border-black transition-all`}
                    />
                    {errors.cardNumber && <p className="absolute right-2 top-3 text-xs text-red-500 bg-white px-2">Must be 16 digits</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative">
                      <input
                        name="expiry"
                        type="text"
                        placeholder="MM/YY"
                        value={formData.expiry}
                        onChange={handleInputChange}
                        className={`w-full bg-white border ${errors.expiry ? 'border-red-500' : 'border-gray-200'} rounded-lg px-4 py-3 outline-none focus:border-black transition-all`}
                      />
                      {errors.expiry && <p className="absolute right-2 top-3 text-xs text-red-500 bg-white px-2">Invalid Date</p>}
                    </div>
                    <div className="relative">
                      <input
                        name="cvc"
                        type="text"
                        placeholder="CVC"
                        value={formData.cvc}
                        onChange={handleInputChange}
                        className={`w-full bg-white border ${errors.cvc ? 'border-red-500' : 'border-gray-200'} rounded-lg px-4 py-3 outline-none focus:border-black transition-all`}
                      />
                      {errors.cvc && <p className="absolute right-2 top-3 text-xs text-red-500 bg-white px-2">3 digits</p>}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-black text-white py-6 rounded-full font-bold text-lg hover:bg-gray-900 transition-all flex justify-between px-8 items-center group"
            >
              <span>{isSubmitting ? 'Processing...' : 'Pay Now'}</span>
              <span className="flex items-center gap-2 group-hover:translate-x-1 transition-transform">${total.toFixed(2)} <ArrowRight size={20} /></span>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
