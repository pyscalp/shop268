// src/pages/Services.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Check, Package, Truck, Cpu } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import PageWrapper from '../components/PageWrapper';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Penjualan Toke Premium',
    price: 'Mulai dari Rp 500.000',
    icon: Package,
    features: [
      'Berbagai pilihan morph',
      'Genetika terdata dan valid',
      'Sehat, aktif, dan bebas parasit',
      'Sertifikat adopsi',
    ],
    cta: 'Lihat Koleksi',
    link: '/gallery'
  },
  {
    title: 'Pengiriman Bergaransi',
    price: 'Seluruh Indonesia',
    icon: Truck,
    features: [
      'Packing standar internasional',
      'Garansi hidup sampai tujuan (DOA)',
      'Pengiriman cepat dan terjadwal',
      'Tracking online 24/7',
    ],
    cta: 'Hubungi Logistik',
    link: '/contact'
  },
  {
    title: 'Konsultasi & Edukasi',
    price: 'Gratis untuk Pelanggan',
    icon: Cpu,
    features: [
      'Panduan setup kandang',
      'Konsultasi pakan dan nutrisi',
      'Penanganan masalah kesehatan dasar',
      'Support via WhatsApp',
    ],
    cta: 'Tanya Sekarang',
    link: '/contact'
  },
];

function Services() {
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
            Layanan Profesional Kami
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 max-w-3xl mx-auto text-lg text-accent"
          >
            Menyediakan solusi lengkap dari pemilihan hingga perawatan purna jual untuk kepuasan Anda.
          </motion.p>
        </div>
      </div>

      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {services.map((service, index) => (
              <Card key={index} className="flex flex-col">
                <div className="flex-grow">
                  <service.icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-2xl font-bold text-primary">{service.title}</h3>
                  <p className="text-secondary font-semibold my-2">{service.price}</p>
                  <ul className="mt-6 space-y-3 text-left">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-1" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8">
                  <Link to={service.link}>
                    <Button variant="primary" className="w-full">{service.cta}</Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}

export default Services;