import React from 'react';
import { motion } from 'framer-motion';

/**
 * A reusable card component for displaying content.
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.children - The content inside the card.
 * @param {string} [props.className] - Additional class names.
 */
function Card({ children, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className={`bg-white rounded-xl shadow-lg overflow-hidden p-6 md:p-8 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default Card;