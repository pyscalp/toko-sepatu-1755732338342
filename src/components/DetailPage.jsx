// src/pages/DetailPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../utils/data';
import Button from '../components/Button';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

/**
 * DetailPage component to display a single product's detailed information.
 */
function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
      if (foundProduct.availableSizes && foundProduct.availableSizes.length > 0) {
        setSelectedSize(foundProduct.availableSizes[0]); // Select first size by default
      }
    } else {
      navigate('/404'); // Redirect to 404 if product not found
    }
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Mohon pilih ukuran terlebih dahulu.');
      return;
    }
    // In a real app, this would add to a global cart state
    alert(`Menambahkan ${quantity}x ${product.name} (Ukuran: ${selectedSize}) ke keranjang!`);
    // Optionally navigate to cart page
    // navigate('/keranjang');
  };

  if (!product) {
    return (
      <div className="flex justify-center items-center h-screen text-dark text-xl">
        Memuat produk...
      </div>
    );
  }

  return (
    <div className="bg-primary py-16">
      <div className="container mx-auto px-4">
        <motion.div
          className="flex flex-col lg:flex-row gap-12 bg-white p-8 rounded-lg shadow-lg"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Product Image Gallery */}
          <div className="lg:w-1/2 flex flex-col items-center">
            <motion.img
              src={product.image}
              alt={product.name}
              className="w-full max-w-lg h-auto object-cover rounded-lg shadow-md mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              loading="lazy"
            />
            {/* Small image thumbnails (if multiple images were available) */}
            <div className="flex space-x-3">
              {/* Placeholder for multiple images */}
              <img src={product.image} alt="thumbnail" className="w-20 h-20 object-cover rounded-md border-2 border-accent cursor-pointer" />
              {/* Add more images here if available */}
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:w-1/2">
            <motion.h1
              className="text-4xl font-bold text-dark mb-4"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {product.name}
            </motion.h1>
            <motion.p
              className="text-gray-600 text-lg mb-6"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {product.category}
            </motion.p>
            <motion.p
              className="text-accent text-5xl font-extrabold mb-8"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              Rp {product.price.toLocaleString('id-ID')}
            </motion.p>

            <motion.div
              className="mb-8"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <h3 className="text-xl font-semibold text-dark mb-3">Deskripsi Produk:</h3>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </motion.div>

            {product.availableSizes && product.availableSizes.length > 0 && (
              <motion.div
                className="mb-8"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                <h3 className="text-xl font-semibold text-dark mb-3">Pilih Ukuran:</h3>
                <div className="flex flex-wrap gap-3">
                  {product.availableSizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-5 py-2 rounded-full border-2 text-lg font-medium transition-colors duration-200
                        ${selectedSize === size
                          ? 'bg-accent text-white border-accent'
                          : 'border-gray-300 text-dark hover:bg-secondary'
                        }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            <motion.div
              className="flex items-center gap-4 mb-8"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <h3 className="text-xl font-semibold text-dark">Jumlah:</h3>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-20 p-2 border border-gray-300 rounded-md text-center text-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <Button variant="primary" onClick={handleAddToCart} className="w-full py-4 text-xl flex items-center justify-center">
                <ShoppingCart size={24} className="mr-3" /> Tambah ke Keranjang
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default DetailPage;