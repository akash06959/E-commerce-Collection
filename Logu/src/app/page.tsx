'use client'

import { motion } from 'framer-motion'
import Link from "next/link";
import { ArrowRight } from 'lucide-react'

import HeroCarousel from '@/components/HeroCarousel'
import CategoryGrid from '@/components/CategoryGrid'
import ProductGridCard from "@/components/ProductGridCard";

import FeaturedCarousel from '@/components/FeaturedCarousel'
import { products } from "@/data/products";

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
  // Trending products - first 8 products for the carousel
  const trendingProducts = products.slice(0, 8);

  return (
    <main className="bg-stone-50 min-h-screen">
      <HeroCarousel />

      <CategoryGrid />

      {/* Featured Carousel Section */}
      <FeaturedCarousel products={trendingProducts} />

      <section className="py-24 bg-white border-t border-stone-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col items-center justify-center text-center">
            <h2 className="text-3xl font-serif text-ink mb-4">More to Explore</h2>
            <Link href="/shop" className="px-8 py-3 bg-stone-900 text-white rounded-full font-medium hover:bg-stone-800 transition-colors">
              View All Collection
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}