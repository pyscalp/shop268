// src/pages/Gallery.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const galleryImages = [
  { id: 1, src: '/images/gecko-placeholder-1.svg', category: 'Leopard Gecko', name: 'Super Hypo Tangerine' },
  { id: 2, src: '/images/gecko-placeholder-2.svg', category: 'Crested Gecko', name: 'Lilly White' },
  { id: 3, src: '/images/gecko-placeholder-3.svg', category: 'Leopard Gecko', name: 'Black Night' },
  { id: 4, src: '/images/gecko-placeholder-4.svg', category: 'Tokay Gecko', name: 'Calico Patternless' },
  { id: 5, src: '/images/gecko-placeholder-5.svg', category: 'Crested Gecko', name: 'Axanthic' },
  { id: 6, src: '/images/gecko-placeholder-6.svg', category: 'Leopard Gecko', name: 'White and Yellow' },
];

function Gallery() {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <PageWrapper>
      <div className="bg-secondary text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold"
          >
            Galeri Koleksi Kami
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 max-w-3xl mx-auto text-lg text-accent"
          >
            Jelajahi koleksi toke premium kami. Klik gambar untuk melihat lebih detail.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((img) => (
            <motion.div
              key={img.id}
              layoutId={`card-${img.id}`}
              onClick={() => setSelectedImg(img)}
              className="group relative cursor-pointer overflow-hidden rounded-lg shadow-lg"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
            >
              <img src={img.src} alt={img.name} className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-black/40 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="text-white">
                  <h3 className="font-bold text-lg">{img.name}</h3>
                  <p className="text-sm">{img.category}</p>
                </div>
                <Search className="w-8 h-8 text-white absolute top-4 right-4 opacity-70" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImg && (
          <motion.div
            layoutId={`card-${selectedImg.id}`}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.img
              src={selectedImg.src}
              alt={selectedImg.name}
              className="max-w-full max-h-[80vh] rounded-lg shadow-2xl cursor-default"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            />
            <motion.button
              onClick={() => setSelectedImg(null)}
              className="absolute top-5 right-5 text-white bg-black/50 rounded-full p-2"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-6 h-6" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}

export default Gallery;