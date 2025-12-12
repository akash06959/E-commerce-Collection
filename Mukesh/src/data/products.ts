export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  gender: 'Men' | 'Women' | 'Kids';
  description: string;
  rating: {
    rate: number;
    count: number;
  };
}

export const products: Product[] = [
  // Men (4)
  {
    id: 1,
    name: "Apex Chrono",
    price: 180.0,
    category: "Retro Edition",
    gender: "Men",
    image: "https://m.media-amazon.com/images/I/71RrmPOA7nL._AC_UY1000_.jpg",
    description: "Black-and-gold chronograph with sapphire crystal and 100m water resistance.",
    rating: { rate: 4.8, count: 310 }
  },
  {
    id: 2,
    name: "Voyager GMT",
    price: 210.0,
    category: "Limited Edition",
    gender: "Men",
    image: "https://drushtigroups.in/cdn/shop/files/6990788280.jpg?v=1718368685",
    description: "Dual-time GMT on a brushed steel bracelet for frequent flyers.",
    rating: { rate: 4.7, count: 190 }
  },
  {
    id: 3,
    name: "Heritage Automatic",
    price: 230.0,
    category: "Casual Wear",
    gender: "Men",
    image: "https://img.tatacliq.com/images/i16//437Wx649H/MP000000015312495_437Wx649H_202403191908461.jpeg",
    description: "Vintage-inspired automatic with domed crystal and leather strap.",
    rating: { rate: 4.9, count: 260 }
  },
  {
    id: 4,
    name: "Sprint Sport",
    price: 140.0,
    category: "Sport wear",
    gender: "Men",
    image: "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/en_US/dwc374cec4/HOMEPAGE-IMAGE-PRODUCT-MOBILE-SEASTAR.jpg",
    description: "Lightweight sport watch with luminous dial and shock protection.",
    rating: { rate: 4.6, count: 220 }
  },

  // Women (4)
  {
    id: 5,
    name: "Aurora Pearl",
    price: 175.0,
    category: "Limited Edition",
    gender: "Women",
    image: "https://cdn1.ethoswatches.com/media/catalog/product/cache/f0b79ae043f96db23a7b71063265844a/b/r/breitling-chronomat-u72310531a1u1.jpg?tr=w-164",
    description: "Mother-of-pearl dial with rose accents and slim polished case.",
    rating: { rate: 4.8, count: 340 }
  },
  {
    id: 6,
    name: "Luna Mesh",
    price: 160.0,
    category: "Casual Wear",
    gender: "Women",
    image: "https://m.media-amazon.com/images/I/71paG6-XjUL._AC_UY1000_.jpg",
    description: "Ultra-thin mesh strap paired with a minimalist, everyday dial.",
    rating: { rate: 4.6, count: 210 }
  },
  {
    id: 7,
    name: "Celeste Mini",
    price: 190.0,
    category: "Retro Edition",
    gender: "Women",
    image: "https://m.media-amazon.com/images/I/71JRKbO9ujL._AC_UY1000_.jpg",
    description: "Petite polished bezel framing a sunray dial for subtle shine.",
    rating: { rate: 4.7, count: 185 }
  },
  {
    id: 8,
    name: "Nova Sport",
    price: 145.0,
    category: "Sport wear",
    gender: "Women",
    image: "https://v2awatch.com/cdn/shop/files/V2A-OT-1836-Pink_cf7f6f1d-7b97-4be3-ac86-dd79d5a6fc9e.jpg?v=1754308937&width=720",
    description: "Silicone-strap sport silhouette with bold markers and glow hands.",
    rating: { rate: 4.5, count: 260 }
  },

  // Kids (4)
  {
    id: 9,
    name: "Starburst",
    price: 55.0,
    category: "Casual Wear",
    gender: "Kids",
    image: "https://m.media-amazon.com/images/I/71IaJKeus7L._AC_UF1000,1000_QL80_.jpg",
    description: "Color-pop dial with easy-read numerals and a comfy strap for kids.",
    rating: { rate: 4.4, count: 140 }
  },
  {
    id: 10,
    name: "Splash Timer",
    price: 60.0,
    category: "Sport wear",
    gender: "Kids",
    image: "https://www.boat-lifestyle.com/cdn/shop/files/3_e12c624a-7958-4752-b11b-c023c7ea97b0.jpg?v=1724126065",
    description: "Water-resistant digital with stopwatch and timer for play days.",
    rating: { rate: 4.5, count: 160 }
  },
  {
    id: 11,
    name: "Pixel Pop",
    price: 50.0,
    category: "Retro Edition",
    gender: "Kids",
    image: "https://www.titan.co.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dw911c5c92/images/Titan/Catalog/16016PP02_1.jpg?sw=600&sh=600",
    description: "Retro digital face with pixel fonts, backlight, and alarm.",
    rating: { rate: 4.3, count: 120 }
  },
  {
    id: 12,
    name: "Trail Scout",
    price: 58.0,
    category: "Limited Edition",
    gender: "Kids",
    image: "https://sc04.alicdn.com/kf/Hd4c61fae9e1e4dcbacad1f19d822ba08q.jpg",
    description: "Rugged field-inspired watch built for little explorers on the move.",
    rating: { rate: 4.6, count: 150 }
  },
];