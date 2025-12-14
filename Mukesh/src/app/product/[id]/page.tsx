'use client'

import { useState } from 'react'
import { products } from "@/data/products";
import { useCart } from '@/context/CartContext'
import { Star, Heart, Share2, Truck, ShieldCheck, ArrowLeft, Minus, Plus, ShoppingBag } from 'lucide-react'
import Link from "next/link";
import { useRouter } from 'next/navigation'
import { toast } from 'sonner' // ADDED: Import toast
import { motion, AnimatePresence } from 'framer-motion'

// Product-specific reviews
const productReviews: Record<number, Array<{ name: string; initial: string; rating: number; comment: string; date: string }>> = {
    1: [
        { name: "Rajesh Kumar", initial: "R", rating: 5, comment: "This Shilajit resin has transformed my energy levels! I feel more focused and my stamina has noticeably improved. The quality is exceptional - you can tell it's pure and authentic.", date: "5 days ago" },
        { name: "Priya Sharma", initial: "P", rating: 5, comment: "My husband has been using this for 3 weeks and the difference is remarkable. His energy is through the roof and he's more active than ever. Highly recommend for anyone looking for natural vitality boost!", date: "1 week ago" },
        { name: "Michael Chen", initial: "M", rating: 4, comment: "Great product! Takes a few days to notice the effects but definitely worth it. The packaging is premium and the resin is easy to use.", date: "2 weeks ago" }
    ],
    2: [
        { name: "Sarah Williams", initial: "S", rating: 5, comment: "Ashwagandha has been a game-changer for my stress levels. I sleep better, feel calmer, and my anxiety has reduced significantly. This brand is pure and effective!", date: "3 days ago" },
        { name: "Amit Patel", initial: "A", rating: 5, comment: "As someone who works out regularly, this has helped with recovery and reduced my cortisol levels. I feel less stressed and more balanced throughout the day.", date: "1 week ago" },
        { name: "Emma Thompson", initial: "E", rating: 4, comment: "Noticed improvements in my mood and sleep quality within the first week. The capsules are easy to take and don't have any unpleasant taste.", date: "10 days ago" }
    ],
    3: [
        { name: "Vikram Singh", initial: "V", rating: 5, comment: "This oil is incredible for post-workout recovery! My joint pain has reduced dramatically and I feel more flexible. The herbal aroma is soothing too.", date: "4 days ago" },
        { name: "Lisa Anderson", initial: "L", rating: 5, comment: "I use this for my knee pain and it's been a blessing. The warming sensation is comforting and the relief lasts for hours. Best joint oil I've tried!", date: "1 week ago" },
        { name: "Deepak Reddy", initial: "D", rating: 4, comment: "Great for muscle soreness. I massage it after my runs and it helps with inflammation. The traditional formula really works!", date: "2 weeks ago" }
    ],
    4: [
        { name: "Jessica Lee", initial: "J", rating: 5, comment: "Perfect for travel! These packs are so convenient and they really help me stay calm during stressful trips. No more travel anxiety!", date: "6 days ago" },
        { name: "Rohan Mehta", initial: "R", rating: 4, comment: "Great for business trips. Keeps me energized and focused without the jitters of coffee. The portable packaging is brilliant.", date: "1 week ago" }
    ],
    5: [
        { name: "Ananya Iyer", initial: "A", rating: 5, comment: "My skin has never looked better! This oil gives such a beautiful glow and has reduced my dark spots. The saffron quality is premium - you can see the golden tint!", date: "3 days ago" },
        { name: "Meera Kapoor", initial: "M", rating: 5, comment: "Absolutely luxurious! I use this every night and my skin feels so soft and radiant. The fine lines around my eyes have diminished. Worth every penny!", date: "1 week ago" },
        { name: "Sophia Martinez", initial: "S", rating: 5, comment: "This is my holy grail product! My complexion is more even and my skin looks naturally luminous. The texture is rich but absorbs beautifully.", date: "10 days ago" }
    ],
    6: [
        { name: "Kavita Nair", initial: "K", rating: 5, comment: "My hair fall has reduced by 70%! I've been using this for a month and I can see new baby hairs growing. The bhringraj really works wonders.", date: "5 days ago" },
        { name: "Ritu Desai", initial: "R", rating: 4, comment: "Great product for hair growth. My hair feels thicker and healthier. The spray format is convenient for daily use.", date: "2 weeks ago" },
        { name: "Natasha Gupta", initial: "N", rating: 5, comment: "Finally found something that works! My scalp feels nourished and my hair has a natural shine now. No more excessive shedding!", date: "1 week ago" }
    ],
    7: [
        { name: "Divya Krishnan", initial: "D", rating: 5, comment: "This has helped balance my hormones naturally. My cycles are more regular and I feel more energetic. Shatavari is truly the queen of herbs!", date: "4 days ago" },
        { name: "Anjali Verma", initial: "A", rating: 5, comment: "Wonderful tonic for women's health. I've noticed improved energy levels and better mood balance. Highly recommend for all women!", date: "1 week ago" }
    ],
    8: [
        { name: "Neha Joshi", initial: "N", rating: 5, comment: "This face wash is so gentle yet effective! My skin feels clean without being stripped. The rose scent is divine and my acne has cleared up.", date: "3 days ago" },
        { name: "Pooja Rao", initial: "P", rating: 4, comment: "Love how this cleanses without drying. The neem helps with blemishes and the rose keeps my skin hydrated. Perfect balance!", date: "1 week ago" },
        { name: "Shreya Malhotra", initial: "S", rating: 5, comment: "Best face wash for combination skin! Doesn't irritate my sensitive areas and controls oil in my T-zone. My skin looks fresh all day.", date: "5 days ago" }
    ],
    9: [
        { name: "Arjun Khanna", initial: "A", rating: 5, comment: "The sandalwood scent is authentic and calming. My skin feels incredibly soft and the dryness has completely gone. Great for daily use!", date: "6 days ago" },
        { name: "Karan Bhatia", initial: "K", rating: 5, comment: "This oil is perfect for after-shower application. Absorbs quickly and leaves skin smooth without being greasy. The Mysore sandalwood is top quality!", date: "1 week ago" }
    ]
}

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
    const { addToCart } = useCart()
    const router = useRouter()

    const product = products.find((p) => p.id === parseInt(params.id));

    const [quantity, setQuantity] = useState(1)
    const [selectedImage] = useState(product?.image || '')
    const [activeTab, setActiveTab] = useState<'description' | 'reviews' | 'shipping'>('description')

    if (!product) return <div className="min-h-[50vh] flex items-center justify-center text-ink font-medium">Product not found</div>;

    const relatedProducts = products
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 4)

    // Get reviews for this product
    const reviews = productReviews[product.id] || []

    const increment = () => setQuantity(prev => prev + 1)
    const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1))

    const handleAddToCart = () => {
        addToCart(product, quantity)
        toast.success(`${quantity} x ${product.name} added to cart!`, {
            description: 'You can check out now or continue shopping.',
            duration: 3000
        });
    }

    const handleBuyNow = () => {
        addToCart(product, quantity)
        toast.success(`Added ${quantity} x ${product.name} to cart. Redirecting to checkout...`, {
            duration: 1500
        });
        setTimeout(() => router.push('/checkout'), 1500);
    }

    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    }

    return (
        <div className="container mx-auto px-4 py-8 mt-20 max-w-7xl font-sans">

            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-8"
            >
                <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 text-sm font-bold text-gray-600 bg-white border border-gray-200 px-5 py-2.5 rounded-full shadow-sm hover:bg-brand-50 hover:text-brand-600 hover:border-brand-100 transition-all active:scale-95 group"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Shop
                </Link>
            </motion.div>

            <div className="bg-white border border-gray-100 rounded-[2rem] p-6 lg:p-12 shadow-soft mb-16 relative overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 relative z-10">

                    {/* --- IMAGE SECTION --- */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fadeIn}
                        className="flex flex-col gap-4"
                    >
                        <div className="relative aspect-[3/4] bg-gray-50 rounded-3xl overflow-hidden shadow-inner border border-gray-100 mx-auto w-full max-w-[380px] group">
                            <img
                                src={selectedImage}
                                alt={product.name}
                                className="w-full h-full object-contain lg:object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <button className="absolute top-5 right-5 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:text-red-500 hover:scale-110 transition-all z-10 text-gray-400">
                                <Heart size={22} />
                            </button>
                        </div>
                    </motion.div>

                    {/* --- PRODUCT DETAILS SECTION --- */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: { opacity: 0, x: 20 },
                            visible: { opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.2 } }
                        }}
                        className="flex flex-col justify-center"
                    >
                        <span className="inline-block text-xs font-bold tracking-widest text-brand-600 uppercase mb-3 bg-brand-50 px-3 py-1 rounded-full w-fit">
                            {product.category}
                        </span>
                        <h1 className="text-3xl md:text-5xl font-black text-ink mb-4 leading-tight tracking-tight">
                            {product.name}
                        </h1>
                        <div className="flex items-center gap-6 mb-8 text-sm border-b border-gray-100 pb-8">
                            <div className="flex items-center gap-2">
                                <div className="flex text-accent-500">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={18} fill={i < Math.round(product.rating.rate) ? "currentColor" : "none"} strokeWidth={2.5} />
                                    ))}
                                </div>
                                <span className="font-bold text-ink text-base">{product.rating.rate}</span>
                            </div>
                            <span className="text-gray-400">|</span>
                            <span className="text-brand-600 font-bold hover:underline cursor-pointer">{product.rating.count} Verified Reviews</span>
                            <span className="text-gray-400">|</span>
                            <span className="text-emerald-600 font-bold flex items-center gap-1.5 bf-emerald-50 px-2 py-0.5 rounded-md text-xs uppercase tracking-wide bg-emerald-50">In Stock</span>
                        </div>

                        <div className="flex items-end gap-3 mb-8">
                            <div className="text-5xl font-black text-ink tracking-tight">
                                ${product.price.toFixed(2)}
                            </div>
                            <span className="text-gray-400 mb-2 font-medium line-through decoration-2 text-lg">
                                ${(product.price * 1.2).toFixed(2)}
                            </span>
                            <span className="mb-2 text-xs font-bold text-white bg-red-500 px-2 py-1 rounded-md">SAVE 20%</span>
                        </div>

                        <p className="text-gray-600 leading-relaxed mb-10 text-lg">
                            {product.description}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-5 mb-10">
                            <div className="inline-flex items-center bg-gray-50 border border-gray-200 rounded-full h-14 w-full sm:w-40 px-1">
                                <button onClick={decrement} className="w-12 h-full flex items-center justify-center hover:bg-white hover:shadow-sm rounded-full transition-all text-gray-500 hover:text-ink disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:shadow-none" disabled={quantity <= 1}><Minus size={18} /></button>
                                <span className="flex-1 text-center font-bold text-xl text-ink">{quantity}</span>
                                <button onClick={increment} className="w-12 h-full flex items-center justify-center hover:bg-white hover:shadow-sm rounded-full transition-all text-gray-500 hover:text-ink"><Plus size={18} /></button>
                            </div>
                            <button onClick={handleAddToCart} className="flex-1 bg-ink text-white h-14 rounded-full font-bold text-lg hover:bg-brand-600 transition-all shadow-lg shadow-brand-200 active:scale-[0.98] flex items-center justify-center gap-3">
                                <ShoppingBag size={20} /> Add to Cart
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-xs text-gray-600 bg-gray-50/80 p-5 rounded-2xl border border-gray-100">
                            <div className="flex items-center gap-3"><Truck size={20} className="text-brand-600" /> <span className="font-semibold">Free Delivery</span> over $100</div>
                            <div className="flex items-center gap-3"><ShieldCheck size={20} className="text-brand-600" /> <span className="font-semibold">2 Year Warranty</span> included</div>
                            <div className="flex items-center gap-3"><Share2 size={20} className="text-brand-600" /> <span className="font-semibold">30 Day Returns</span> policy</div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24">

                <div className="lg:col-span-2 space-y-10">
                    <div className="border-b border-gray-100 sticky top-20 bg-white/95 backdrop-blur-md z-20 pt-4">
                        <div className="flex gap-8 overflow-x-auto no-scrollbar">
                            {(['description', 'reviews', 'shipping'] as const).map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`pb-4 text-sm font-bold uppercase tracking-widest border-b-2 transition-all whitespace-nowrap ${activeTab === tab
                                        ? 'border-brand-600 text-brand-600'
                                        : 'border-transparent text-gray-400 hover:text-gray-600'
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="prose prose-lg prose-slate max-w-none text-gray-600 leading-relaxed min-h-[200px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                {activeTab === 'description' && (
                                    <div>
                                        <h3 className="text-2xl font-bold text-ink mb-4">Product Details</h3>
                                        <p>{product.description}</p>
                                    </div>
                                )}

                                {activeTab === 'reviews' && (
                                    <div className="space-y-8">
                                        <h3 className="font-bold text-2xl text-ink mb-6">Customer Reviews</h3>
                                        {reviews.length > 0 ? (
                                            reviews.map((review, idx) => (
                                                <div key={idx} className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm">
                                                    <div className="flex items-center justify-between mb-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-10 h-10 bg-gradient-to-br from-brand-100 to-brand-200 rounded-full flex items-center justify-center text-brand-700 font-bold">
                                                                {review.initial}
                                                            </div>
                                                            <div>
                                                                <span className="font-bold text-ink block">{review.name}</span>
                                                                <span className="text-xs text-gray-400">{review.date}</span>
                                                            </div>
                                                        </div>
                                                        <div className="flex text-accent-500">
                                                            {[...Array(5)].map((_, starIdx) => (
                                                                <Star key={starIdx} size={14} fill={starIdx < review.rating ? "currentColor" : "none"} strokeWidth={starIdx < review.rating ? 0 : 2} className={starIdx >= review.rating ? "text-gray-300" : ""} />
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <p className="text-gray-600 italic">"{review.comment}"</p>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-gray-500 text-center py-8">No reviews yet. Be the first to review this product!</p>
                                        )}
                                    </div>
                                )}

                                {activeTab === 'shipping' && (
                                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8">
                                        <h3 className="text-xl font-bold text-ink mb-4">Shipping Information</h3>
                                        <p className="mb-4">We offer <strong className="text-brand-600">Free Standard Shipping</strong> on all orders over $100. For orders under $100, a flat rate of $5.99 applies.</p>
                                        <ul className="space-y-2 list-disc pl-5 mb-6">
                                            <li>Standard Shipping: 3-5 Business Days</li>
                                            <li>Express Shipping: 1-2 Business Days</li>
                                        </ul>
                                        <h3 className="text-xl font-bold text-ink mb-4">Returns</h3>
                                        <p>If you're not completely satisfied with your purchase, you may return it within 30 days for a full refund or exchange. Items must be unused and in original packaging.</p>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                <div>
                    <h3 className="font-bold text-xl text-ink mb-6 pb-2 border-b border-gray-100">You Might Also Like</h3>
                    <div className="flex flex-col gap-6">
                        {relatedProducts.map((p) => (
                            <Link key={p.id} href={`/product/${p.id}`} className="group flex gap-4 items-center bg-white p-3 rounded-2xl border border-gray-100 transition-all hover:shadow-md hover:border-brand-100">
                                <div className="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100">
                                    <img src={p.image} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm text-ink group-hover:text-brand-600 transition-colors line-clamp-2 leading-snug mb-1">{p.name}</h4>
                                    <p className="text-gray-400 text-xs mb-2 font-medium bg-gray-50 inline-block px-2 py-0.5 rounded">{p.category}</p>
                                    <p className="font-black text-sm text-ink">${p.price.toFixed(2)}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
