'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Facebook, Twitter, Instagram, Linkedin, ArrowRight, Loader2, Check } from 'lucide-react'
import { toast } from 'sonner'

const shopLinks = [
  { label: 'Extraits', href: '/shop?category=Extrait%20de%20Parfum' },
  { label: 'Discovery Sets', href: '/shop?category=Discovery%20Sets' },
  { label: 'Attars & Oils', href: '/shop?category=Attars' },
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

export default function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    if (!email.includes('@')) {
      toast.error('Please enter a valid email address.')
      return
    }

    setStatus('loading')
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const subscribedEmails = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]')

    if (subscribedEmails.includes(email)) {
      setStatus('error')
      toast.error('This email is already subscribed!')
      setTimeout(() => setStatus('idle'), 2000)
      return
    }

    subscribedEmails.push(email)
    localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribedEmails))

    setStatus('success')
    toast.success('Welcome to the club!')
    setEmail('')
    setTimeout(() => setStatus('idle'), 3000)
  }

  return (
    <footer className="bg-earth-100 border-t border-brand-950/10 pt-24 pb-12">
      <div className="container mx-auto px-6 max-w-7xl">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">

          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-8">
              <span className="font-serif text-3xl font-black text-brand-950 tracking-tight">MACERATION</span>
            </Link>
            <p className="font-sans text-brand-950/70 leading-relaxed text-sm max-w-xs mb-8">
              Ancient Ayurvedic wisdom for the modern lifestyle. Pure, organic, and effective.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center border border-brand-950/20 rounded-full text-brand-950/60 hover:text-brand-950 hover:border-brand-950 transition-all"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="font-serif text-lg text-brand-950 mb-6">Shop</h4>
            <ul className="space-y-4">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm font-sans text-brand-950/60 hover:text-brand-950 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-serif text-lg text-brand-950 mb-6">Support</h4>
            <ul className="space-y-4">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm font-sans text-brand-950/60 hover:text-brand-950 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg text-brand-950 mb-6">Newsletter</h4>
            <p className="text-sm font-sans text-brand-950/60 mb-6">
              Subscribe for exclusive updates and early access to new collections.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === 'loading' || status === 'success'}
                className="bg-transparent border-b border-brand-950/20 py-3 text-sm text-brand-950 placeholder:text-brand-950/40 focus:outline-none focus:border-brand-950 transition-colors"
              />
              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="inline-flex items-center justify-between text-xs font-bold uppercase tracking-widest text-brand-950 hover:opacity-70 transition-opacity mt-2"
              >
                <span>{status === 'loading' ? 'Subscribing...' : status === 'success' ? 'Subscribed' : 'Subscribe'}</span>
                {status === 'loading' ? <Loader2 size={14} className="animate-spin" /> : status === 'success' ? <Check size={14} /> : <ArrowRight size={14} />}
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-brand-950/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-sans font-bold uppercase tracking-widest text-brand-950/40">
            © {new Date().getFullYear()} Maceration.
          </p>
          <div className="flex gap-8">
            <Link href="/privacy-policy" className="text-[10px] font-sans font-bold uppercase tracking-widest text-brand-950/40 hover:text-brand-950 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-[10px] font-sans font-bold uppercase tracking-widest text-brand-950/40 hover:text-brand-950 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>

      </div>
    </footer>
  )
}