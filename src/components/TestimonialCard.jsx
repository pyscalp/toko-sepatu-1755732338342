import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

/**
 * TestimonialCard component to display a single customer testimonial.
 * @param {object} props - Component props.
 * @param {object} props.testimonial - Testimonial object containing name, text, and rating.
 */
function TestimonialCard({ testimonial }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5 }}
      className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center"
    >
      <div className="flex mb-3">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} size={20} fill="#FFD700" stroke="#FFD700" className="mx-0.5" />
        ))}
      </div>
      <p className="text-gray-700 italic mb-4">"{testimonial.text}"</p>
      <p className="font-semibold text-dark">- {testimonial.name}</p>
    </motion.div>
  );
}

export default TestimonialCard;