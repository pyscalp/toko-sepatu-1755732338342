import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react'; // Using common social icons

/**
 * Footer component for website navigation and information.
 */
function Footer() {
  return (
    <footer className="bg-dark text-white py-10 mt-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div className="col-span-1">
          <h3 className="text-2xl font-bold text-accent mb-4">Sepatu Keren</h3>
          <p className="text-gray-300 mb-2">Temukan Gaya Terbaikmu</p>
          <p className="text-gray-400 text-sm">
            Kami berkomitmen menyediakan sepatu berkualitas dengan harga terjangkau untuk setiap gaya hidup.
          </p>
        </div>

        {/* Quick Links */}
        <div className="col-span-1">
          <h4 className="text-lg font-semibold mb-4">Tautan Cepat</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="text-gray-400 hover:text-accent transition-colors duration-200">Beranda</Link></li>
            <li><Link to="/produk" className="text-gray-400 hover:text-accent transition-colors duration-200">Produk</Link></li>
            <li><Link to="/tentang-kami" className="text-gray-400 hover:text-accent transition-colors duration-200">Tentang Kami</Link></li>
            <li><Link to="/kontak" className="text-gray-400 hover:text-accent transition-colors duration-200">Kontak</Link></li>
            <li><Link to="/keranjang" className="text-gray-400 hover:text-accent transition-colors duration-200">Keranjang</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="col-span-1">
          <h4 className="text-lg font-semibold mb-4">Hubungi Kami</h4>
          <ul className="space-y-2 text-gray-400">
            <li className="flex items-center">
              <MapPin size={18} className="mr-2 text-accent" />
              Jl. Kaki Lima No. 123, Jakarta
            </li>
            <li className="flex items-center">
              <Phone size={18} className="mr-2 text-accent" />
              (021) 123-4567
            </li>
            <li className="flex items-center">
              <Mail size={18} className="mr-2 text-accent" />
              info@sepatukeren.id
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="col-span-1">
          <h4 className="text-lg font-semibold mb-4">Ikuti Kami</h4>
          <div className="flex space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors duration-200">
              <Facebook size={24} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors duration-200">
              <Instagram size={24} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors duration-200">
              <Twitter size={24} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Sepatu Keren. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;