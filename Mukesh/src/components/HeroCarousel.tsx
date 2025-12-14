'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const slides = [
  // Wellness and Relaxations — Natural green theme
  {
    id: 1,
    image: "https://vaidyaratnamstore.com/storage/products/TBxJL2GRKsvqH3s9WM5kaxj3qbdSWlkukMKiz57P.jpg",
    title: "Wellness & Relaxations",
    subtitle: "Discover ancient ayurvedic remedies for inner peace, stress relief, and holistic wellness. Pure natural ingredients for your daily balance.",
    cta: "Shop Now",
    link: "/shop?category=Wellness and Relaxations",
    bgColor: "bg-[#F0F7F4]",
    textColor: "text-[#1A3A2E]",
    buttonColor: "bg-[#2D5F3F] hover:bg-[#1F4A2F] text-white",
  },
  // Travel-Friendly Ayurveda — Sage green theme
  {
    id: 2,
    image: "https://greenpharmacy.co.in/cdn/shop/files/1H7A5239.jpg?v=1732532130&width=1946",
    title: "Travel-Friendly",
    subtitle: "Take the power of ayurveda with you. Convenient, portable formulations for wellness on-the-go. Natural solutions wherever life takes you.",
    cta: "Shop Now",
    link: "/shop?category=Travel-Friendly Ayurveda",
    bgColor: "bg-[#F5F9F7]",
    textColor: "text-[#2C4A3A]",
    buttonColor: "bg-[#4A7C59] hover:bg-[#3A6B49] text-white",
  },
  // Skin and Body — Mint green theme
  {
    id: 3,
    image: "https://m.media-amazon.com/images/I/71YG+xuD3CL._AC_UF1000,1000_QL80_.jpg",
    title: "Skin & Body",
    subtitle: "Nourish your skin and body with traditional ayurvedic care. Natural oils, herbal extracts, and time-tested formulations for radiant health.",
    cta: "Shop Now",
    link: "/shop?category=Skin and Body",
    bgColor: "bg-[#F2F8F5]",
    textColor: "text-[#1F3D2E]",
    buttonColor: "bg-[#3D6B4F] hover:bg-[#2D5B3F] text-white",
  },
]

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide()
    }, 3000)
    return () => clearInterval(timer)
  }, [nextSlide, currentIndex]) 

  return (
    <div className="container mx-auto px-4 py-8 mt-20">
      {/* UPDATED: Moved bgColor here to the parent so it covers the whole slide */}
      <div className={`relative overflow-hidden rounded-[2.5rem] border-[6px] border-white ring-1 ring-gray-200 shadow-2xl transition-colors duration-700 ${slides[currentIndex].bgColor}`}>
        <div className="grid grid-cols-1 lg:grid-cols-2 h-[600px] lg:h-[550px] w-full">
          
          <motion.div
            // Removed bgColor from here since it's now on the parent
            className="relative flex flex-col justify-center items-start px-8 md:px-16 lg:px-20 z-10"
          >
            <AnimatePresence mode='wait'>
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="max-w-lg"
              >
                <span className={`inline-block py-1.5 px-4 mb-6 text-xs font-extrabold tracking-widest uppercase rounded-full bg-white/50 backdrop-blur-sm border border-white/30 ${slides[currentIndex].textColor}`}>
                  Pure Ayurveda
                </span>
                <h2 className={`text-5xl md:text-7xl font-black mb-6 leading-[0.95] tracking-tight ${slides[currentIndex].textColor}`}>
                  {slides[currentIndex].title}
                </h2>
                <p className={`text-lg font-medium mb-10 leading-relaxed opacity-90 ${slides[currentIndex].textColor}`}>
                  {slides[currentIndex].subtitle}
                </p>
                <Link href={slides[currentIndex].link}>
                  <button className={`group flex items-center gap-3 px-8 py-4 rounded-full font-bold text-sm text-white shadow-lg transition-all hover:gap-5 hover:shadow-xl ${slides[currentIndex].buttonColor}`}>
                    {slides[currentIndex].cta}
                    <ArrowRight size={18} />
                  </button>
                </Link>
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-8 left-8 md:left-20 flex gap-2 z-20">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    index === currentIndex ? `w-6 bg-[#2D5F3F]` : `w-2 bg-[#2D5F3F]/30 hover:bg-[#2D5F3F]/50`
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>

          {/* UPDATED: Removed bg-gray-100 so the parent background shows through */}
          <div className="relative h-full w-full overflow-hidden">
            <AnimatePresence initial={false}>
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }} 
                transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }} 
                className="absolute inset-0 w-full h-full" 
              >
                <img
                  src={slides[currentIndex].image}
                  alt={slides[currentIndex].title}
                  className="h-full w-full object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  )
} 