/**
 * Mock product data for the e-commerce store.
 */
export const products = [
  {
    id: 'shoe1',
    name: 'Sneaker Kasual Pria',
    category: 'Pria',
    price: 350000,
    description: 'Sneaker kasual yang nyaman dan stylish untuk aktivitas sehari-hari. Desain modern dengan material breathable.',
    image: '/images/shoe1.svg',
    availableSizes: ['39', '40', '41', '42', '43', '44'],
    isDiscounted: false,
  },
  {
    id: 'shoe2',
    name: 'Sepatu Lari Wanita UltraBoost',
    category: 'Wanita',
    price: 580000,
    description: 'Sepatu lari ringan dengan teknologi UltraBoost untuk performa maksimal dan kenyamanan luar biasa.',
    image: '/images/shoe2.svg',
    availableSizes: ['36', '37', '38', '39', '40'],
    isDiscounted: false,
  },
  {
    id: 'shoe3',
    name: 'Sandal Anak Karakter Lucu',
    category: 'Anak',
    price: 120000,
    description: 'Sandal anak dengan desain karakter lucu, anti-slip, dan sangat nyaman untuk bermain.',
    image: '/images/shoe3.svg',
    availableSizes: ['28', '29', '30', '31', '32'],
    isDiscounted: true, // Example of discounted item
  },
  {
    id: 'shoe4',
    name: 'Sepatu Formal Kulit Oxford',
    category: 'Pria',
    price: 750000,
    description: 'Sepatu formal Oxford klasik dari kulit asli, cocok untuk acara resmi dan profesional.',
    image: '/images/shoe4.svg',
    availableSizes: ['40', '41', '42', '43', '44', '45'],
    isDiscounted: false,
  },
  {
    id: 'shoe5',
    name: 'Heels Pesta Elegan',
    category: 'Wanita',
    price: 490000,
    description: 'High heels elegan dengan detail berkilau, sempurna untuk pesta dan acara spesial.',
    image: '/images/shoe5.svg',
    availableSizes: ['36', '37', '38', '39'],
    isDiscounted: false,
  },
  {
    id: 'shoe6',
    name: 'Sepatu Sekolah Anak Velcro',
    category: 'Anak',
    price: 180000,
    description: 'Sepatu sekolah praktis dengan penutup velcro, mudah dipakai dan nyaman sepanjang hari.',
    image: '/images/shoe6.svg',
    availableSizes: ['30', '31', '32', '33', '34'],
    isDiscounted: false,
  },
  {
    id: 'shoe7',
    name: 'Boot Kulit Pria Vintage',
    category: 'Pria',
    price: 620000,
    description: 'Boot kulit gaya vintage yang tangguh dan stylish, cocok untuk petualangan atau gaya kasual.',
    image: '/images/shoe1.svg', // Reusing SVG for variety
    availableSizes: ['40', '41', '42', '43', '44'],
    isDiscounted: true,
  },
  {
    id: 'shoe8',
    name: 'Flat Shoes Nyaman Wanita',
    category: 'Wanita',
    price: 250000,
    description: 'Flat shoes super nyaman, ideal untuk penggunaan sehari-hari dengan desain minimalis.',
    image: '/images/shoe2.svg', // Reusing SVG for variety
    availableSizes: ['35', '36', '37', '38', '39'],
    isDiscounted: false,
  },
];

/**
 * Mock testimonial data.
 */
export const testimonials = [
  {
    name: 'Budi Santoso',
    text: 'Sepatu Keren benar-benar sesuai namanya! Kualitasnya top, nyaman dipakai seharian, dan harganya sangat bersahabat. Pengiriman juga cepat.',
    rating: 5,
  },
  {
    name: 'Siti Aminah',
    text: 'Saya beli sepatu lari di sini, dan hasilnya luar biasa! Ringan, empuk, dan desainnya modern. Pelayanan pelanggan juga sangat membantu.',
    rating: 4,
  },
  {
    name: 'Rina Dewi',
    text: 'Anak saya suka sekali dengan sandal barunya! Desainnya lucu dan bahannya aman untuk kulit anak. Pasti akan belanja lagi di sini.',
    rating: 5,
  },
  {
    name: 'Andi Wijaya',
    text: 'Pilihan sepatu formalnya banyak dan modelnya kekinian. Saya menemukan sepatu yang pas untuk acara kantor. Sangat direkomendasikan!',
    rating: 4,
  },
];