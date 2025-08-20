import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';
import { motion } from 'framer-motion';

/**
 * ProductCard component to display individual product information.
 * @param {object} props - Component props.
 * @param {object} props.product - Product object containing id, name, price, image, category.
 */
function ProductCard({ product }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col h-full"
    >
      <Link to={`/produk/${product.id}`} className="block relative w-full h-48 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
      </Link>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold text-dark mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3">{product.category}</p>
        <p className="text-2xl font-bold text-accent mb-4 mt-auto">Rp {product.price.toLocaleString('id-ID')}</p>
        <Button variant="primary" className="w-full">
          Lihat Detail
        </Button>
      </div>
    </motion.div>
  );
}

export default ProductCard;