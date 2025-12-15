'use client'

import { motion } from 'framer-motion'
import Link from "next/link";
import { ArrowRight } from 'lucide-react'

import HeroCarousel from '@/components/HeroCarousel'
import CategoryGrid from '@/components/CategoryGrid'
import ProductGridCard from "@/components/ProductGridCard";
import { useProducts } from '@/context/ProductContext'

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
}

export default function Home() {
  const { products } = useProducts()

  // Get trending products - take first 4 products, filter out any undefined
  const trendingProducts = products
    .filter(product => product && product.id !== undefined)
    .slice(0, 4);

  return (
    <main className="bg-white min-h-screen">
      <HeroCarousel />

      <CategoryGrid />

      <section className="py-24 bg-white border-t border-brand-100">
        <div className="container mx-auto px-4 max-w-6xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={sectionVariants}
            className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-serif font-medium text-brand-950 tracking-tight mb-3">
                Trending Now
              </h2>
              <p className="text-ink/60 font-sans font-light">
                Top picks tailored for you this week.
              </p>
            </div>

            <Link href="/shop" className="group flex items-center gap-2 text-xs font-sans font-bold tracking-widest text-brand-900 border-b border-brand-900/30 pb-1 hover:border-brand-900 transition-all uppercase">
              View all products
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {trendingProducts.length > 0 ? (
              trendingProducts.map((product) => (
                <motion.div key={product.id} variants={sectionVariants}>
                  <ProductGridCard product={product} />
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-gray-500">
                <p>No products available. Add products through the admin panel.</p>
              </div>
            )}
          </motion.div>

        </div>
      </section>

    </main>
  );
}