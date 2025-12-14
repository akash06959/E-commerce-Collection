'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { Product } from '@/data/products'

interface FeaturedCarouselProps {
    products: Product[]
}

export default function FeaturedCarousel({ products }: FeaturedCarouselProps) {
    // Use a subset of products if too many, or just loop them. 
    // For simplicity, let's take up to 7 items to keep the carousel manageable, or all of them.
    const items = products.slice(0, 7)
    const [activeIndex, setActiveIndex] = useState(Math.floor(items.length / 2))
    const [width, setWidth] = useState(0)
    const carouselRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (carouselRef.current) {
            setWidth(carouselRef.current.offsetWidth)
        }
        const handleResize = () => {
            if (carouselRef.current) setWidth(carouselRef.current.offsetWidth)
        }
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const handleNext = () => {
        setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1))
    }

    const handlePrev = () => {
        setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1))
    }

    // Calculate the x-offset to center the active item
    // We assume a fixed card width for calculation simplicity, or we can use percentages.
    // Let's say card width is 300px + gap.
    const cardWidth = 320 // matches w-80 (20rem = 320px) roughly
    const gap = 32

    // Center position = container_width / 2
    // Active item center = (index * (cardWidth + gap)) + (cardWidth / 2)
    // Offset = Center position - Active item center
    const xOffset = width / 2 - (activeIndex * (cardWidth + gap)) - (cardWidth / 2)

    return (
        <div className="relative w-full py-16 overflow-hidden bg-stone-100" ref={carouselRef}>

            <div className="container mx-auto px-4 mb-2 text-center md:mb-12">
                <h2 className="text-3xl md:text-4xl font-serif text-ink mb-3">
                    Curated Picks
                </h2>
                <p className="text-stone-500 max-w-md mx-auto">
                    Discover our editor's favorites for the season.
                </p>
            </div>

            <div className="relative h-[520px] flex items-center justify-center">
                <motion.div
                    className="flex gap-8 absolute left-0 px-8"
                    animate={{ x: xOffset }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                    {items.map((product, index) => {
                        const isActive = index === activeIndex
                        const isNear = index === activeIndex - 1 || index === activeIndex + 1

                        return (
                            <motion.div
                                key={product.id}
                                className={`relative w-80 h-[400px] bg-white rounded-2xl shadow-lg flex-shrink-0 cursor-pointer overflow-hidden transition-all duration-500 ${isActive ? 'z-20 ring-1 ring-stone-900/10' : 'z-10'
                                    }`}
                                animate={{
                                    scale: isActive ? 1.1 : 0.9,
                                    opacity: isActive ? 1 : 0.5,
                                    y: isActive ? 0 : 20, // push non-active items down slightly
                                    filter: isActive ? 'grayscale(0%)' : 'grayscale(20%) blur(1px)',
                                }}
                                onClick={() => setActiveIndex(index)}
                            >
                                {/* Image Area */}
                                <div className="relative h-[70%] w-full overflow-hidden bg-stone-50">
                                    <motion.img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover object-top"
                                        initial={false}
                                        animate={{ scale: isActive ? 1.05 : 1 }}
                                        transition={{ duration: 0.7 }}
                                    />
                                    {/* Overlay Price Tag on Image for Active Item */}
                                    {isActive && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.2 }}
                                            className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-ink shadow-sm"
                                        >
                                            ${product.price}
                                        </motion.div>
                                    )}
                                </div>

                                {/* Content Area */}
                                <div className="h-[30%] p-6 flex flex-col justify-between">
                                    <div>
                                        <p className="text-xs text-stone-500 uppercase tracking-wider mb-1 font-medium">{product.category}</p>
                                        <h3 className="text-lg font-bold text-ink truncate">{product.name}</h3>
                                    </div>

                                    <AnimatePresence>
                                        {isActive ? (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0 }}
                                            >
                                                <Link href={`/product/${product.id}`} className="w-full mt-2 flex items-center justify-center gap-2 bg-stone-900 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-stone-800 transition-colors">
                                                    <ShoppingBag size={16} />
                                                    View Details
                                                </Link>
                                            </motion.div>
                                        ) : (
                                            <div className="h-[42px] flex items-center text-sm font-medium text-stone-400">
                                                {product.gender}
                                            </div>
                                        )}
                                    </AnimatePresence>
                                </div>

                            </motion.div>
                        )
                    })}
                </motion.div>
            </div>

            {/* Navigation Controls */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-4 z-30">
                <button
                    onClick={handlePrev}
                    className="w-12 h-12 rounded-full bg-white shadow-soft flex items-center justify-center text-stone-800 hover:scale-110 hover:bg-stone-50 transition-all border border-stone-100"
                    aria-label="Previous product"
                >
                    <ArrowLeft size={20} />
                </button>
                <button
                    onClick={handleNext}
                    className="w-12 h-12 rounded-full bg-stone-900 shadow-soft flex items-center justify-center text-white hover:scale-110 hover:bg-stone-800 transition-all"
                    aria-label="Next product"
                >
                    <ArrowRight size={20} />
                </button>
            </div>

        </div>
    )
}
