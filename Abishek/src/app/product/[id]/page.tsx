'use client'

import { useState } from 'react'
import { products } from "@/data/products";
import { useCart } from '@/context/CartContext'
import { useWishlist } from '@/context/WishlistContext'
import { Star, Heart, Share2, Truck, ShieldCheck, ArrowLeft, Minus, Plus, ShoppingBag } from 'lucide-react'
import Link from "next/link";
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'
import ProductGridCard from '@/components/ProductGridCard'

// Product-specific reviews (keeping the mock data)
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
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
    const router = useRouter()

    const product = products.find((p) => p.id === parseInt(params.id));

    const [quantity, setQuantity] = useState(1)
    const [activeTab, setActiveTab] = useState<'description' | 'reviews' | 'shipping'>('description')

    if (!product) return <div className="min-h-[60vh] flex items-center justify-center text-brand-950/60 font-sans tracking-widest uppercase">Product not found</div>;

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

    const inWishlist = product ? isInWishlist(product.id) : false

    const handleWishlist = () => {
        if (!product) return
        if (inWishlist) {
            removeFromWishlist(product.id)
            toast.info('Removed from wishlist')
        } else {
            addToWishlist(product)
            toast.success('Added to wishlist')
        }
    }

    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    }

    return (
        <div className="bg-earth-50 min-h-screen">
            <div className="container mx-auto px-6 py-12 pt-16 lg:pt-24 max-w-7xl font-sans">

                <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-8"
                >
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-2 text-xs font-bold font-sans uppercase tracking-widest text-brand-950/60 hover:text-brand-950 transition-colors group"
                    >
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Collection
                    </Link>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-24">

                    {/* --- IMAGE SECTION --- */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fadeIn}
                        className="relative"
                    >
                        <div className="bg-white p-4 lg:p-6 border border-brand-950/10 shadow-xl shadow-brand-950/5">
                            <div className="relative aspect-[3/4] bg-earth-100 overflow-hidden w-full">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-cover object-center"
                                />
                            </div>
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
                        <span className="text-xs font-bold font-sans tracking-[0.2em] text-brand-950/40 uppercase mb-4">
                            {product.category}
                        </span>

                        <h1 className="text-4xl md:text-5xl font-serif font-medium text-brand-950 mb-6 leading-tight">
                            {product.name}
                        </h1>

                        <div className="flex items-center gap-6 mb-8 text-sm border-b border-brand-950/10 pb-8">
                            <div className="flex items-center gap-2">
                                <div className="flex text-brand-950">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={14} fill={i < Math.round(product.rating.rate) ? "currentColor" : "none"} strokeWidth={1.5} />
                                    ))}
                                </div>
                                <span className="font-sans font-medium text-brand-950/60 ml-2">{product.rating.rate}</span>
                            </div>
                            <span className="text-brand-950/20">|</span>
                            <span className="text-brand-950/60 font-sans hover:text-brand-950 cursor-pointer transition-colors">{product.rating.count} Reviews</span>
                        </div>

                        <div className="flex items-baseline gap-4 mb-8">
                            <div className="text-3xl font-sans font-medium text-brand-950">
                                ${product.price.toFixed(2)}
                            </div>
                            {(product.price > 50) && (
                                <>
                                    <span className="text-brand-950/40 font-sans line-through text-lg">
                                        ${(product.price * 1.2).toFixed(2)}
                                    </span>
                                </>
                            )}
                        </div>

                        <p className="text-brand-950/70 font-sans leading-relaxed mb-10 text-base lg:text-lg max-w-lg">
                            {product.description}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-5 mb-12">
                            <div className="inline-flex items-center justify-between border border-brand-950/20 h-14 w-full sm:w-40 px-4">
                                <button onClick={decrement} className="text-brand-950/40 hover:text-brand-950 transition-colors disabled:opacity-20" disabled={quantity <= 1}>
                                    <Minus size={16} />
                                </button>
                                <span className="font-sans font-medium text-brand-950">{quantity}</span>
                                <button onClick={increment} className="text-brand-950/40 hover:text-brand-950 transition-colors">
                                    <Plus size={16} />
                                </button>
                            </div>
                            <button
                                onClick={handleAddToCart}
                                className="flex-1 bg-brand-950 text-white h-14 px-8 font-sans font-bold text-xs uppercase tracking-widest hover:bg-brand-900 transition-all flex items-center justify-center gap-3 shadow-lg shadow-brand-950/20"
                            >
                                <ShoppingBag size={16} /> Add to Cart
                            </button>
                            <button
                                onClick={handleWishlist}
                                className={`h-14 w-14 flex flex-none items-center justify-center border border-brand-950/20 transition-all ${inWishlist ? 'bg-brand-950 text-white' : 'text-brand-950 hover:bg-brand-950 hover:text-white'}`}
                                title={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                            >
                                <Heart size={20} fill={inWishlist ? "currentColor" : "none"} />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-brand-950/10">
                            <div className="flex flex-col gap-2">
                                <Truck size={20} className="text-brand-950/40" />
                                <span className="text-xs font-sans font-bold uppercase tracking-wider text-brand-950">Free Delivery</span>
                                <span className="text-[10px] text-brand-950/60">On orders over $100</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <ShieldCheck size={20} className="text-brand-950/40" />
                                <span className="text-xs font-sans font-bold uppercase tracking-wider text-brand-950">Authentic</span>
                                <span className="text-[10px] text-brand-950/60">Guaranteed original</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <Share2 size={20} className="text-brand-950/40" />
                                <span className="text-xs font-sans font-bold uppercase tracking-wider text-brand-950">Returns</span>
                                <span className="text-[10px] text-brand-950/60">30 Day policy</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* --- TABS SECTION --- */}
                <div className="max-w-4xl mx-auto mb-24">
                    <div className="flex justify-center gap-12 mb-12 border-b border-brand-950/10">
                        {(['description', 'reviews', 'shipping'] as const).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`pb-4 text-xs font-sans font-bold uppercase tracking-[0.2em] transition-all relative ${activeTab === tab
                                    ? 'text-brand-950'
                                    : 'text-brand-950/40 hover:text-brand-950/70'
                                    }`}
                            >
                                {tab}
                                {activeTab === tab && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute bottom-0 left-0 right-0 h-px bg-brand-950"
                                    />
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="min-h-[200px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                {activeTab === 'description' && (
                                    <div className="prose prose-brand max-w-none text-center">
                                        <p className="text-brand-950/70 leading-relaxed text-lg">{product.description}</p>
                                        <p className="text-brand-950/70 leading-relaxed mt-4">
                                            Crafted with the finest ingredients, this scent tells a story of elegance and timeless beauty.
                                            Perfect for those who appreciate the subtle art of perfumery.
                                        </p>
                                    </div>
                                )}

                                {activeTab === 'reviews' && (
                                    <div className="space-y-8 max-w-2xl mx-auto">
                                        {reviews.length > 0 ? (
                                            reviews.map((review, idx) => (
                                                <div key={idx} className="border-b border-brand-950/10 pb-8 last:border-0">
                                                    <div className="flex items-center justify-between mb-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 h-8 bg-brand-950 text-white rounded-full flex items-center justify-center text-xs font-sans font-bold">
                                                                {review.initial}
                                                            </div>
                                                            <div>
                                                                <span className="font-serif font-medium text-brand-950 block">{review.name}</span>
                                                            </div>
                                                        </div>
                                                        <span className="text-xs font-sans text-brand-950/40 uppercase tracking-wider">{review.date}</span>
                                                    </div>
                                                    <div className="flex text-brand-950 mb-3">
                                                        {[...Array(5)].map((_, starIdx) => (
                                                            <Star key={starIdx} size={12} fill={starIdx < review.rating ? "currentColor" : "none"} strokeWidth={1} />
                                                        ))}
                                                    </div>
                                                    <p className="text-brand-950/70 italic font-serif">"{review.comment}"</p>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-brand-950/40 text-center py-8">No reviews yet. Be the first to review this product!</p>
                                        )}
                                    </div>
                                )}

                                {activeTab === 'shipping' && (
                                    <div className="max-w-2xl mx-auto text-center space-y-8">
                                        <div>
                                            <h4 className="font-serif font-medium text-brand-950 mb-2">Delivery</h4>
                                            <p className="text-brand-950/70">We offer complimentary standard shipping on all orders over $100.</p>
                                        </div>
                                        <div>
                                            <h4 className="font-serif font-medium text-brand-950 mb-2">Returns</h4>
                                            <p className="text-brand-950/70">If you are not completely satisfied, you may return the item within 30 days for a full refund.</p>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                {/* --- RELATED PRODUCTS --- */}
                <div className="border-t border-brand-950/10 pt-16">
                    <h3 className="text-2xl font-serif font-medium text-brand-950 mb-10 text-center">You May Also Desire</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {relatedProducts.map((p) => (
                            <ProductGridCard key={p.id} product={p} />
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
