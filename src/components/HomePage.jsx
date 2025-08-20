// src/pages/HomePage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import TestimonialCard from '../components/TestimonialCard';
import { products, testimonials } from '../utils/data';
import { ArrowRight } from 'lucide-react';

/**
 * HomePage component displaying hero section, featured products, and testimonials.
 */
function HomePage() {
  const featuredProducts = products.slice(0, 4); // Show first 4 products
  const displayedTestimonials = testimonials.slice(0, 3); // Show first 3 testimonials

  const sentence = "Temukan Gaya Terbaikmu".split(" ");

  return (
    <div className="bg-primary">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          {/* Optional: Add a subtle pattern or image overlay here */}
        </div>
        <div className="relative z-10 p-6 max-w-4xl mx-auto">
          <motion.h1
            className="text-5xl md:text-7xl font-extrabold text-dark mb-6 leading-tight"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
            }}
          >
            {sentence.map((word, index) => (
              <motion.span
                key={index}
                className="inline-block mr-2"
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: { opacity: 1, y: 0, transition: { type: "spring", damping: 12, stiffness: 100 } },
                }}
              >
                {word}
              </motion.span>
            ))}
            <motion.span
              className="inline-block text-accent ml-2"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: sentence.length * 0.1 + 0.2, type: "spring", damping: 12, stiffness: 100 }}
            >
              di Sepatu Keren
            </motion.span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.5 }}
          >
            Kualitas Terbaik, Harga Terjangkau, Gaya Tak Terbatas. Temukan koleksi sepatu impianmu sekarang!
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.5 }}
          >
            <Button variant="primary" as={Link} to="/produk" className="px-8 py-4 text-xl">
              Lihat Produk Kami <ArrowRight className="inline-block ml-2" size={20} />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container mx-auto px-4 py-16">
        <motion.h2
          className="text-4xl font-bold text-center text-dark mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          Produk Unggulan Kami
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Button variant="outline" as={Link} to="/produk">
            Lihat Semua Produk
          </Button>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-4xl font-bold text-center text-dark mb-12"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            Apa Kata Pelanggan Kami?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {displayedTestimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accent text-white py-16 text-center">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            Siap Tampil Beda?
          </motion.h2>
          <motion.p
            className="text-xl mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Jelajahi koleksi terbaru kami dan temukan pasangan sepatu yang sempurna untukmu.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Button variant="secondary" as={Link} to="/produk" className="px-8 py-4 text-xl">
              Mulai Belanja Sekarang
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;