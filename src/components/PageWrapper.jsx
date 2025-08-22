import React from 'react';
import { motion } from 'framer-motion';

/**
 * A motion wrapper for animating page transitions.
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.children - The page content.
 */
const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.5 }}
  >
    {children}
  </motion.div>
);

export default PageWrapper;