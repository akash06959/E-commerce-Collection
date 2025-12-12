'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const slides = [
  // For Him — Light Stone background, Midnight button, Gold accents from the image
  {
    id: 1,
    image: "https://m.media-amazon.com/images/I/61B-SfifN6L._AC_UY1000_.jpg",
    title: "Men's Wear",
    subtitle: "Bold chronographs and precision builds for a premium statement.",
    cta: "Shop For Men",
    link: "/shop?gender=Men",
    bgColor: "bg-[#F0F0F2]",
    textColor: "text-[#111111]",
    buttonColor: "bg-[#111111] hover:bg-[#1B263B] text-white",
  },
  // For Her — Cream background, Sage/Lavender button
  {
    id: 2,
    image: "https://www.carlington.in/cdn/shop/files/Carlington_elite_analog_ladies_watch_CT_2008_silver.jpg?v=1696689717&width=800",
    title: "Women's Wear",
    subtitle: "Airy silhouettes and soft metallics for effortless elegance.",
    cta: "Shop For Women",
    link: "/shop?gender=Women",
    bgColor: "bg-[#FDFBF7]",
    textColor: "text-[#333333]",
    buttonColor: "bg-[#7C9A92] hover:bg-[#6e8b84] text-white",
  },
  // Active / Essentials — Pale lilac background, Cyber Yellow button
  {
    id: 3,
    image: "https://www.carlington.in/cdn/shop/products/CT_9121_Black_1.webp?v=1708177289&width=2048",
    title: "Kids Wear",
    subtitle: "Play-ready looks with bright energy for every sprint and spin.",
    cta: "Shop For Kids",
    link: "/shop?gender=Kids",
    bgColor: "bg-[#F3E5F5]",
    textColor: "text-[#4A148C]",
    buttonColor: "bg-[#FFD600] hover:bg-[#f5c800] text-black",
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
                <span className={`inline-block py-1.5 px-4 mb-6 text-xs font-extrabold tracking-widest uppercase rounded-full bg-white/40 backdrop-blur-sm border border-white/20 ${slides[currentIndex].textColor}`}>
                  New Drop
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
                    index === currentIndex ? `w-6 bg-black/80` : `w-2 bg-black/20 hover:bg-black/40`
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