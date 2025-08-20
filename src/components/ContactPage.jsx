// src/pages/ContactPage.jsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import Button from '../components/Button';
import { Mail, Phone, MapPin } from 'lucide-react';

/**
 * ContactPage component with a contact form, map, and contact information.
 */
function ContactPage() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset();
  };

  return (
    <div className="bg-primary py-16">
      <div className="container mx-auto px-4">
        <motion.h1
          className="text-5xl font-bold text-center text-dark mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Hubungi Kami
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-semibold text-dark mb-6">Kirim Pesan kepada Kami</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Input
                label="Nama Lengkap"
                id="name"
                type="text"
                placeholder="Nama Anda"
                register={register('name', { required: 'Nama lengkap wajib diisi' })}
                error={errors.name}
              />
              <Input
                label="Email"
                id="email"
                type="email"
                placeholder="email@contoh.com"
                register={register('email', {
                  required: 'Email wajib diisi',
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                    message: 'Format email tidak valid',
                  },
                })}
                error={errors.email}
              />
              <Input
                label="Subjek"
                id="subject"
                type="text"
                placeholder="Subjek pesan Anda"
                register={register('subject', { required: 'Subjek wajib diisi' })}
                error={errors.subject}
              />
              <Textarea
                label="Pesan Anda"
                id="message"
                placeholder="Tulis pesan Anda di sini..."
                rows={6}
                register={register('message', { required: 'Pesan wajib diisi', minLength: { value: 10, message: 'Pesan minimal 10 karakter' } })}
                error={errors.message}
              />
              <Button type="submit" variant="primary" className="w-full py-3 mt-4">
                Kirim Pesan
              </Button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <div className="flex flex-col gap-8">
            <motion.div
              className="bg-white p-8 rounded-lg shadow-lg"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2 className="text-3xl font-semibold text-dark mb-6">Informasi Kontak</h2>
              <ul className="space-y-4 text-lg text-gray-700">
                <li className="flex items-center">
                  <MapPin size={24} className="text-accent mr-4 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">Alamat:</span><br />
                    Jl. Kaki Lima No. 123, Kebayoran Baru, Jakarta Selatan, 12120
                  </div>
                </li>
                <li className="flex items-center">
                  <Phone size={24} className="text-accent mr-4 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">Telepon:</span><br />
                    (021) 123-4567
                  </div>
                </li>
                <li className="flex items-center">
                  <Mail size={24} className="text-accent mr-4 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">Email:</span><br />
                    info@sepatukeren.id
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-white p-8 rounded-lg shadow-lg h-96"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <h2 className="text-3xl font-semibold text-dark mb-6">Lokasi Kami</h2>
              {/* Placeholder for Google Maps iframe */}
              <div className="w-full h-64 bg-gray-200 rounded-md flex items-center justify-center text-gray-500 text-center">
                <p>Peta Lokasi (Google Maps Embed)</p>
                {/* Replace with actual iframe: */}
                {/* <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.360155209385!2d106.8173433147697!3d-6.216016995504706!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e4b7b7b7b7%3A0x2e69f3e4b7b7b7b7!2sJakarta!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe> */}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;