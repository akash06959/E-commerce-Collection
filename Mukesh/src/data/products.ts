export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  gender: 'Men' | 'Women';
  description: string;
  rating: {
    rate: number;
    count: number;
  };
}

export const products: Product[] = [
  // Wellness and Relaxations
  {
    id: 1,
    name: "Himalayan Shilajit Resin",
    price: 45.0,
    category: "Wellness and Relaxations",
    gender: "Men",
    image: "https://m.media-amazon.com/images/I/61QkZc0XckL.jpg",
    description: "Our Himalayan Shilajit Resin is a pure, potent, and organic substance harvested from the high altitudes of the Himalayas. This mineral-rich resin helps boost stamina, enhance energy levels, and improve overall vitality. Known for its rejuvenating properties, it supports physical performance and mental clarity, making it an essential supplement for men seeking peak wellness.",
    rating: { rate: 4.9, count: 420 }
  },
  {
    id: 2,
    name: "Ashwagandha Root Extract",
    price: 25.0,
    category: "Wellness and Relaxations",
    gender: "Men",
    image: "https://images-static.nykaa.com/media/catalog/product/c/2/c2ce6beHEAAJ00000011_1.jpg",
    description: "Experience the calming power of Ashwagandha Root Extract, a premium adaptogen designed to combat stress and anxiety. These capsules support muscle recovery, enhance focus, and promote a balanced mood. Ideal for maintaining mental and physical resilience in a busy lifestyle.",
    rating: { rate: 4.7, count: 315 }
  },
  {
    id: 3,
    name: "Mahanarayan Joint Oil",
    price: 30.0,
    category: "Wellness and Relaxations",
    gender: "Men",
    image: "https://images-static.nykaa.com/media/catalog/product/tr:h-800,w-800,cm-pad_resize/4/2/4268412baidy00000251.jpg",
    description: "Mahanarayan Joint Oil is a traditional Ayurvedic formulation enriched with essential herbs to soothe sore muscles and relieve joint stiffness. This therapeutic oil penetrates deep into the tissues to reduce inflammation, improve flexibility, and support healthy joint function, perfect for post-workout recovery or daily relief.",
    rating: { rate: 4.8, count: 150 }
  },
  {
    id: 7,
    name: "Shatavari Balance",
    price: 32.0,
    category: "Wellness and Relaxations",
    gender: "Women",
    image: "https://m.media-amazon.com/images/I/616SvtQ+ElL._AC_UF1000,1000_QL80_.jpg",
    description: "Shatavari Balance is a rejuvenating herbal tonic crafted specifically for women's health. It supports hormonal balance, reproductive wellness, and vitality. Known as the 'Queen of Herbs', Shatavari nurtures the body, reduces fatigue, and promotes emotional well-being throughout all stages of life.",
    rating: { rate: 4.8, count: 210 }
  },

  // Travel-Friendly Ayurveda
  {
    id: 4,
    name: "Ashwagandha Travel Packs",
    price: 20.0,
    category: "Travel-Friendly Ayurveda",
    gender: "Men",
    image: "https://www.soilorigin.in/cdn/shop/files/SuperfoodWellnessPack_slide13.png?v=1728469838&width=1920",
    description: "Stay balanced on the go with our Ashwagandha Travel Packs. These convenient, portable capsules provide instant stress relief and sustained energy during your travels. Whether on a business trip or vacation, maintain your calm and vitality with this travel-friendly Ayurvedic essential.",
    rating: { rate: 4.6, count: 180 }
  },

  // Skin and Body
  {
    id: 5,
    name: "Kumkumadi Tailam",
    price: 55.0,
    category: "Skin and Body",
    gender: "Women",
    image: "https://thetribeconcepts.com/cdn/shop/files/24K_KUMKUMADI_THAILAM_Large_afad6ec5-a667-4267-8467-beac296bdf6d.webp?crop=center&height=1200&v=1725263630&width=1200",
    description: "Unveil a radiant glow with Kumkumadi Tailam, a luxurious blend of saffron and rare herbs. This legendary Ayurvedic oil brightens the complexion, evens out skin tone, and reduces signs of aging. Its rich, nourishing formula penetrates deep to hydrate and revitalize, leaving your skin soft, smooth, and luminous.",
    rating: { rate: 4.9, count: 530 }
  },
  {
    id: 6,
    name: "Bhringraj Hair Vitalizer",
    price: 28.0,
    category: "Skin and Body",
    gender: "Women",
    image: "https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/12529712/2023/11/20/5275a89c-90b3-4808-aded-cc3188685f511700477077761-Forest-Essentials-Hair-Vitalizer-Bhringraj-Hair-Spray-for-Ha-1.jpg",
    description: "Revitalize your hair with our Bhringraj Hair Vitalizer, an intense herbal therapy designed to combat hair fall and stimulate lush growth. Enriched with Bhringraj and other potent herbs, this spray strengthens hair roots, nourishes the scalp, and adds a natural shine, promoting thicker and healthier hair.",
    rating: { rate: 4.7, count: 290 }
  },
  {
    id: 8,
    name: "Rose & Neem Face Wash",
    price: 18.0,
    category: "Skin and Body",
    gender: "Women",
    image: "https://d2p5rd30inmhrb.cloudfront.net/m2/media/catalog/product/m/u/mulberry_neem_facewash_1.jpg",
    description: "Refresh your skin with our Rose & Neem Face Wash, a gentle yet effective cleanser that combines the hydrating properties of rose with the purifying power of neem. This balancing formula removes impurities, fights blemishes, and soothes irritation without stripping natural moisture, leaving your face feeling fresh and clear.",
    rating: { rate: 4.5, count: 340 }
  },
  {
    id: 9,
    name: "Sandalwood Body Elixir",
    price: 22.0,
    category: "Skin and Body",
    gender: "Men",
    image: "https://www.sothys.fr/images/Elixir-nourrissant-corps-Santal-Jasmin-indonesie-ancestrale-Sothys-Paris-2025-2_6213_800.png",
    description: "Indulge your skin with the Sandalwood Body Elixir, a nourishing oil infused with the calming scent of Mysore Sandalwood. This rich elixir hydrates and softens the skin, improving texture and elasticity. Its soothing properties relax the mind and body, making it the perfect addition to your daily self-care ritual.",
    rating: { rate: 4.6, count: 180 }
  },
];

