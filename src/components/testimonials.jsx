// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Package, Truck, Check } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import PageWrapper from '../components/PageWrapper';

const testimonials = [
  { name: 'Budi Santoso', location: 'Surabaya', quote: 'Kualitas toke dari sini luar biasa. Sehat, aktif, dan sesuai deskripsi. Pelayanan juga sangat profesional.', rating: 5 },
  { name: 'Citra Lestari', location: 'Bandung', quote: 'Proses pengiriman sangat aman dan cepat. Toke tiba dalam kondisi prima. Sangat direkomendasikan!', rating: 5 },
  { name: 'Agus Wijaya', location: 'Medan', quote: 'Pilihan koleksinya sangat beragam. Saya berhasil mendapatkan morph langka yang sudah lama saya cari. Terima kasih!', rating: 5 },
];

function Home() {
  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center text-white bg-gradient-to-br from-primary to-secondary">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 px-4">
          <motion.h1 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight"
          >
            Toko Toke Indonesia
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-accent"
          >
            Pusat Koleksi Toke Premium dengan Kualitas dan Genetika Terjamin.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/gallery">
              <Button variant="primary" className="w-full sm:w-auto">
                Lihat Galeri <ArrowRight className="inline ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="secondary" className="w-full sm:w-auto">Layanan Kami</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">Mengapa Memilih Kami?</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
              Kami berkomitmen untuk memberikan yang terbaik bagi para penghobi dan kolektor.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-accent">
                <Star className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-primary">Kualitas Premium</h3>
              <p className="mt-2 text-gray-600">Setiap toke dirawat dengan standar tertinggi untuk memastikan kesehatan dan kualitas genetika terbaik.</p>
            </Card>
            <Card className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-accent">
                <Package className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-primary">Koleksi Beragam</h3>
              <p className="mt-2 text-gray-600">Menyediakan berbagai jenis dan morph toke, dari yang umum hingga yang paling langka dan eksotis.</p>
            </Card>
            <Card className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-accent">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-primary">Pengiriman Aman</h3>
              <p className="mt-2 text-gray-600">Garansi pengiriman yang aman, cepat, dan berstandar internasional ke seluruh penjuru Indonesia.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">Apa Kata Pelanggan Kami</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
              Kepuasan Anda adalah prioritas utama kami.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="flex flex-col">
                <div className="flex mb-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 flex-grow">"{testimonial.quote}"</p>
                <div className="mt-4">
                  <p className="font-bold text-primary">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold text-white">Siap Menambah Koleksi Anda?</h2>
          <p className="mt-4 text-lg text-accent max-w-2xl mx-auto">
            Jelajahi galeri kami untuk menemukan toke impian Anda atau hubungi tim kami untuk konsultasi.
          </p>
          <div className="mt-8">
            <Link to="/contact">
              <Button variant="primary" className="bg-white text-primary hover:bg-gray-200">
                Hubungi Sekarang <Check className="inline ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}

export default Home;