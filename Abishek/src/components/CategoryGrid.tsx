'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const categories = [
  {
    name: 'Extrait de Parfum',
    image: 'https://www.baccarat.com/dw/image/v2/BBLJ_PRD/on/demandware.static/-/Library-Sites-BaccaratSharedLibrary/default/dwf1c4ef83/lifestyle/2812497_lifestyle_mfk_br540_2025.jpg?sw=614&q=100',
    link: '/shop?category=Extrait de Parfum',
  },
  {
    name: 'Discovery Sets',
    image: 'https://scentkart.com/cdn/shop/files/2_b22caf12-3bd2-4e65-b44e-13228c545fff.png?v=1750155741',
    link: '/shop?category=Discovery Sets',
  },
  {
    name: 'Attars',
    image: 'https://www.adilqadri.com/cdn/shop/files/finalrenderstand1_1.png?v=1732627130',
    link: '/shop?category=Attars',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
}

export default function CategoryGrid() {
  return (
    <section className="py-24 bg-earth-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="block text-xs font-sans tracking-[0.2em] text-brand-600 uppercase mb-4">
            Our Collections
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-950 mb-6">
            Curated For You
          </h2>
          <div className="w-16 h-0.5 bg-brand-200 mx-auto mb-6" />
          <p className="text-ink/70 max-w-lg mx-auto font-sans font-light bg-earth-50">
            Discover pure ayurvedic solutions for wellness, travel, and natural beauty.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-brand-100 divide-y md:divide-y-0 md:divide-x divide-brand-100"
        >
          {categories.map((cat, index) => (
            <motion.div key={cat.name} variants={itemVariants} className="relative group overflow-hidden bg-white">
              <Link href={cat.link} className="block aspect-[4/5] relative overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url(${cat.image})` }}
                />

                <div className="absolute inset-0 bg-brand-900/20 group-hover:bg-brand-900/10 transition-colors duration-500" />

                <div className="absolute inset-0 flex flex-col justify-end p-8 text-center items-center bg-gradient-to-t from-brand-950/80 via-transparent to-transparent">
                  <h3 className="text-white text-2xl font-serif tracking-wide mb-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {cat.name}
                  </h3>
                  <div className="opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-75">
                    <span className="inline-flex items-center gap-2 text-white/90 text-sm font-sans tracking-widest border-b border-white/50 pb-1">
                      Explore Collection
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}