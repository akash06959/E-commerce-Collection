'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Check, ShoppingBag, ArrowRight } from 'lucide-react'

export default function OrderSuccess() {
  // 1. Force scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-earth-50 px-6 pt-24 pb-12">
      <div className="max-w-lg w-full bg-white border border-brand-950/10 p-12 text-center shadow-2xl shadow-brand-950/10 relative overflow-hidden">

        {/* Decorative Background Element */}
        <div className="absolute top-0 left-0 w-full h-1 bg-brand-950"></div>

        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.2
          }}
          className="w-20 h-20 bg-brand-950 text-white rounded-full flex items-center justify-center mx-auto mb-10 shadow-lg shadow-brand-950/20"
        >
          <motion.div
            initial={{ scale: 0, opacity: 0, rotate: -45 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: "backOut" }}
          >
            <Check size={32} strokeWidth={3} />
          </motion.div>
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <span className="text-xs font-bold uppercase tracking-widest text-brand-950/40 mb-3 block">
            Payment Successful
          </span>
          <h1 className="text-4xl font-serif text-brand-950 mb-6">Order Confirmed</h1>
          <p className="text-brand-950/60 font-sans leading-relaxed mb-10 text-sm">
            Thank you for choosing Maceration. A confirmation email has been sent to your inbox.
          </p>

          {/* Order Info Box */}
          <div className="bg-earth-50 border border-brand-950/5 p-6 mb-10 text-left">
            <div className="flex justify-between mb-4 pb-4 border-b border-brand-950/5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-950/40">
                Order Number
              </span>
              <span className="text-sm font-sans font-bold text-brand-950">#882910</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-950/40">
                Est. Delivery
              </span>
              <span className="text-sm font-sans font-bold text-brand-950">2 - 5 Business Days</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="space-y-4">
            <Link href="/shop" className="block">
              <button className="w-full bg-brand-950 text-white h-14 font-sans font-bold text-xs uppercase tracking-widest hover:bg-brand-900 transition-all flex items-center justify-center gap-3 shadow-lg shadow-brand-950/20">
                Continue Shopping <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/" className="block">
              <button className="w-full bg-white text-brand-950 border border-brand-950/20 h-14 font-sans font-bold text-xs uppercase tracking-widest hover:border-brand-950 transition-all">
                Return to Home
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}