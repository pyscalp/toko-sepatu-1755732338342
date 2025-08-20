// src/pages/ProdukPage.jsx
import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../utils/data';
import { motion } from 'framer-motion';

/**
 * ProdukPage component displaying a list of products with filtering options.
 */
function ProdukPage() {
  const [filter, setFilter] = useState('Semua');

  const categories = ['Semua', 'Pria', 'Wanita', 'Anak', 'Diskon'];

  const filteredProducts = products.filter(product => {
    if (filter === 'Semua') return true;
    if (filter === 'Diskon') return product.isDiscounted; // Assuming a property 'isDiscounted'
    return product.category === filter;
  });

  return (
    <div className="bg-primary py-16">
      <div className="container mx-auto px-4">
        <motion.h1
          className="text-5xl font-bold text-center text-dark mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Koleksi Sepatu Kami
        </motion.h1>

        {/* Filter Section */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-lg font-semibold transition-all duration-300 ease-in-out
                ${filter === cat
                  ? 'bg-accent text-white shadow-md'
                  : 'bg-secondary text-dark hover:bg-gray-200'
                }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <motion.p
              className="col-span-full text-center text-gray-600 text-xl py-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              Tidak ada produk ditemukan untuk kategori ini.
            </motion.p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProdukPage;