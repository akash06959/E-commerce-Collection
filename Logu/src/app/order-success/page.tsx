'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Printer } from 'lucide-react'

export default function OrderSuccess() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-[#F5F5F0] flex items-center justify-center p-6">

      <div className="w-full max-w-2xl bg-white shadow-2xl overflow-hidden relative">
        {/* Perforated Top Edge Visual (CSS trick) */}
        <div className="h-4 bg-[#F5F5F0] absolute top-[-10px] left-0 right-0" style={{ background: 'radial-gradient(circle, #F5F5F0 10px, transparent 11px) repeat-x', backgroundSize: '30px 40px' }}></div>

        <div className="p-12 md:p-16 text-center">

          {/* Logo */}
          <div className="mb-12">
            <h2 className="text-3xl font-black tracking-tighter">LOGU.</h2>
            <p className="text-xs tracking-[0.3em] text-gray-400 mt-2 uppercase">Official Receipt</p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "circOut" }}
          >
            <h1 className="text-5xl md:text-7xl font-serif text-black mb-6">Thank You.</h1>
            <p className="text-gray-500 font-medium text-lg mb-12 max-w-md mx-auto leading-relaxed">
              Your order <span className="text-black font-bold">#882910</span> has been confirmed.
              We are getting your collection piece ready for shipment.
            </p>
          </motion.div>

          {/* Minimal Barcode Visual */}
          <div className="h-16 w-full max-w-sm mx-auto bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/UPC-A-036000291452.svg/1200px-UPC-A-036000291452.svg.png')] bg-cover opacity-80 mb-12 grayscale"></div>

          <div className="border-t border-b border-gray-100 py-8 mb-12">
            <div className="grid grid-cols-2 gap-8 text-left max-w-sm mx-auto">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Date</p>
                <p className="font-mono font-medium">Dec 14, 2025</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Total</p>
                <p className="font-mono font-medium">$429.00</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Payment</p>
                <p className="font-mono font-medium">Visa •••• 4242</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Status</p>
                <p className="font-mono font-medium">Processing</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link href="/shop" className="bg-black text-white px-10 py-4 rounded-none font-bold uppercase tracking-widest text-sm hover:bg-gray-800 transition-all flex items-center justify-center gap-3">
              Continue Shopping <ArrowRight size={16} />
            </Link>
            <button
              onClick={() => window.print()}
              className="border border-black text-black px-10 py-4 rounded-none font-bold uppercase tracking-widest text-sm hover:bg-black hover:text-white transition-all flex items-center justify-center gap-3"
            >
              <Printer size={16} /> Print Receipt
            </button>
          </div>
        </div>

        {/* Perforated Bottom Edge Visual */}
        <div className="h-4 bg-[#F5F5F0] absolute bottom-[-10px] left-0 right-0" style={{ background: 'radial-gradient(circle, #F5F5F0 10px, transparent 11px) repeat-x', backgroundSize: '30px 40px' }}></div>
      </div>
    </div>
  )
}