'use client'

import { motion } from 'framer-motion'

export default function ShippingPage() {
    return (
        <div className="bg-earth-50 min-h-screen pt-32 pb-20">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-950/40 mb-3 block">
                        Delivery Information
                    </span>
                    <h1 className="text-4xl md:text-5xl font-serif text-brand-950 mb-6">
                        Shipping & Returns
                    </h1>
                </motion.div>

                <div className="bg-white p-10 md:p-16 border border-brand-950/10 shadow-xl shadow-brand-950/5 space-y-12">

                    <section>
                        <h2 className="text-2xl font-serif text-brand-950 mb-4">Processing Time</h2>
                        <p className="text-brand-950/70 font-sans leading-relaxed text-sm">
                            All orders are processed within 1 to 2 business days (excluding weekends and holidays) after receiving your order confirmation email. You will receive another notification when your order has shipped.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-brand-950 mb-4">Domestic Shipping Rates</h2>
                        <p className="text-brand-950/70 font-sans leading-relaxed text-sm mb-4">
                            We offer complimentary standard shipping on all domestic orders over $150. For orders under $150, shipping rates are calculated at checkout.
                        </p>
                        <ul className="grid gap-4 mt-6">
                            <li className="flex justify-between items-center border-b border-brand-950/10 pb-4">
                                <span className="font-sans font-bold text-sm text-brand-950">Standard (3-5 Business Days)</span>
                                <span className="font-sans text-sm text-brand-950">$12.00</span>
                            </li>
                            <li className="flex justify-between items-center border-b border-brand-950/10 pb-4">
                                <span className="font-sans font-bold text-sm text-brand-950">Express (1-2 Business Days)</span>
                                <span className="font-sans text-sm text-brand-950">$25.00</span>
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-brand-950 mb-4">International Shipping</h2>
                        <p className="text-brand-950/70 font-sans leading-relaxed text-sm">
                            We currently ship to select international destinations including Canada, UK, Australia, and parts of the EU. Shipping charges for your order will be calculated and displayed at checkout. Your order may be subject to import duties and taxes, which are incurred once a shipment reaches your destination country. Maceration is not responsible for these charges if they are applied.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-brand-950 mb-4">Order Tracking</h2>
                        <p className="text-brand-950/70 font-sans leading-relaxed text-sm">
                            When your order has shipped, you will receive an email notification from us which will include a tracking number you can use to check its status. Please allow 48 hours for the tracking information to become available.
                        </p>
                    </section>

                </div>

            </div>
        </div>
    )
}
