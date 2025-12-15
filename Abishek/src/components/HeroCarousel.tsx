'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const slides = [
  {
    id: 1,
    image: "/images/1.jpg",
    title: "Signature Sentiments",
    subtitle: "A collection of extraits that linger like a memory. Dark, spicy, and infinitely complex.",
    cta: "Explore Collection",
    link: "/shop?category=Extrait de Parfum",
    textColor: "text-brand-950",
  },
  {
    id: 2,
    image: "https://asco.waw.pl/wp-content/uploads/2023/03/WhatsApp-Image-2023-03-15-at-14.17.49-uai-1248x832.jpeg",
    title: "The Art of Travel",
    subtitle: "Take your signature scent wherever the journey leads. Compact luxury for the global nomad.",
    cta: "View Sets",
    link: "/shop?category=Discovery Sets",
    textColor: "text-brand-950",
  },
  {
    id: 3,
    image: "https://m.media-amazon.com/images/I/71Rt86TIqhL._AC_UF1000,1000_QL80_.jpg",
    title: "Attars & Absolute",
    subtitle: "Pure, oil-based formulations that evolve with your skin's chemistry. Ancient tradition meets modern allure.",
    cta: "Discover Oils",
    link: "/shop?category=Attars",
    textColor: "text-brand-950",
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
    }, 6000)
    return () => clearInterval(timer)
  }, [nextSlide, currentIndex])

  return (
    <div className="relative w-full min-h-[85vh] bg-earth-100/50 flex items-center overflow-hidden">
      <div className="container mx-auto px-6 h-full flex flex-col-reverse lg:flex-row items-center justify-between gap-12 py-12 lg:py-0">

        {/* TEXT SECTION */}
        <div className="flex-1 w-full lg:w-1/2 z-20 flex flex-col items-start text-left">
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-8"
            >
              <span className="inline-block text-xs font-sans tracking-[0.3em] text-brand-950/60 uppercase border-b border-brand-950/20 pb-2">
                Est. 2024 • Pure Collections
              </span>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-brand-950 leading-tight">
                {slides[currentIndex].title}
              </h1>

              <p className="text-lg md:text-xl font-sans text-brand-950/70 max-w-xl leading-relaxed font-light">
                {slides[currentIndex].subtitle}
              </p>

              <Link href={slides[currentIndex].link}>
                <button className="group relative inline-flex items-center gap-4 px-10 py-5 bg-brand-950 text-white font-sans text-sm tracking-[0.2em] uppercase hover:bg-brand-800 transition-all duration-300 shadow-xl shadow-brand-950/10">
                  {slides[currentIndex].cta}
                  <span className="bg-white/20 p-1 rounded-full">
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:-rotate-45" />
                  </span>
                </button>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* IMAGE SECTION */}
        <div className="flex-1 w-full lg:w-1/2 h-[50vh] lg:h-[75vh] relative flex items-center justify-center">
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
              transition={{ duration: 0.8 }}
              className="relative w-full h-full"
            >
              {/* Decorative Circle Background */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] aspect-square rounded-full bg-white/50 blur-3xl -z-10" />

              <img
                src={slides[currentIndex].image}
                alt={slides[currentIndex].title}
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </motion.div>
          </AnimatePresence>

          {/* Navigation Indicators */}
          <div className="absolute bottom-4 right-0 lg:right-10 flex gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-500 ${index === currentIndex ? 'w-8 bg-brand-950' : 'w-2 bg-brand-950/20 hover:bg-brand-950/40'
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  )
} 