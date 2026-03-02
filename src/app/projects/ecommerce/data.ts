export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  longDescription: string;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  badge?: string;
  colors?: string[];
  sizes?: string[];
  inStock: boolean;
  features: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export const categories = [
  "All",
  "Electronics",
  "Clothing",
  "Accessories",
  "Home & Living",
];

export const products: Product[] = [
  {
    id: "1",
    name: "Wireless Noise-Cancelling Headphones",
    price: 299.99,
    originalPrice: 399.99,
    description:
      "Premium over-ear headphones with active noise cancellation and 30-hour battery life.",
    longDescription:
      "Experience immersive sound with our flagship wireless headphones. Featuring advanced active noise cancellation technology, 40mm custom drivers, and an ultra-comfortable design for all-day wear. With 30 hours of battery life and quick-charge support, these headphones are perfect for music lovers, travelers, and professionals alike.",
    image: "🎧",
    category: "Electronics",
    rating: 4.8,
    reviews: 2456,
    badge: "Best Seller",
    colors: ["Midnight Black", "Cloud White", "Ocean Blue"],
    inStock: true,
    features: [
      "Active Noise Cancellation",
      "30-hour battery life",
      "Quick charge (10 min = 3 hrs)",
      "Multi-device pairing",
      "Hi-Res Audio certified",
      "Foldable design with carry case",
    ],
  },
  {
    id: "2",
    name: "Smart Fitness Watch Pro",
    price: 249.99,
    originalPrice: 329.99,
    description:
      "Advanced fitness tracker with GPS, heart rate monitor, and 7-day battery.",
    longDescription:
      "Track every aspect of your health and fitness journey with the Smart Fitness Watch Pro. Built with a stunning AMOLED display, built-in GPS, continuous heart rate monitoring, and over 100 workout modes. Water-resistant to 50 meters and featuring smart notifications, this watch is your ultimate fitness companion.",
    image: "⌚",
    category: "Electronics",
    rating: 4.6,
    reviews: 1832,
    badge: "New",
    colors: ["Space Gray", "Rose Gold", "Silver"],
    sizes: ["40mm", "44mm"],
    inStock: true,
    features: [
      "AMOLED Always-On Display",
      "Built-in GPS & GLONASS",
      "Heart rate & SpO2 monitoring",
      "100+ workout modes",
      "50m water resistance",
      "7-day battery life",
    ],
  },
  {
    id: "3",
    name: "Minimalist Leather Backpack",
    price: 129.99,
    description:
      "Handcrafted genuine leather backpack with laptop compartment and anti-theft design.",
    longDescription:
      "Crafted from premium full-grain leather, this minimalist backpack combines elegance with functionality. Features a padded 15-inch laptop compartment, hidden anti-theft pocket, and water-resistant lining. The timeless design transitions effortlessly from office to weekend adventures.",
    image: "🎒",
    category: "Accessories",
    rating: 4.7,
    reviews: 943,
    colors: ["Cognac Brown", "Jet Black", "Forest Green"],
    inStock: true,
    features: [
      "Full-grain genuine leather",
      "15\" laptop compartment",
      "Anti-theft hidden pocket",
      "Water-resistant lining",
      "Adjustable padded straps",
      "YKK premium zippers",
    ],
  },
  {
    id: "4",
    name: "Organic Cotton Hoodie",
    price: 79.99,
    originalPrice: 99.99,
    description:
      "Ultra-soft organic cotton hoodie with a relaxed fit and sustainable production.",
    longDescription:
      "Made from 100% GOTS-certified organic cotton, this premium hoodie offers unmatched softness and comfort. The relaxed-fit design features a double-lined hood, kangaroo pocket, and ribbed cuffs. Sustainably produced with eco-friendly dyes and fair-trade practices.",
    image: "👕",
    category: "Clothing",
    rating: 4.5,
    reviews: 1267,
    badge: "Eco-Friendly",
    colors: ["Heather Gray", "Navy Blue", "Forest Green", "Burgundy"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    inStock: true,
    features: [
      "100% organic cotton",
      "GOTS certified",
      "Relaxed fit",
      "Double-lined hood",
      "Eco-friendly dyes",
      "Fair-trade produced",
    ],
  },
  {
    id: "5",
    name: "Smart Home Speaker",
    price: 179.99,
    description:
      "Room-filling 360° sound with voice assistant and multi-room audio support.",
    longDescription:
      "Transform your home audio experience with our Smart Home Speaker. Featuring 360-degree sound powered by six custom drivers, built-in voice assistant, and seamless multi-room audio pairing. The elegant woven fabric design blends beautifully into any room while delivering audiophile-grade sound quality.",
    image: "🔊",
    category: "Electronics",
    rating: 4.4,
    reviews: 876,
    colors: ["Charcoal", "Sand", "Blue"],
    inStock: true,
    features: [
      "360° room-filling sound",
      "6 custom drivers",
      "Built-in voice assistant",
      "Multi-room audio",
      "Wi-Fi & Bluetooth 5.0",
      "Touch controls",
    ],
  },
  {
    id: "6",
    name: "Ceramic Pour-Over Coffee Set",
    price: 64.99,
    description:
      "Artisan ceramic dripper with thermal carafe for the perfect pour-over brew.",
    longDescription:
      "Elevate your morning ritual with this handmade ceramic pour-over set. Includes a precision-designed dripper with optimal flow rate, a double-wall thermal carafe that keeps coffee hot for hours, and a set of 100 unbleached filters. Each piece is hand-glazed by artisan craftsmen.",
    image: "☕",
    category: "Home & Living",
    rating: 4.9,
    reviews: 654,
    badge: "Top Rated",
    colors: ["Ivory", "Matte Black", "Sage Green"],
    inStock: true,
    features: [
      "Handmade ceramic dripper",
      "Double-wall thermal carafe",
      "Optimal flow rate design",
      "100 unbleached filters included",
      "Dishwasher safe",
      "Hand-glazed finish",
    ],
  },
  {
    id: "7",
    name: "Ultra-Slim Mechanical Keyboard",
    price: 159.99,
    originalPrice: 199.99,
    description:
      "Low-profile mechanical keyboard with hot-swappable switches and RGB lighting.",
    longDescription:
      "Experience the perfect blend of form and function with this ultra-slim mechanical keyboard. Featuring hot-swappable low-profile switches, per-key RGB lighting, a premium aluminum frame, and wireless connectivity. Compatible with Mac, Windows, and Linux for versatile use across all your devices.",
    image: "⌨️",
    category: "Electronics",
    rating: 4.7,
    reviews: 1543,
    colors: ["Space Gray", "Silver"],
    inStock: true,
    features: [
      "Hot-swappable switches",
      "Per-key RGB lighting",
      "Aluminum unibody frame",
      "Bluetooth + USB-C",
      "Mac/Windows/Linux",
      "N-key rollover",
    ],
  },
  {
    id: "8",
    name: "Scandinavian Desk Lamp",
    price: 89.99,
    description:
      "Minimalist wooden desk lamp with adjustable color temperature and brightness.",
    longDescription:
      "Inspired by Scandinavian design principles, this desk lamp combines natural ash wood with a sleek aluminum shade. Features stepless brightness control, adjustable color temperature (2700K-6500K), and a USB charging port. The weighted base ensures stability while the flexible arm allows precise light positioning.",
    image: "💡",
    category: "Home & Living",
    rating: 4.6,
    reviews: 438,
    colors: ["Natural Wood", "Walnut", "White Oak"],
    inStock: true,
    features: [
      "Natural ash wood base",
      "Adjustable color temp (2700K-6500K)",
      "Stepless brightness control",
      "Built-in USB-A charging port",
      "Flexible aluminum arm",
      "Touch-sensitive controls",
    ],
  },
];
