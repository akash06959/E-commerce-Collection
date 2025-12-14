'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Facebook, Twitter, Instagram, Linkedin, Sparkles, ArrowRight, Mail, Check, Loader2, AlertCircle } from 'lucide-react'
import { toast } from 'sonner'

const shopLinks = [
  { label: 'Sarees', href: '/shop?category=Sarees' },
  { label: 'Kurtas', href: '/shop?category=Kurtas' },
  { label: 'Lehengas', href: '/shop?category=Lehengas' },
  { label: 'Sherwanis', href: '/shop?category=Sherwanis' },
]

const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com' },
  { icon: Twitter, href: 'https://twitter.com' },
  { icon: Instagram, href: 'https://instagram.com' },
  { icon: Linkedin, href: 'https://linkedin.com' },
]

const supportLinks = [
  { label: 'Contact Us', href: '/contact' },
  { label: 'Shipping', href: '/shipping' },
  { label: 'Returns', href: '/returns' },
  { label: 'FAQ', href: '/faq' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  },
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    // Simple validation
    if (!email.includes('@')) {
      toast.error('Please enter a valid email address.')
      return
    }

    setStatus('loading')

    // 1. Simulate Network Delay (1.5s)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // 2. Mock Logic: Check if email is "already subscribed" in local storage
    const subscribedEmails = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]')

    if (subscribedEmails.includes(email)) {
      setStatus('error')
      toast.error('This email is already subscribed!')
      setTimeout(() => setStatus('idle'), 2000)
      return
    }

    // 3. Success State
    subscribedEmails.push(email)
    localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribedEmails))

    setStatus('success')
    toast.success('Welcome to the club! You have successfully subscribed.')
    setEmail('')

    // Reset form after 3 seconds
    setTimeout(() => setStatus('idle'), 3000)
  }

  return (
    <footer className="relative mt-24 overflow-hidden bg-brand-900 pt-20 pb-10 text-gray-300 border-t border-brand-800">

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="container mx-auto px-4 max-w-4xl grid gap-12 md:grid-cols-2 lg:grid-cols-4"
      >
        <motion.div variants={itemVariants}>
          <Link href="/" className="flex items-center gap-3 text-white group">
            <div className="relative">
              <div className="absolute inset-0 bg-white/10 rounded-lg rotate-3 opacity-20 group-hover:rotate-6 transition-transform"></div>
              <div className="relative bg-white text-black px-3 py-2 rounded-lg font-bold text-lg">
                LOGU
              </div>
            </div>
            <span className="font-serif text-2xl tracking-tight hidden">Apparel Store</span>
          </Link>
          <p className="mt-6 text-sm leading-relaxed text-gray-500">
            Elevated essentials for the modern wardrobe. Quality meets design in every detail.
          </p>

          <div className="mt-6 flex gap-3">
            {socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-gray-400 transition-all hover:bg-white hover:text-black hover:scale-110"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">
            Shop
          </h3>
          <ul className="mt-6 space-y-3">
            {shopLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="inline-flex text-sm text-gray-500 transition-colors hover:text-white hover:translate-x-1 duration-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div variants={itemVariants}>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">
            Support
          </h3>
          <ul className="mt-6 space-y-3">
            {supportLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="inline-flex text-sm text-gray-500 transition-colors hover:text-white hover:translate-x-1 duration-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* --- NEWSLETTER SECTION --- */}
        <motion.div variants={itemVariants}>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">
            Stay in the loop
          </h3>
          <p className="mt-6 text-sm text-gray-500">
            Join 25k+ subscribers for early access, design tips, and private sales.
          </p>

          <form className="mt-6 group relative" onSubmit={handleSubscribe}>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 transition-colors group-focus-within:text-white" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === 'loading' || status === 'success'}
                placeholder="you@example.com"
                className={`w-full rounded-xl border bg-white/5 pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-600 focus:outline-none transition-all ${status === 'error'
                  ? 'border-red-500/50 focus:border-red-500'
                  : 'border-white/10 focus:border-white focus:bg-white/10'
                  }`}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading' || status === 'success'}
              className={`mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-black transition-all active:scale-95 ${status === 'success'
                ? 'bg-green-500 hover:bg-green-400'
                : 'bg-white hover:bg-gray-200'
                }`}
            >
              {status === 'loading' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : status === 'success' ? (
                <>
                  Subscribed <Check className="h-4 w-4" />
                </>
              ) : (
                <>
                  Subscribe <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </motion.div>

      </motion.div>

      <div className="mt-16 border-t border-brand-800 pt-8">
        <div className="container mx-auto px-4 max-w-4xl flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Apparel Store Inc. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-gray-600 font-medium">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}