'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, MessageCircle, Mail } from 'lucide-react'

const faqs = [
  {
    question: 'What is your return policy?',
    answer:
      'We accept returns for all unopened products within 30 days of delivery. Please ensuring the original packaging is intact. For health and safety reasons, we cannot accept returns of used cosmetics or fragrances.',
  },
  {
    question: 'How long does shipping take?',
    answer:
      'Standard shipping typically takes 3-5 business days. Express shipping options are available at checkout and usually arrive within 1-2 business days.',
  },
  {
    question: 'Do you ship internationally?',
    answer:
      'Yes, we ship to select international destinations. Shipping costs and estimated delivery times will be calculated at checkout based on your location.',
  },
  {
    question: 'Are your products cruelty-free?',
    answer:
      'Absolutely. Maceration is committed to ethical beauty practices. None of our products are tested on animals, and we work only with suppliers who share our values.',
  },
  {
    question: 'Do you offer samples?',
    answer:
      'Yes, we offer a Discovery Set which includes miniature vials of our most popular scents. It includes a voucher redeemable against your first full-size bottle purchase.',
  },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="bg-earth-50 min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-brand-950/40 mb-3 block">
            Common Questions
          </span>
          <h1 className="text-4xl md:text-5xl font-serif text-brand-950 mb-6">
            Frequently Asked
          </h1>
          <p className="text-brand-950/60 font-sans text-lg max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about our products, shipping, and service.
          </p>
        </motion.div>

        <div className="space-y-4 mb-20">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white border transition-all duration-300 ${openIndex === index
                  ? 'border-brand-950/20 shadow-lg shadow-brand-950/5'
                  : 'border-brand-950/10 hover:border-brand-950/20'
                }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none"
              >
                <span className="font-serif text-lg md:text-xl text-brand-950">
                  {faq.question}
                </span>
                <span className={`flex-shrink-0 ml-4 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                  {openIndex === index ? <Minus size={20} className="text-brand-950" /> : <Plus size={20} className="text-brand-950/40 group-hover:text-brand-950" />}
                </span>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-6 md:px-8 pb-8 pt-0 text-brand-950/60 font-sans leading-relaxed text-sm md:text-base">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Contact Support Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center bg-white p-10 border border-brand-950/10 shadow-xl shadow-brand-950/5"
        >
          <h3 className="text-2xl font-serif text-brand-950 mb-4">Still have questions?</h3>
          <p className="text-brand-950/60 font-sans mb-8 max-w-md mx-auto text-sm">
            Cannot find the answer you are looking for? Please write to our friendly team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-brand-950 text-white font-sans text-xs font-bold uppercase tracking-widest hover:bg-brand-900 transition-all shadow-lg shadow-brand-950/20"
            >
              <MessageCircle size={16} />
              Contact Support
            </Link>
            <a
              href="mailto:concierge@maceration.com"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-brand-950 border border-brand-950/20 font-sans text-xs font-bold uppercase tracking-widest hover:border-brand-950 transition-all"
            >
              <Mail size={16} />
              Email Us
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}