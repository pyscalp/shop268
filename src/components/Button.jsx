import React from 'react';
import { motion } from 'framer-motion';

/**
 * A reusable button component with variants.
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.children - The content inside the button.
 * @param {() => void} [props.onClick] - The click handler.
 * @param {'button' | 'submit' | 'reset'} [props.type='button'] - The button type.
 * @param {string} [props.className] - Additional class names.
 * @param {'primary' | 'secondary'} [props.variant='primary'] - The button style variant.
 */
function Button({ children, onClick, type = 'button', className = '', variant = 'primary' }) {
  const baseClasses = 'px-6 py-3 font-semibold rounded-lg shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-secondary focus:ring-primary',
    secondary: 'bg-accent text-primary hover:bg-secondary hover:text-white focus:ring-accent',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}

export default Button;