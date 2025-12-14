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
  colorImages: {
    [key: string]: string
  };
}

export const products: Product[] = [
  // Sarees
  {
    id: 1,
    name: "Banarasi Silk Saree",
    price: 199.99,
    category: "Sarees",
    gender: "Women",
    image: "https://mahavirs.com/cdn/shop/files/768424E9-D5D4-4479-BC8A-DD5AB2536BDC.jpg?v=1735049257&width=3024",
    description: "Authentic Banarasi silk saree with intricate gold zari work, perfect for weddings.",
    rating: { rate: 4.9, count: 120 },
    colorImages: {
      'Red': 'https://mahavirs.com/cdn/shop/files/768424E9-D5D4-4479-BC8A-DD5AB2536BDC.jpg?v=1735049257&width=3024',
      'Blue': 'https://shadesofbenares.com/cdn/shop/files/Photoroom_20241224_144547.jpg?v=1735309960'
    }
  },
  {
    id: 2,
    name: "Kanjivaram Saree",
    price: 249.99,
    category: "Sarees",
    gender: "Women",
    image: "https://www.zilikaa.com/cdn/shop/files/I-03_3fdea110-e260-49a4-9a77-3e99840a4756.jpg?v=1729332879",
    description: "Traditional Kanjivaram saree famous for its durability and shine.",
    rating: { rate: 4.8, count: 95 },
    colorImages: {
      'Gold': 'https://www.zilikaa.com/cdn/shop/files/I-03_3fdea110-e260-49a4-9a77-3e99840a4756.jpg?v=1729332879',
      'Green': 'https://sudathi.com/cdn/shop/files/3743S107_1.jpg?v=1756403293'
    }
  },
  {
    id: 3,
    name: "Georgette Floral Saree",
    price: 89.99,
    category: "Sarees",
    gender: "Women",
    image: "https://www.vishalprints.in/cdn/shop/files/SUHANA-48812-01_4bcc5c68-810d-4664-992d-07a8b3326ce7.jpg?v=1719113125",
    description: "Lightweight georgette saree with elegant floral prints for casual events.",
    rating: { rate: 4.6, count: 210 },
    colorImages: {
      'Pink': 'https://www.vishalprints.in/cdn/shop/files/SUHANA-48812-01_4bcc5c68-810d-4664-992d-07a8b3326ce7.jpg?v=1719113125',
      'Yellow': 'https://www.soch.com/media/catalog/product/s/r/srevemb101546a_04_1.jpg'
    }
  },

  // Kurtas (Women)
  {
    id: 4,
    name: "Anarkali Kurta Set",
    price: 129.99,
    category: "Kurtas",
    gender: "Women",
    image: "https://www.inweaveindia.com/cdn/shop/files/6453679098334_1_1500x2000.jpg?v=1742402433",
    description: "Flowing Anarkali kurta with churidar and dupatta.",
    rating: { rate: 4.7, count: 180 },
    colorImages: {
      'White': 'https://www.inweaveindia.com/cdn/shop/files/6453679098334_1_1500x2000.jpg?v=1742402433',
      'Pink': 'https://www.truebrowns.com/cdn/shop/files/1_1a4fdf1a-6a61-48f4-9796-3a16c124c53a.jpg?v=1758481101&width=2500'
    }
  },
  {
    id: 5,
    name: "Design Block Print Kurta",
    price: 59.99,
    category: "Kurtas",
    gender: "Women",
    image: "https://sutraclothing.in/cdn/shop/files/IMG_5026.webp?v=1718183369&width=2048",
    description: "Contemporary block print kurta in breathable cotton.",
    rating: { rate: 4.5, count: 240 },
    colorImages: {
      'Blue': 'https://sutraclothing.in/cdn/shop/files/IMG_5026.webp?v=1718183369&width=2048',
      'Red': 'https://d2x02matzb08hy.cloudfront.net/img/clothing/hero_image/781230863/KI-1109.jpg'
    }
  },

  // Lehengas
  {
    id: 6,
    name: "Bridal Velvet Lehenga",
    price: 499.99,
    category: "Lehengas",
    gender: "Women",
    image: "https://assets0.mirraw.com/images/13543356/image_original_zoom.jpeg?1758728015",
    description: "Exquisite velvet lehenga with heavy zardosi work for the bride.",
    rating: { rate: 5.0, count: 60 },
    colorImages: {
      'Maroon': 'https://assets0.mirraw.com/images/13543356/image_original_zoom.jpeg?1758728015',
      'Red': 'https://shobitam.in/cdn/shop/files/MKJ_7441.jpg?v=1756203720'
    }
  },
  {
    id: 7,
    name: "Floral Silk Lehenga",
    price: 299.99,
    category: "Lehengas",
    gender: "Women",
    image: "https://clothsvilla.com/cdn/shop/products/7513-A_1000x.jpg?v=1672410586",
    description: "Modern silk lehenga with pastel floral prints.",
    rating: { rate: 4.8, count: 85 },
    colorImages: {
      'Pink': 'https://clothsvilla.com/cdn/shop/products/7513-A_1000x.jpg?v=1672410586',
      'Peach': 'https://aditiguptaofficial.com/cdn/shop/files/custom_resized_f4c37d89-b8f1-42b.jpg?v=1683616087&width=2048'
    }
  },

  // Sherwanis / Men's Ethnic
  {
    id: 8,
    name: "Royal Cream Sherwani",
    price: 349.99,
    category: "Sherwanis",
    gender: "Men",
    image: "https://manyavar.scene7.com/is/image/manyavar/ODES1101_302-Cream_101.1247_24-06-2024-22-27-2:650x900?&dpr=on,2",
    description: "Hand-embroidered cream sherwani set for the groom.",
    rating: { rate: 4.9, count: 75 },
    colorImages: {
      'Cream': 'https://manyavar.scene7.com/is/image/manyavar/ODES1101_302-Cream_101.1247_24-06-2024-22-27-2:650x900?&dpr=on,2',
      'Gold': 'https://bharatreshma.com/cdn/shop/files/IMGL4076.jpg?v=1728978343'
    }
  },
  {
    id: 9,
    name: "Classic Silk Kurta Pajama",
    price: 79.99,
    category: "Kurtas",
    gender: "Men",
    image: "https://pictures.kartmax.in/live/inside/800x800/sites/9s145MyZrWdIAwpU0JYS/product-images/classic_white_kurta_suit_for_festive_17027949131689_g(1).jpg",
    description: "Simple yet elegant silk kurta pajama for festivals.",
    rating: { rate: 4.6, count: 150 },
    colorImages: {
      'White': 'https://pictures.kartmax.in/live/inside/800x800/sites/9s145MyZrWdIAwpU0JYS/product-images/classic_white_kurta_suit_for_festive_17027949131689_g(1).jpg',
      'Yellow': 'https://ik.imagekit.io/4sjmoqtje/tr:c-at_max/cdn/shop/files/yellow-silk-kurta-jacket-set-for-men-with-zardosi-hand-embroidery-sg342296-1.jpg?v=1758172774&w=1000'
    }
  },
  {
    id: 10,
    name: "Indo-Western Sherwani",
    price: 259.99,
    category: "Sherwanis",
    gender: "Men",
    image: "https://www.sareespalace.com/image/cache/data/black-buttons-engagement-indo-western-sherwani-267346-1000x1375.jpg",
    description: "Stylish Indo-western sherwani with asymmetric cut.",
    rating: { rate: 4.7, count: 90 },
    colorImages: {
      'Black': 'https://www.sareespalace.com/image/cache/data/black-buttons-engagement-indo-western-sherwani-267346-1000x1375.jpg',
      'Navy': 'https://kisah.in/cdn/shop/files/KA-5585-7236-T306-01.jpg?v=1757058266&width=2160'
    }
  }
];