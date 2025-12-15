'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Send } from 'lucide-react'
import { toast } from 'sonner'

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormStatus('submitting')
    // Simulate network request
    await new Promise(resolve => setTimeout(resolve, 1500))
    setFormStatus('success')
    toast.success('Message sent successfully. We will be in touch shortly.')
  }

  return (
    <div className="bg-earth-50 min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-brand-950/40 mb-3 block">
            We are here to help
          </span>
          <h1 className="text-4xl md:text-5xl font-serif text-brand-950 mb-6">
            Get in Touch
          </h1>
          <p className="text-brand-950/60 font-sans text-lg max-w-2xl mx-auto leading-relaxed">
            Whether you have a question about our scents, your order, or just want to say hello, we are here for you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-12"
          >
            <div className="bg-white p-10 border border-brand-950/10 shadow-xl shadow-brand-950/5">
              <h3 className="text-2xl font-serif text-brand-950 mb-8">Client Services</h3>
              <div className="space-y-8">
                <div className="flex items-start gap-4 group">
                  <div className="p-3 bg-earth-50 text-brand-950 border border-brand-950/10 transition-colors group-hover:bg-brand-950 group-hover:text-white">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="font-serif text-lg text-brand-950 mb-1">Email Us</p>
                    <p className="text-brand-950/60 text-sm font-sans mb-1">concierge@maceration.com</p>
                    <p className="text-brand-950/40 text-xs font-sans uppercase tracking-wider">Mon-Fri, 9am - 6pm EST</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="p-3 bg-earth-50 text-brand-950 border border-brand-950/10 transition-colors group-hover:bg-brand-950 group-hover:text-white">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="font-serif text-lg text-brand-950 mb-1">Visit Our Atelier</p>
                    <p className="text-brand-950/60 text-sm font-sans leading-relaxed">
                      12 Rue des Parfums,<br />
                      Grasse, France 06130
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-10 border border-brand-950/10 shadow-xl shadow-brand-950/5">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-950/40 mb-2">First Name</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-earth-50/50 border border-brand-950/10 px-4 py-3 outline-none focus:border-brand-950 transition-colors font-sans text-brand-950 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-950/40 mb-2">Last Name</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-earth-50/50 border border-brand-950/10 px-4 py-3 outline-none focus:border-brand-950 transition-colors font-sans text-brand-950 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-950/40 mb-2">Email Address</label>
                <input
                  type="email"
                  required
                  className="w-full bg-earth-50/50 border border-brand-950/10 px-4 py-3 outline-none focus:border-brand-950 transition-colors font-sans text-brand-950 text-sm"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-950/40 mb-2">Message</label>
                <textarea
                  rows={5}
                  required
                  className="w-full bg-earth-50/50 border border-brand-950/10 px-4 py-3 outline-none focus:border-brand-950 transition-colors font-sans text-brand-950 text-sm resize-none"
                ></textarea>
              </div>

              <button
                disabled={formStatus !== 'idle'}
                className="w-full bg-brand-950 text-white h-14 font-sans font-bold text-xs uppercase tracking-widest hover:bg-brand-900 transition-all flex items-center justify-center gap-3 shadow-lg shadow-brand-950/20 disabled:opacity-70"
              >
                {formStatus === 'idle' && (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
                {formStatus === 'submitting' && 'Sending...'}
                {formStatus === 'success' && 'Message Sent'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
