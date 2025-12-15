export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  gender: 'Unisex' | 'Men' | 'Women';
  description: string;
  rating: {
    rate: number;
    count: number;
  };
}

export const products: Product[] = [
  // Extrait de Parfum
  {
    id: 1,
    name: "Daydream Rose",
    price: 285.0,
    category: "Extrait de Parfum",
    gender: "Unisex",
    image: "https://www.thesanctheory.in/cdn/shop/files/the-sanc-theory-day-dream-luxury-perfume.png?v=1763376466&width=1024",
    description: "A hypnotic blend of velvety rose and smoked oud. This extrait de parfum captures the essence of a fleeting dream, lingering on the skin with notes of amber, saffron, and dark petals. Intense, romantic, and unforgettable.",
    rating: { rate: 4.9, count: 120 }
  },
  {
    id: 2,
    name: "Vanilla Absolue",
    price: 310.0,
    category: "Extrait de Parfum",
    gender: "Unisex",
    image: "https://scentira.in/cdn/shop/files/Riiffs_Angelique_Extrai_de_Vanilla_Eau_de_Parfum_3_b343efdf-3912-4b38-996a-f12f892aee6f.png?v=1758360443&width=1000",
    description: "An ode to sophistication. Madagascan vanilla bean meets raw tobacco and cedarwood. Warm, spicy, and deeply comforting, this scent evokes the atmosphere of a dimly lit jazz club. A timeless classic for the modern connoisseur.",
    rating: { rate: 4.8, count: 95 }
  },
  {
    id: 3,
    name: "Santal Noir",
    price: 350.0,
    category: "Extrait de Parfum",
    gender: "Men",
    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwa55892c0/Y0781427/Y0781427_C099700409_E01_RHC.jpg",
    description: "Dark, mysterious, and alluring. Santal Noir centers around the creamy richness of Mysore sandalwood, elevated by black cardamom and cypress. A grounding scent that commands attention without raising its voice.",
    rating: { rate: 4.7, count: 150 }
  },

  // Discovery Sets
  {
    id: 4,
    name: "The Maceration Edit",
    price: 125.0,
    category: "Discovery Sets",
    gender: "Unisex",
    image: "https://fraganote.com/cdn/shop/files/DsetUnisexBestsellers.jpg?v=1740141371&width=1946",
    description: "Explore our olfactory universe with The Maceration Edit. This discovery set features 5 x 2ml vials of our best-selling extraits. Perfect for travel or finding your signature scent before committing to a full bottle.",
    rating: { rate: 5.0, count: 310 }
  },
  {
    id: 5,
    name: "Wood & Spice Collection",
    price: 135.0,
    category: "Discovery Sets",
    gender: "Men",
    image: "https://thesaltworkscompany.com/cdn/shop/files/otwarty_e4c29de8-97a0-4735-9523-2f530ec2ec3b.jpg?format=webp&quality=75&v=1756121522&width=600",
    description: "A curated journey through our warmer notes. Includes testers of Vanilla Rits, Santal Noir, and Amber Dust. Packaged in our signature eco-friendly box, making it an ideal gift for the scent obsessor.",
    rating: { rate: 4.6, count: 85 }
  },

  // Attars / Oils
  {
    id: 6,
    name: "Oud Alif",
    price: 185.0,
    category: "Attars",
    gender: "Unisex",
    image: "https://dubaicollection.eu/wp-content/uploads/2024/07/APA-DE-PARFUM-OTOORI-SANTAL-NOIR-1.webp",
    description: "Pure, concentrated perfection. Oud Alif is a traditional oil-based attar that stays close to the skin. Earthy, leathery, and primal, it evolves throughout the day, revealing layers of musk and resins unique to your body chemistry.",
    rating: { rate: 4.9, count: 200 }
  },
  {
    id: 7,
    name: "Jasmine Absolute",
    price: 165.0,
    category: "Attars",
    gender: "Women",
    image: "https://m.media-amazon.com/images/I/61vY6MEJmHL.jpg",
    description: "Captured at dawn, the Jasmine Absolute attar is a floral explosion. Intoxicating white florals balanced with a hint of green tea and honey. Applied to pulse points, it creates an aura of elegance and grace.",
    rating: { rate: 4.7, count: 140 }
  },
  {
    id: 8,
    name: "Vetiver Roots",
    price: 170.0,
    category: "Attars",
    gender: "Men",
    image: "https://m.media-amazon.com/images/I/61NTxeozS3L._AC_UF1000,1000_QL80_.jpg",
    description: "Raw and damp, like the earth after rain. Vetiver Roots is a grounding oil for the seeking soul. Smoky, green, and woody, it provides a sense of calm and stability in a chaotic world.",
    rating: { rate: 4.5, count: 90 }
  },
];

