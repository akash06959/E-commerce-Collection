'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function ReturnsPage() {
    return (
        <div className="bg-earth-50 min-h-screen pt-32 pb-20">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-950/40 mb-3 block">
                        Our Guarantee
                    </span>
                    <h1 className="text-4xl md:text-5xl font-serif text-brand-950 mb-6">
                        Returns & Exchanges
                    </h1>
                </motion.div>

                <div className="bg-white p-10 md:p-16 border border-brand-950/10 shadow-xl shadow-brand-950/5 space-y-12">

                    <section>
                        <h2 className="text-2xl font-serif text-brand-950 mb-4">Our Policy</h2>
                        <p className="text-brand-950/70 font-sans leading-relaxed text-sm">
                            We accept returns of unopened products in their original packaging within 30 days of purchase. Due to health and hygiene regulations, we cannot accept returns of used or opened cosmetic products, fragrances, or skincare items unless they are defective.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-brand-950 mb-4">How to Initiate a Return</h2>
                        <ol className="list-decimal list-inside space-y-4 text-brand-950/70 font-sans text-sm">
                            <li>
                                <strong>Contact our Client Services</strong> team at <a href="mailto:concierge@maceration.com" className="text-brand-950 border-b border-brand-950/30">concierge@maceration.com</a> with your order number and reason for return.
                            </li>
                            <li>
                                Wait for approval and a Return Merchandise Authorization (RMA) number.
                            </li>
                            <li>
                                Pack the item securely in its original packaging.
                            </li>
                            <li>
                                Ship the item to the address provided by our team. We recommend using a trackable shipping service.
                            </li>
                        </ol>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-brand-950 mb-4">Refunds</h2>
                        <p className="text-brand-950/70 font-sans leading-relaxed text-sm">
                            Once your return is received and inspected, we will send you an email to notify you that we have received your returned item. We will also notify you of the approval or rejection of your refund. If approved, your refund will be processed, and a credit will automatically be applied to your credit card or original method of payment within 10 business days.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-brand-950 mb-4">Exchanges</h2>
                        <p className="text-brand-950/70 font-sans leading-relaxed text-sm mb-4">
                            We only replace items if they are defective or damaged. If you need to exchange it for the same item, send us an email at <a href="mailto:concierge@maceration.com" className="text-brand-950 border-b border-brand-950/30">concierge@maceration.com</a>.
                        </p>
                    </section>

                    <div className="pt-8 border-t border-brand-950/10 text-center">
                        <p className="text-brand-950/60 font-sans text-sm mb-6">Have more questions?</p>
                        <Link href="/contact" className="inline-block bg-brand-950 text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-brand-900 transition-colors">
                            Contact Us
                        </Link>
                    </div>

                </div>

            </div>
        </div>
    )
}
