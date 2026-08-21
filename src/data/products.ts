export interface Product {
  id: string
  name: string
  category: string
  price: number
  originalPrice?: number
  discount?: number
  rating: number
  reviewCount: number
  description: string
  shortDescription: string
  images: string[]
  colors: string[]
  sizes: string[]
  specifications: Record<string, string>
  inStock: boolean
  isNew?: boolean
  isFeatured?: boolean
  tags: string[]
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones Pro',
    category: 'Electronics',
    price: 349,
    originalPrice: 399,
    discount: 13,
    rating: 4.8,
    reviewCount: 2847,
    description: 'Experience audio like never before with our flagship wireless headphones. Featuring industry-leading noise cancellation, spatial audio, and 40-hour battery life.',
    shortDescription: 'Premium noise-cancelling wireless headphones with spatial audio',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop',
    ],
    colors: ['Midnight Black', 'Silver', 'Space Gray'],
    sizes: ['One Size'],
    specifications: {
      'Driver': '40mm dynamic',
      'Frequency Response': '4Hz - 40kHz',
      'Battery Life': '40 hours (ANC on)',
      'Charging': 'USB-C, 5 min = 1 hour',
      'Weight': '254g',
      'Connectivity': 'Bluetooth 5.3',
    },
    inStock: true,
    isNew: true,
    isFeatured: true,
    tags: ['wireless', 'noise-cancelling', 'premium'],
  },
  {
    id: '2',
    name: 'Smart Watch Ultra',
    category: 'Electronics',
    price: 499,
    originalPrice: 549,
    discount: 9,
    rating: 4.9,
    reviewCount: 1923,
    description: 'The most advanced smartwatch ever. Titanium case, precision dual-frequency GPS, and up to 36 hours battery life. Built for extremes.',
    shortDescription: 'Titanium smartwatch with GPS and 36hr battery',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&h=800&fit=crop',
    ],
    colors: ['Natural Titanium', 'Black Titanium', 'Silver'],
    sizes: ['45mm', '49mm'],
    specifications: {
      'Display': '2.1" LTPO OLED',
      'Processor': 'S9 SiP',
      'Battery': '36 hours normal, 60 hours low power',
      'Water Resistance': '100m',
      'Materials': 'Grade 5 Titanium',
      'Sensors': 'Heart rate, Blood O2, ECG, Temperature',
    },
    inStock: true,
    isNew: true,
    isFeatured: true,
    tags: ['smartwatch', 'titanium', 'fitness'],
  },
  {
    id: '3',
    name: 'Gaming Console X',
    category: 'Gaming',
    price: 499,
    rating: 4.7,
    reviewCount: 5632,
    description: 'Next-gen gaming redefined. 4K@120fps, ray tracing, ultra-fast SSD. The most powerful console ever made.',
    shortDescription: '4K 120fps gaming console with ray tracing',
    images: [
      'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=800&h=800&fit=crop',
    ],
    colors: ['Obsidian', 'White', 'Carbon'],
    sizes: ['1TB', '2TB'],
    specifications: {
      'CPU': 'Custom Zen 2, 8 cores @ 3.8GHz',
      'GPU': '12 TFLOPS, 52 CUs @ 1.825GHz',
      'Memory': '16GB GDDR6',
      'Storage': 'Custom 1TB/2TB NVMe SSD',
      'Output': '4K@120Hz, 8K@60Hz',
      'Audio': '3D Spatial Audio',
    },
    inStock: true,
    isFeatured: true,
    tags: ['gaming', '4k', 'ray-tracing'],
  },
  {
    id: '4',
    name: 'Premium Running Sneakers',
    category: 'Shoes',
    price: 180,
    originalPrice: 220,
    discount: 18,
    rating: 4.6,
    reviewCount: 3421,
    description: 'Engineered for performance. Responsive foam midsole, carbon fiber plate, and breathable knit upper. Your fastest miles await.',
    shortDescription: 'Carbon-plated racing shoes with responsive foam',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop',
    ],
    colors: ['Volt/Black', 'White/Blue', 'Red/Black', 'Green/White'],
    sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
    specifications: {
      'Midsole': 'ZoomX Foam + Carbon Plate',
      'Upper': 'Flyknit Engineered Mesh',
      'Drop': '8mm',
      'Weight': '184g (M10)',
      'Use': 'Race Day / Tempo Runs',
      'Stack Height': '39mm / 31mm',
    },
    inStock: true,
    isNew: true,
    isFeatured: true,
    tags: ['running', 'racing', 'carbon-plate'],
  },
  {
    id: '5',
    name: 'Mechanical Keyboard Pro',
    category: 'Electronics',
    price: 249,
    originalPrice: 299,
    discount: 17,
    rating: 4.9,
    reviewCount: 1876,
    description: 'Crafted for enthusiasts. Hot-swappable switches, gasket mount, QMK/VIA support, and premium aluminum case. Type in perfection.',
    shortDescription: 'Gasket-mount custom mechanical keyboard',
    images: [
      'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&h=800&fit=crop',
    ],
    colors: ['Anodized Black', 'Silver', 'E-White', 'Navy'],
    sizes: ['75%', 'TKL', 'Full'],
    specifications: {
      'Layout': '75% / TKL / Full',
      'Mount': 'Gasket Mount',
      'PCB': 'Hot-swappable, QMK/VIA',
      'Case': 'CNC Aluminum 6063',
      'Plate': 'FR4 / Carbon / Aluminum',
      'Switches': 'Pre-lubed Linear/Tactile/Clicky',
      'Keycaps': 'PBT Double-shot',
      'Connectivity': 'USB-C / Bluetooth 5.1 / 2.4GHz',
      'Battery': '4000mAh',
    },
    inStock: true,
    isFeatured: true,
    tags: ['mechanical', 'custom', 'gasket-mount'],
  },
  {
    id: '6',
    name: 'Smartphone Pro Max',
    category: 'Electronics',
    price: 1199,
    rating: 4.8,
    reviewCount: 8934,
    description: 'The ultimate smartphone. Titanium design, periscope camera, A17 Pro chip, and all-day battery. Pro performance in your pocket.',
    shortDescription: 'Titanium smartphone with periscope camera',
    images: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=800&fit=crop',
    ],
    colors: ['Natural Titanium', 'Blue Titanium', 'White Titanium', 'Black Titanium'],
    sizes: ['256GB', '512GB', '1TB'],
    specifications: {
      'Display': '6.7" Super Retina XDR, 120Hz',
      'Chip': 'A17 Pro, 6-core GPU',
      'Camera': '48MP Main + 12MP Ultra + 12MP 5x Periscope',
      'Battery': 'All-day + 25hr video',
      'Materials': 'Grade 5 Titanium',
      'Connectivity': 'USB-C 3.2, Wi-Fi 6E, 5G',
    },
    inStock: true,
    isNew: true,
    isFeatured: true,
    tags: ['smartphone', 'titanium', 'camera'],
  },
  {
    id: '7',
    name: 'Designer Leather Backpack',
    category: 'Accessories',
    price: 380,
    originalPrice: 450,
    discount: 16,
    rating: 4.7,
    reviewCount: 923,
    description: 'Handcrafted from full-grain leather. Minimalist design, laptop compartment, and lifetime warranty. Ages beautifully.',
    shortDescription: 'Full-grain leather backpack with laptop sleeve',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=800&fit=crop',
    ],
    colors: ['Midnight', 'Cognac', 'Forest', 'Charcoal'],
    sizes: ['15"', '16"'],
    specifications: {
      'Material': 'Full-grain Italian Leather',
      'Lining': 'Recycled Nylon',
      'Capacity': '22L',
      'Laptop': 'Up to 16"',
      'Pockets': '12 total',
      'Straps': 'Padded, adjustable',
      'Warranty': 'Lifetime',
    },
    inStock: true,
    isFeatured: true,
    tags: ['leather', 'backpack', 'handcrafted'],
  },
  {
    id: '8',
    name: 'Smart Glasses AR',
    category: 'Electronics',
    price: 599,
    originalPrice: 749,
    discount: 20,
    rating: 4.5,
    reviewCount: 567,
    description: 'Augmented reality reimagined. Micro-OLED displays, spatial computing, all-day battery. The future of computing, today.',
    shortDescription: 'AR glasses with Micro-OLED displays',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1635039459543-3e4b7f7a4a56?w=800&h=800&fit=crop',
    ],
    colors: ['Matte Black', 'Arctic White', 'Titanium'],
    sizes: ['One Size (Adjustable)'],
    specifications: {
      'Display': 'Dual 1080p Micro-OLED',
      'FOV': '50° diagonal',
      'Processor': 'Snapdragon XR2 Gen 2',
      'RAM': '8GB LPDDR5',
      'Storage': '128GB',
      'Battery': 'All-day (external pack)',
      'Weight': '78g (glasses only)',
      'Audio': 'Open-ear directional speakers',
      'Cameras': '2x RGB, Depth, Eye-tracking',
    },
    inStock: true,
    isNew: true,
    tags: ['ar', 'smart-glasses', 'spatial-computing'],
  },
  {
    id: '9',
    name: 'Ultrawide Gaming Monitor',
    category: 'Electronics',
    price: 899,
    originalPrice: 1099,
    discount: 18,
    rating: 4.8,
    reviewCount: 2156,
    description: 'Immersive 49" 32:9 curved display. 240Hz, 1ms, QLED quantum dots. Replace your dual monitor setup.',
    shortDescription: '49" 240Hz QLED ultrawide gaming monitor',
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&h=800&fit=crop',
    ],
    colors: ['Black'],
    sizes: ['49"'],
    specifications: {
      'Panel': '49" VA QLED, 1800R',
      'Resolution': '5120x1440 (DQHD)',
      'Refresh': '240Hz',
      'Response': '1ms (GtG)',
      'HDR': 'VESA DisplayHDR 1000',
      'Colors': '95% DCI-P3',
      'Ports': 'HDMI 2.1, DP 1.4, USB-C 90W',
    },
    inStock: true,
    isFeatured: true,
    tags: ['monitor', 'ultrawide', 'gaming'],
  },
  {
    id: '10',
    name: 'Luxury Mechanical Watch',
    category: 'Watches',
    price: 3200,
    rating: 4.9,
    reviewCount: 234,
    description: 'Swiss automatic movement, sapphire crystal, 200m water resistance. A timepiece for generations.',
    shortDescription: 'Swiss automatic dive watch with sapphire crystal',
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&h=800&fit=crop',
    ],
    colors: ['Steel/Black', 'Steel/Blue', 'Two-Tone Gold', 'Full Gold'],
    sizes: ['40mm', '42mm'],
    specifications: {
      'Movement': 'Automatic Caliber 3235',
      'Power Reserve': '70 hours',
      'Case': '904L Stainless Steel',
      'Crystal': 'Sapphire, Cyclops',
      'Water': '200m / 660ft',
      'Bezel': 'Cerachrom Ceramic',
      'Bracelet': 'Oyster, Glidelock',
    },
    inStock: true,
    isFeatured: true,
    tags: ['luxury', 'swiss', 'automatic'],
  },
  {
    id: '11',
    name: 'Wireless Earbuds Pro',
    category: 'Electronics',
    price: 249,
    originalPrice: 279,
    discount: 11,
    rating: 4.7,
    reviewCount: 4521,
    description: 'Adaptive ANC, spatial audio, 30hr battery. The best sounding earbuds in their class.',
    shortDescription: 'ANC earbuds with spatial audio',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&h=800&fit=crop',
    ],
    colors: ['White', 'Black', 'Silver', 'Purple'],
    sizes: ['One Size'],
    specifications: {
      'Driver': '11mm Dynamic',
      'ANC': 'Adaptive Hybrid',
      'Battery': '6h + 24h case',
      'Charging': 'Wireless, USB-C',
      'Bluetooth': '5.3 LDAC',
      'Water': 'IPX4',
    },
    inStock: true,
    isFeatured: false,
    tags: ['earbuds', 'anc', 'wireless'],
  },
  {
    id: '12',
    name: 'Designer Sunglasses',
    category: 'Accessories',
    price: 320,
    originalPrice: 380,
    discount: 16,
    rating: 4.6,
    reviewCount: 1123,
    description: 'Italian acetate frames, polarized lenses, 100% UV protection. Timeless style.',
    shortDescription: 'Polarized acetate sunglasses',
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&h=800&fit=crop',
    ],
    colors: ['Black', 'Tortoise', 'Clear', 'Green'],
    sizes: ['Standard', 'Large'],
    specifications: {
      'Frame': 'Italian Acetate',
      'Lens': 'CR-39 Polarized',
      'UV': '100% UVA/UVB',
      'Hinges': '5-barrel Stainless',
      'Includes': 'Case, Cloth, Box',
    },
    inStock: true,
    isFeatured: false,
    tags: ['sunglasses', 'polarized', 'designer'],
  },
  {
    id: '13',
    name: 'Gaming Keyboard RGB',
    category: 'Gaming',
    price: 179,
    originalPrice: 199,
    discount: 10,
    rating: 4.7,
    reviewCount: 3421,
    description: 'Hot-swappable switches, per-key RGB, aluminum frame. Tournament ready.',
    shortDescription: 'Hot-swap gaming keyboard with per-key RGB',
    images: [
      'https://images.unsplash.com/photo-1601615684424-0a8b7b5e8c8e?w=800&h=800&fit=crop',
    ],
    colors: ['Black', 'White'],
    sizes: ['TKL', '75%', '60%'],
    specifications: {
      'Switches': 'Hot-swap (Red/Brown/Blue)',
      'Lighting': 'Per-key RGB + Side',
      'Frame': 'Aluminum Top',
      'Keycaps': 'PBT Doubleshot',
      'Polling': '8000Hz',
      'Software': 'Web-based Configurator',
    },
    inStock: true,
    isFeatured: false,
    tags: ['keyboard', 'gaming', 'rgb'],
  },
  {
    id: '14',
    name: 'Premium Coffee Maker',
    category: 'Home',
    price: 549,
    originalPrice: 649,
    discount: 15,
    rating: 4.8,
    reviewCount: 892,
    description: 'SCA certified, precision brewing, app control. Cafe quality at home.',
    shortDescription: 'SCA certified smart coffee maker',
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=800&fit=crop',
    ],
    colors: ['Stainless', 'Matte Black', 'White'],
    sizes: ['10 Cup'],
    specifications: {
      'Certification': 'SCA Golden Cup',
      'Brew Time': '6-8 minutes',
      'Temp Control': '±1°F Precision',
      'Connectivity': 'Wi-Fi + Bluetooth',
      'App': 'iOS/Android',
      'Filter': 'Gold-tone Permanent',
    },
    inStock: true,
    isFeatured: false,
    tags: ['coffee', 'smart-home', 'sca'],
  },
  {
    id: '15',
    name: 'Skincare Set Deluxe',
    category: 'Beauty',
    price: 180,
    originalPrice: 220,
    discount: 18,
    rating: 4.9,
    reviewCount: 2156,
    description: 'Dermatologist formulated, clean ingredients, 5-step routine. Glowing skin guaranteed.',
    shortDescription: '5-step dermatologist skincare routine',
    images: [
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&h=800&fit=crop',
    ],
    colors: ['Standard'],
    sizes: ['Full Size', 'Travel'],
    specifications: {
      'Steps': 'Cleanser, Toner, Serum, Moisturizer, SPF',
      'Key Ingredients': 'Niacinamide, Hyaluronic, Retinol, Peptides',
      'Free From': 'Parabens, Sulfates, Phthalates',
      'Skin Types': 'All, including Sensitive',
      'Testing': 'Dermatologist Tested',
    },
    inStock: true,
    isFeatured: false,
    tags: ['skincare', 'clean-beauty', 'routine'],
  },
  {
    id: '16',
    name: 'Streetwear Hoodie',
    category: 'Fashion',
    price: 120,
    originalPrice: 150,
    discount: 20,
    rating: 4.5,
    reviewCount: 1876,
    description: 'Heavyweight cotton, oversized fit, embroidered logo. Street style essential.',
    shortDescription: 'Heavyweight oversized cotton hoodie',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=800&fit=crop',
    ],
    colors: ['Black', 'Gray', 'Navy', 'Olive', 'Cream'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    specifications: {
      'Material': '480gsm Organic Cotton',
      'Fit': 'Oversized',
      'Details': 'Embroidered, Kangaroo Pocket',
      'Care': 'Machine Wash Cold',
      'Origin': 'Made in Portugal',
    },
    inStock: true,
    isNew: true,
    tags: ['hoodie', 'streetwear', 'oversized'],
  },
]

export interface Category {
  id: string
  name: string
  count: number
  icon: string
}

export const categories: Category[] = [
  { id: 'electronics', name: 'Electronics', count: 42, icon: '📱' },
  { id: 'fashion', name: 'Fashion', count: 28, icon: '👕' },
  { id: 'shoes', name: 'Shoes', count: 15, icon: '👟' },
  { id: 'watches', name: 'Watches', count: 12, icon: '⌚' },
  { id: 'accessories', name: 'Accessories', count: 22, icon: '🎒' },
  { id: 'gaming', name: 'Gaming', count: 18, icon: '🎮' },
  { id: 'home', name: 'Home', count: 25, icon: '🏠' },
  { id: 'beauty', name: 'Beauty', count: 14, icon: '💄' },
]

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(p => p.category.toLowerCase() === category.toLowerCase())
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.isFeatured)
}

export function getNewProducts(): Product[] {
  return products.filter(p => p.isNew)
}

export function searchProducts(query: string): Product[] {
  const lower = query.toLowerCase()
  return products.filter(p =>
    p.name.toLowerCase().includes(lower) ||
    p.category.toLowerCase().includes(lower) ||
    p.tags.some(t => t.includes(lower))
  )
}