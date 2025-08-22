import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Button from '../components/Button';
import PageWrapper from '../components/PageWrapper';

function Contact() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    // In a real app, you would send this data to a server
    console.log(data);
    alert('Pesan Anda telah terkirim! (Cek console log)');
  };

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
            Hubungi Kami
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 max-w-3xl mx-auto text-lg text-accent"
          >
            Ada pertanyaan? Kami siap membantu. Isi form di bawah atau hubungi kami langsung.
          </motion.p>
        </div>
      </div>

      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <h2 className="text-2xl font-bold text-primary mb-6">Kirim Pesan</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
                  <input
                    type="text"
                    id="name"
                    {...register('name', { required: 'Nama wajib diisi' })}
                    className={`mt-1 block w-full px-3 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary`}
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    id="email"
                    {...register('email', { required: 'Email wajib diisi', pattern: { value: /^\S+@\S+$/i, message: 'Format email tidak valid' } })}
                    className={`mt-1 block w-full px-3 py-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary`}
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">Pesan</label>
                  <textarea
                    id="message"
                    rows="4"
                    {...register('message', { required: 'Pesan tidak boleh kosong' })}
                    className={`mt-1 block w-full px-3 py-2 border ${errors.message ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary`}
                  ></textarea>
                  {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
                </div>
                <div>
                  <Button type="submit" className="w-full">
                    Kirim Pesan <Send className="inline ml-2 w-5 h-5" />
                  </Button>
                </div>
              </form>
            </motion.div>

            {/* Contact Info & Map */}
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold text-primary mb-6">Informasi Kontak</h2>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-secondary mt-1" />
                    <div>
                      <h3 className="font-semibold">Alamat</h3>
                      <p className="text-gray-600">Jl. Konservasi No. 123, Jakarta, Indonesia</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-secondary mt-1" />
                    <div>
                      <h3 className="font-semibold">Telepon</h3>
                      <a href="tel:+6281234567890" className="text-gray-600 hover:text-primary">+62 812-3456-7890</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-secondary mt-1" />
                    <div>
                      <h3 className="font-semibold">Email</h3>
                      <a href="mailto:info@tokotoke.id" className="text-gray-600 hover:text-primary">info@tokotoke.id</a>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-300 h-64 rounded-lg shadow-lg flex items-center justify-center text-gray-500">
                {/* This is a placeholder for an embedded map */}
                <MapPin className="w-12 h-12" />
                <span className="ml-4 text-lg font-medium">Peta Lokasi Kami</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}

export default Contact;