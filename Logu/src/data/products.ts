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
  // Men's Shirts
  {
    id: 1,
    name: "Casual Tees",
    price: 29.99,
    category: "Shirts",
    gender: "Men",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    description: "Premium heavyweight cotton t-shirt. A wardrobe staple.",
    rating: { rate: 4.8, count: 420 },
    colorImages: {
      'White': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
      'Black': 'https://www.altart.in/cdn/shop/files/BlackOversizedPlainT-ShirtForMenFrontSide.png?v=1762796495&width=990', 
      'Navy': 'https://muselot.in/cdn/shop/products/muselot_s-plaint-shirtformeninnavybluecolor_2048x.jpg?v=1658089941'
    }
  },
  {
    id: 2,
    name: "Casual Shirts",
    price: 59.99,
    category: "Shirts",
    gender: "Men",
    image: "https://imagescdn.thecollective.in/img/app/product/1/1059337-15452287.jpg?asp=true&crop=700&auto=format",
    description: "Crisp white oxford shirt, perfect for smart-casual looks.",
    rating: { rate: 4.6, count: 180 },
    colorImages: {
      'White': 'https://roseborn.com/cdn/shop/files/shirt9_1.png?v=1727688283&width=1445',
      'Blue': 'https://imagescdn.thecollective.in/img/app/product/1/1059337-15452287.jpg?asp=true&crop=700&auto=format',
      'Pink': 'https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/C52122s4.jpg?im=Resize,width=750'
    }
  },
  {
    id: 3,
    name: "Polo Shirt",
    price: 49.99,
    category: "Shirts",
    gender: "Men",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    description: "Classic polo shirt in premium cotton blend.",
    rating: { rate: 4.7, count: 320 },
    colorImages: {
      'Navy': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
      'White': 'https://www.altart.in/cdn/shop/files/BlackOversizedPlainT-ShirtForMenFrontSide.png?v=1762796495&width=990',
      'Grey': 'https://muselot.in/cdn/shop/products/muselot_s-plaint-shirtformeninnavybluecolor_2048x.jpg?v=1658089941'
    }
  },
  {
    id: 4,
    name: "Hoodie",
    price: 69.99,
    category: "Shirts",
    gender: "Men",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
    description: "Comfortable hoodie perfect for casual wear.",
    rating: { rate: 4.6, count: 280 },
    colorImages: {
      'Black': 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
      'Grey': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
      'Navy': 'https://muselot.in/cdn/shop/products/muselot_s-plaint-shirtformeninnavybluecolor_2048x.jpg?v=1658089941'
    }
  },
  // Men's Jeans
  {
    id: 5,
    name: "Denim Jeans",
    price: 79.99,
    category: "Jeans",
    gender: "Men",
    image: "https://theclothingfactory.in/cdn/shop/files/TCF17-10-2472966CINES092.jpg?v=1730703048",
    description: "Classic straight leg denim with a vintage light wash.",
    rating: { rate: 4.7, count: 250 },
    colorImages: {
      'Blue': 'https://theclothingfactory.in/cdn/shop/files/TCF17-10-2472966CINES092.jpg?v=1730703048',
      'Black': 'https://tigc.in/cdn/shop/files/compress_men-solid-jeans-0923-361vtstdnm-08-dark-grey__1.jpg?v=1737626541',
      'Grey': 'https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/C24103s.jpg?im=Resize,width=750'
    }
  },
  {
    id: 6,
    name: "Slim Fit Jeans",
    price: 85.00,
    category: "Jeans",
    gender: "Men",
    image: "https://tigc.in/cdn/shop/files/compress_men-solid-jeans-0923-361vtstdnm-08-dark-grey__1.jpg?v=1737626541",
    description: "Modern slim fit jeans with stretch comfort.",
    rating: { rate: 4.8, count: 190 },
    colorImages: {
      'Black': 'https://tigc.in/cdn/shop/files/compress_men-solid-jeans-0923-361vtstdnm-08-dark-grey__1.jpg?v=1737626541',
      'Blue': 'https://theclothingfactory.in/cdn/shop/files/TCF17-10-2472966CINES092.jpg?v=1730703048',
      'Grey': 'https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/C24103s.jpg?im=Resize,width=750'
    }
  },
  {
    id: 7,
    name: "Relaxed Fit Jeans",
    price: 75.00,
    category: "Jeans",
    gender: "Men",
    image: "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/C24103s.jpg?im=Resize,width=750",
    description: "Comfortable relaxed fit jeans for everyday wear.",
    rating: { rate: 4.5, count: 210 },
    colorImages: {
      'Grey': 'https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/C24103s.jpg?im=Resize,width=750',
      'Blue': 'https://theclothingfactory.in/cdn/shop/files/TCF17-10-2472966CINES092.jpg?v=1730703048',
      'Black': 'https://tigc.in/cdn/shop/files/compress_men-solid-jeans-0923-361vtstdnm-08-dark-grey__1.jpg?v=1737626541'
    }
  },
  // Women's Shirts
  {
    id: 8,
    name: "Crop Tops",
    price: 45.00,
    category: "Shirts",
    gender: "Women",
    image: "https://www.bitterlime.in/cdn/shop/products/1_789f9b49-b9b6-42ed-a42a-da69f20e5c67.jpg?v=1675155100",
    description: "Stylish crop top perfect for casual and party wear.",
    rating: { rate: 4.5, count: 310 },
    colorImages: {
      'Blue': 'https://www.bitterlime.in/cdn/shop/products/1_789f9b49-b9b6-42ed-a42a-da69f20e5c67.jpg?v=1675155100',
      'White': 'https://ishinfashions.com/cdn/shop/products/Topitf-19037_3.jpg?v=1650287137&width=1080',
      'Red': 'https://neonstreet.co.in/cdn/shop/files/mockup-of-a-crop-top-ringer-t-shirt-27737_12.png?v=1744046650&width=1445'
    }
  },
  {
    id: 9,
    name: "Blouse",
    price: 55.00,
    category: "Shirts",
    gender: "Women",
    image: "https://ishinfashions.com/cdn/shop/products/Topitf-19037_3.jpg?v=1650287137&width=1080",
    description: "Elegant blouse suitable for office or evening wear.",
    rating: { rate: 4.6, count: 240 },
    colorImages: {
      'White': 'https://ishinfashions.com/cdn/shop/products/Topitf-19037_3.jpg?v=1650287137&width=1080',
      'Blue': 'https://www.bitterlime.in/cdn/shop/products/1_789f9b49-b9b6-42ed-a42a-da69f20e5c67.jpg?v=1675155100',
      'Pink': 'https://neonstreet.co.in/cdn/shop/files/mockup-of-a-crop-top-ringer-t-shirt-27737_12.png?v=1744046650&width=1445'
    }
  },
  {
    id: 10,
    name: "T-Shirt",
    price: 35.00,
    category: "Shirts",
    gender: "Women",
    image: "https://neonstreet.co.in/cdn/shop/files/mockup-of-a-crop-top-ringer-t-shirt-27737_12.png?v=1744046650&width=1445",
    description: "Comfortable cotton t-shirt in various colors.",
    rating: { rate: 4.4, count: 380 },
    colorImages: {
      'Red': 'https://neonstreet.co.in/cdn/shop/files/mockup-of-a-crop-top-ringer-t-shirt-27737_12.png?v=1744046650&width=1445',
      'White': 'https://ishinfashions.com/cdn/shop/products/Topitf-19037_3.jpg?v=1650287137&width=1080',
      'Blue': 'https://www.bitterlime.in/cdn/shop/products/1_789f9b49-b9b6-42ed-a42a-da69f20e5c67.jpg?v=1675155100'
    }
  },
  {
    id: 11,
    name: "Sweatshirt",
    price: 65.00,
    category: "Shirts",
    gender: "Women",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
    description: "Cozy sweatshirt for relaxed comfort.",
    rating: { rate: 4.7, count: 290 },
    colorImages: {
      'Pink': 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80',
      'Grey': 'https://ishinfashions.com/cdn/shop/products/Topitf-19037_3.jpg?v=1650287137&width=1080',
      'Black': 'https://www.bitterlime.in/cdn/shop/products/1_789f9b49-b9b6-42ed-a42a-da69f20e5c67.jpg?v=1675155100'
    }
  },
  // Women's Jeans
  {
    id: 12,
    name: "Skinny Jeans",
    price: 55.50,
    category: "Jeans",
    gender: "Women",
    image: "https://m.media-amazon.com/images/I/71DKXNucXJL._AC_UY1100_.jpg",
    description: "Form-fitting high-waist jeans with comfortable stretch.",
    rating: { rate: 4.4, count: 340 },
    colorImages: {
      'Blue': 'https://m.media-amazon.com/images/I/71DKXNucXJL._AC_UY1100_.jpg',
      'Black': 'https://assets.ajio.com/medias/sys_master/root/20241204/E0Kt/675070790f47f80c87d5cc77/-473Wx593H-442705256-black-MODEL.jpg',
      'White': 'https://m.media-amazon.com/images/I/81W6Z2Xsn-L._AC_UY1100_.jpg'
    }
  },
  {
    id: 13,
    name: "Loose Fit Jeans",
    price: 65.00,
    category: "Jeans",
    gender: "Women",
    image: "https://www.jiomart.com/images/product/original/rvxierv5cn/ice-blue-stonewash-high-rise-straight-fit-boyfriend-jeans-1205-26-ice-blue-product-images-rvxierv5cn-0-202308122112.jpg?im=Resize=(1000,1000)",
    description: "Relaxed fit denim for an effortless casual look.",
    rating: { rate: 4.5, count: 180 },
    colorImages: {
      'Blue': 'https://www.jiomart.com/images/product/original/rvxierv5cn/ice-blue-stonewash-high-rise-straight-fit-boyfriend-jeans-1205-26-ice-blue-product-images-rvxierv5cn-0-202308122112.jpg?im=Resize=(1000,1000)',
      'Black': 'https://www.jiomart.com/images/product/original/rvpnn5mxse/guti-womens-high-rise-ankle-length-black-boyfriend-jeans-product-images-rvpnn5mxse-0-202209070213.jpg?im=Resize=(500,630)',
      'Light Blue': 'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=800&q=80'
    }
  },
  {
    id: 14,
    name: "Straight Leg Jeans",
    price: 60.00,
    category: "Jeans",
    gender: "Women",
    image: "https://assets.ajio.com/medias/sys_master/root/20241204/E0Kt/675070790f47f80c87d5cc77/-473Wx593H-442705256-black-MODEL.jpg",
    description: "Classic straight leg jeans with modern fit.",
    rating: { rate: 4.6, count: 220 },
    colorImages: {
      'Black': 'https://assets.ajio.com/medias/sys_master/root/20241204/E0Kt/675070790f47f80c87d5cc77/-473Wx593H-442705256-black-MODEL.jpg',
      'Blue': 'https://m.media-amazon.com/images/I/71DKXNucXJL._AC_UY1100_.jpg',
      'Light Blue': 'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=800&q=80'
    }
  },
  // Kurtas
  {
    id: 15,
    name: "Cotton Kurta",
    price: 45.00,
    category: "Kurtas",
    gender: "Men",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80",
    description: "Comfortable cotton kurta perfect for casual and traditional occasions.",
    rating: { rate: 4.7, count: 180 },
    colorImages: {
      'White': 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80',
      'Beige': 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80',
      'Blue': 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80'
    }
  },
  {
    id: 16,
    name: "Designer Kurta",
    price: 65.00,
    category: "Kurtas",
    gender: "Men",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80",
    description: "Elegant designer kurta with intricate patterns and premium fabric.",
    rating: { rate: 4.8, count: 150 },
    colorImages: {
      'Navy': 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80',
      'Maroon': 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80',
      'Grey': 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80'
    }
  },
  // Skirts (Women only)
  {
    id: 17,
    name: "A-Line Skirt",
    price: 50.00,
    category: "Skirts",
    gender: "Women",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",
    description: "Classic A-line skirt that flatters all body types.",
    rating: { rate: 4.6, count: 280 },
    colorImages: {
      'Black': 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80',
      'Navy': 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80',
      'Beige': 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80'
    }
  },
  {
    id: 18,
    name: "Pleated Skirt",
    price: 55.00,
    category: "Skirts",
    gender: "Women",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",
    description: "Stylish pleated skirt perfect for office and casual wear.",
    rating: { rate: 4.5, count: 320 },
    colorImages: {
      'Grey': 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80',
      'Black': 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80',
      'White': 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80'
    }
  }
];