// src/pages/CartPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { motion } from 'framer-motion';
import { Trash } from 'lucide-react';
import { products } from '../utils/data'; // To get product details

/**
 * CartPage component to display items in the shopping cart.
 */
function CartPage() {
  // Mock cart items (in a real app, this would come from a global state/context)
  const [cartItems, setCartItems] = useState([
    { productId: 'shoe1', size: '42', quantity: 1 },
    { productId: 'shoe3', size: '38', quantity: 2 },
  ]);
  const [detailedCartItems, setDetailedCartItems] = useState([]);

  useEffect(() => {
    const fetchDetailedItems = () => {
      const detailed = cartItems.map(item => {
        const product = products.find(p => p.id === item.productId);
        return product ? { ...product, ...item } : null;
      }).filter(Boolean); // Remove nulls if product not found
      setDetailedCartItems(detailed);
    };
    fetchDetailedItems();
  }, [cartItems]);

  const updateQuantity = (productId, size, newQuantity) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.productId === productId && item.size === size
          ? { ...item, quantity: Math.max(1, newQuantity) }
          : item
      )
    );
  };

  const removeItem = (productId, size) => {
    setCartItems(prevItems =>
      prevItems.filter(item => !(item.productId === productId && item.size === size))
    );
  };

  const calculateSubtotal = () => {
    return detailedCartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const subtotal = calculateSubtotal();

  return (
    <div className="bg-primary py-16">
      <div className="container mx-auto px-4">
        <motion.h1
          className="text-5xl font-bold text-center text-dark mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Keranjang Belanja Anda
        </motion.h1>

        {detailedCartItems.length === 0 ? (
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-gray-600 text-xl mb-6">Keranjang Anda kosong.</p>
            <Button variant="primary" as={Link} to="/produk">
              Mulai Belanja
            </Button>
          </motion.div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Cart Items List */}
            <motion.div
              className="lg:w-2/3 bg-white p-8 rounded-lg shadow-lg"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {detailedCartItems.map((item, index) => (
                <motion.div
                  key={`${item.productId}-${item.size}`}
                  className="flex items-center border-b border-gray-200 py-4 last:border-b-0"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-md mr-6"
                    loading="lazy"
                  />
                  <div className="flex-grow">
                    <h3 className="text-xl font-semibold text-dark">{item.name}</h3>
                    <p className="text-gray-600 text-sm">Ukuran: {item.size}</p>
                    <p className="text-accent font-bold mt-1">Rp {item.price.toLocaleString('id-ID')}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.productId, item.size, parseInt(e.target.value) || 1)}
                      className="w-16 p-2 border border-gray-300 rounded-md text-center"
                    />
                    <Button
                      variant="secondary"
                      onClick={() => removeItem(item.productId, item.size)}
                      className="p-2 rounded-full"
                    >
                      <Trash size={20} className="text-red-500" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Cart Summary */}
            <motion.div
              className="lg:w-1/3 bg-white p-8 rounded-lg shadow-lg h-fit"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2 className="text-3xl font-semibold text-dark mb-6">Ringkasan Belanja</h2>
              <div className="flex justify-between text-lg text-gray-700 mb-4">
                <span>Subtotal:</span>
                <span className="font-bold">Rp {subtotal.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-lg text-gray-700 mb-6">
                <span>Pengiriman:</span>
                <span className="font-bold">Rp 0 (Gratis)</span> {/* Placeholder */}
              </div>
              <div className="border-t border-gray-200 pt-4 flex justify-between text-2xl font-bold text-dark">
                <span>Total:</span>
                <span className="text-accent">Rp {subtotal.toLocaleString('id-ID')}</span>
              </div>
              <Button variant="primary" as={Link} to="/checkout" className="w-full py-3 mt-8">
                Lanjutkan ke Checkout
              </Button>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;