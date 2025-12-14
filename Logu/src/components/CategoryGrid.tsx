'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const categories = [
  {
    name: 'Sarees',
    image: '/images/saree-category.png',
    link: '/shop?category=Sarees&gender=Women',
  },
  {
    name: 'Kurtas',
    image: '/images/kurta-category.png',
    link: '/shop?category=Kurtas&gender=Women',
  },
  {
    name: 'Lehengas',
    image: '/images/lehenga-category.png',
    link: '/shop?category=Lehengas&gender=Women',
  },
  {
    name: 'Sherwanis',
    image: '/images/sherwani-category.png',
    link: '/shop?category=Sherwanis&gender=Men',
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
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-left mb-8"
        >
          <h2 className="text-3xl font-black tracking-tight text-slate-900 mb-2">
            Shop by Category
          </h2>
          <p className="text-slate-500 max-w-lg">
            Explore our curated collections designed for the modern wardrobe.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl"
        >
          {categories.map((cat) => (
            <motion.div key={cat.name} variants={itemVariants}>
              {/* Reduced size - aspect-[4/3] instead of square, smaller rounded corners */}
              <Link href={cat.link} className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-500">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                  style={{ backgroundImage: `url(${cat.image})` }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />

                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
                    <h3 className="text-white text-xl font-bold tracking-wide mb-1">
                      {cat.name}
                    </h3>
                    <div className="flex items-center gap-2 overflow-hidden max-h-0 opacity-0 transition-all duration-500 group-hover:max-h-10 group-hover:opacity-100">
                      <span className="text-gray-300 font-medium text-sm">Shop Now</span>
                      <ArrowRight className="w-4 h-4 text-white" />
                    </div>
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