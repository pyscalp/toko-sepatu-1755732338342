import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Button component with different variants.
 * @param {object} props - Component props.
 * @param {'primary' | 'secondary' | 'outline'} props.variant - The button style variant.
 * @param {string} [props.className] - Additional CSS classes.
 * @param {React.ReactNode} props.children - The content of the button.
 * @param {boolean} [props.disabled] - Whether the button is disabled.
 * @param {function} [props.onClick] - Click handler for the button.
 * @param {'button' | 'submit' | 'reset'} [props.type] - The type of the button.
 */
function Button({ variant = 'primary', className = '', children, disabled = false, onClick, type = 'button', ...props }) {
  let baseClasses = 'px-6 py-3 rounded-full font-semibold text-lg transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';
  let variantClasses = '';

  switch (variant) {
    case 'primary':
      variantClasses = 'bg-accent text-white hover:bg-blue-700 focus:ring-accent';
      break;
    case 'secondary':
      variantClasses = 'bg-secondary text-dark hover:bg-gray-200 focus:ring-secondary';
      break;
    case 'outline':
      variantClasses = 'border-2 border-accent text-accent hover:bg-accent hover:text-white focus:ring-accent';
      break;
    default:
      variantClasses = 'bg-accent text-white hover:bg-blue-700 focus:ring-accent';
  }

  if (disabled) {
    variantClasses += ' opacity-50 cursor-not-allowed';
  }

  return (
    <motion.button
      type={type}
      className={`${baseClasses} ${variantClasses} ${className}`}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default Button;