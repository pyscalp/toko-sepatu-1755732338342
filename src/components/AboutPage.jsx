// src/pages/AboutPage.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Building, Globe, Users } from 'lucide-react'; // Using allowed icons

/**
 * AboutPage component displaying company story, vision, mission, and values.
 */
function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: 'Kualitas Premium',
      description: 'Kami hanya menggunakan bahan terbaik untuk setiap pasang sepatu, memastikan kenyamanan dan daya tahan.',
    },
    {
      icon: Building,
      title: 'Inovasi Desain',
      description: 'Selalu mengikuti tren terbaru dan menciptakan desain yang stylish dan fungsional.',
    },
    {
      icon: Globe,
      title: 'Harga Terjangkau',
      description: 'Menyediakan sepatu berkualitas tinggi yang dapat diakses oleh semua kalangan.',
    },
    {
      icon: Users,
      title: 'Kepuasan Pelanggan',
      description: 'Prioritas utama kami adalah senyum dan kepuasan setiap pelanggan.',
    },
  ];

  return (
    <div className="bg-primary py-16">
      <div className="container mx-auto px-4">
        <motion.h1
          className="text-5xl font-bold text-center text-dark mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Tentang Sepatu Keren
        </motion.h1>

        {/* Company Story */}
        <section className="mb-16">
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-semibold text-dark mb-6 text-center">Cerita Kami</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Didirikan dengan semangat untuk menghadirkan gaya dan kenyamanan di setiap langkah, Sepatu Keren bermula dari sebuah ide sederhana: setiap orang berhak memiliki sepatu berkualitas tinggi tanpa harus menguras dompet. Sejak awal, kami berkomitmen untuk memilih bahan terbaik, menerapkan desain inovatif, dan memastikan setiap produk yang kami tawarkan memenuhi standar tertinggi.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Perjalanan kami adalah tentang dedikasi terhadap keahlian, perhatian terhadap detail, dan yang terpenting, kepuasan pelanggan. Dari sepatu kasual sehari-hari hingga pilihan formal yang elegan, Sepatu Keren hadir untuk melengkapi setiap momen penting dalam hidup Anda. Kami percaya, sepatu bukan hanya alas kaki, melainkan cerminan kepribadian dan gaya hidup.
            </p>
          </motion.div>
        </section>

        {/* Vision & Mission */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="text-3xl font-semibold text-dark mb-6 text-center">Visi Kami</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Menjadi destinasi utama bagi pecinta sepatu di Indonesia, dikenal karena koleksi yang beragam, kualitas tak tertandingi, dan pengalaman belanja yang menyenangkan.
            </p>
          </motion.div>
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h2 className="text-3xl font-semibold text-dark mb-6 text-center">Misi Kami</h2>
            <ul className="list-disc list-inside text-lg text-gray-700 leading-relaxed space-y-2">
              <li>Menyediakan koleksi sepatu yang stylish, nyaman, dan tahan lama untuk segala usia.</li>
              <li>Menawarkan harga yang kompetitif tanpa mengorbankan kualitas.</li>
              <li>Membangun hubungan jangka panjang dengan pelanggan melalui layanan yang luar biasa.</li>
              <li>Terus berinovasi dalam desain dan material untuk memenuhi kebutuhan pasar yang berkembang.</li>
            </ul>
          </motion.div>
        </section>

        {/* Core Values */}
        <section>
          <motion.h2
            className="text-4xl font-bold text-center text-dark mb-12"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            Nilai-Nilai Inti Kami
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <value.icon size={48} className="text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-dark mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default AboutPage;