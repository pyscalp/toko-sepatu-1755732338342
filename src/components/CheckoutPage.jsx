// src/pages/CheckoutPage.jsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import Button from '../components/Button';
import { products } from '../utils/data'; // To get product details for summary

/**
 * CheckoutPage component for completing the purchase.
 */
function CheckoutPage() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  // Mock cart items (in a real app, this would come from a global state/context)
  const mockCartItems = [
    { productId: 'shoe1', size: '42', quantity: 1 },
    { productId: 'shoe3', size: '38', quantity: 2 },
  ];

  const detailedCartItems = mockCartItems.map(item => {
    const product = products.find(p => p.id === item.productId);
    return product ? { ...product, ...item } : null;
  }).filter(Boolean);

  const calculateSubtotal = () => {
    return detailedCartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const subtotal = calculateSubtotal();
  const shippingCost = 0; // Assuming free shipping for now
  const totalAmount = subtotal + shippingCost;

  const onSubmit = (data) => {
    console.log('Order Data:', { ...data, cart: detailedCartItems, total: totalAmount });
    alert('Pesanan Anda berhasil ditempatkan! Terima kasih telah berbelanja di Sepatu Keren.');
    reset();
    // In a real app, you would clear the cart and navigate to an order confirmation page
    // navigate('/konfirmasi-pesanan');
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
          Checkout
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Shipping Information */}
          <motion.div
            className="lg:col-span-2 bg-white p-8 rounded-lg shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-semibold text-dark mb-6">Informasi Pengiriman</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Nama Lengkap"
                  id="fullName"
                  type="text"
                  placeholder="Nama Anda"
                  register={register('fullName', { required: 'Nama lengkap wajib diisi' })}
                  error={errors.fullName}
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
              </div>
              <Input
                label="Nomor Telepon"
                id="phone"
                type="tel"
                placeholder="Contoh: 08123456789"
                register={register('phone', { required: 'Nomor telepon wajib diisi' })}
                error={errors.phone}
              />
              <Textarea
                label="Alamat Lengkap"
                id="address"
                placeholder="Jalan, Nomor Rumah, RT/RW, Kelurahan, Kecamatan"
                rows={3}
                register={register('address', { required: 'Alamat wajib diisi' })}
                error={errors.address}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Kota"
                  id="city"
                  type="text"
                  placeholder="Kota Anda"
                  register={register('city', { required: 'Kota wajib diisi' })}
                  error={errors.city}
                />
                <Input
                  label="Kode Pos"
                  id="zipCode"
                  type="text"
                  placeholder="Contoh: 12345"
                  register={register('zipCode', { required: 'Kode pos wajib diisi' })}
                  error={errors.zipCode}
                />
              </div>

              <h2 className="text-3xl font-semibold text-dark mt-8 mb-6">Metode Pembayaran</h2>
              <div className="space-y-4">
                <label className="flex items-center bg-secondary p-4 rounded-md cursor-pointer hover:bg-gray-200 transition-colors duration-200">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bankTransfer"
                    {...register('paymentMethod', { required: 'Metode pembayaran wajib dipilih' })}
                    className="form-radio h-5 w-5 text-accent"
                  />
                  <span className="ml-3 text-lg text-dark">Transfer Bank (BCA, Mandiri, dll.)</span>
                </label>
                <label className="flex items-center bg-secondary p-4 rounded-md cursor-pointer hover:bg-gray-200 transition-colors duration-200">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="creditCard"
                    {...register('paymentMethod', { required: 'Metode pembayaran wajib dipilih' })}
                    className="form-radio h-5 w-5 text-accent"
                  />
                  <span className="ml-3 text-lg text-dark">Kartu Kredit/Debit</span>
                </label>
                <label className="flex items-center bg-secondary p-4 rounded-md cursor-pointer hover:bg-gray-200 transition-colors duration-200">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="eWallet"
                    {...register('paymentMethod', { required: 'Metode pembayaran wajib dipilih' })}
                    className="form-radio h-5 w-5 text-accent"
                  />
                  <span className="ml-3 text-lg text-dark">E-Wallet (OVO, GoPay, Dana)</span>
                </label>
              </div>
              {errors.paymentMethod && <p className="text-red-500 text-xs italic mt-2">{errors.paymentMethod.message}</p>}

              <Button type="submit" variant="primary" className="w-full py-4 mt-10 text-xl">
                Tempatkan Pesanan
              </Button>
            </form>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            className="lg:col-span-1 bg-white p-8 rounded-lg shadow-lg h-fit"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="text-3xl font-semibold text-dark mb-6">Ringkasan Pesanan</h2>
            <div className="space-y-4 mb-6">
              {detailedCartItems.map(item => (
                <div key={`${item.productId}-${item.size}`} className="flex justify-between items-center">
                  <div className="flex items-center">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-md mr-4" loading="lazy" />
                    <div>
                      <p className="font-semibold text-dark">{item.name}</p>
                      <p className="text-sm text-gray-600">Ukuran: {item.size} x {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-bold text-dark">Rp {(item.price * item.quantity).toLocaleString('id-ID')}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-3">
              <div className="flex justify-between text-lg text-gray-700">
                <span>Subtotal:</span>
                <span className="font-bold">Rp {subtotal.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-lg text-gray-700">
                <span>Pengiriman:</span>
                <span className="font-bold">Rp {shippingCost.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-2xl font-bold text-dark pt-2 border-t border-gray-200">
                <span>Total:</span>
                <span className="text-accent">Rp {totalAmount.toLocaleString('id-ID')}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;