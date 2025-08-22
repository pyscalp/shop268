// src/pages/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Users, Heart, Globe } from 'lucide-react';
import Card from '../components/Card';
import PageWrapper from '../components/PageWrapper';

const teamMembers = [
  { name: 'Andi Pratama', role: 'Founder & Lead Breeder', image: '/images/gecko-placeholder-1.svg' },
  { name: 'Siti Aminah', role: 'Customer Relations', image: '/images/gecko-placeholder-2.svg' },
  { name: 'Eko Nugroho', role: 'Logistics & Health Specialist', image: '/images/gecko-placeholder-3.svg' },
];

function About() {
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
            Tentang Toko Toke Indonesia
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 max-w-3xl mx-auto text-lg text-accent"
          >
            Berawal dari hobi, berkembang menjadi dedikasi untuk menyediakan reptil berkualitas terbaik di Indonesia.
          </motion.p>
        </div>
      </div>

      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Our Story */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <img src="/images/gecko-placeholder-4.svg" alt="Our facility" className="rounded-lg shadow-xl w-full h-auto object-cover" loading="lazy" />
            </motion.div>
            <div>
              <h2 className="text-3xl font-bold text-primary">Cerita Kami</h2>
              <p className="mt-4 text-gray-600">
                Toko Toke Indonesia didirikan pada tahun 2018 oleh sekelompok pecinta reptil yang melihat adanya kebutuhan akan sumber toke yang terpercaya dan berkualitas tinggi di pasar domestik. Kami memulai dengan beberapa pasang indukan pilihan dan secara bertahap membangun reputasi kami melalui komitmen terhadap kesehatan hewan, genetika unggul, dan pelayanan pelanggan yang transparan.
              </p>
              <p className="mt-4 text-gray-600">
                Kini, kami telah menjadi salah satu pemain utama, melayani ratusan kolektor dan penghobi baru di seluruh nusantara.
              </p>
            </div>
          </div>

          {/* Mission & Values */}
          <div className="mt-24">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-primary">Misi & Nilai Kami</h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
                Prinsip yang menjadi panduan kami dalam setiap aspek bisnis.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <Card>
                <Globe className="mx-auto h-12 w-12 text-secondary" />
                <h3 className="mt-6 text-xl font-semibold text-primary">Edukasi</h3>
                <p className="mt-2 text-gray-600">Mengedukasi masyarakat tentang perawatan reptil yang benar dan bertanggung jawab.</p>
              </Card>
              <Card>
                <Heart className="mx-auto h-12 w-12 text-secondary" />
                <h3 className="mt-6 text-xl font-semibold text-primary">Kesejahteraan Hewan</h3>
                <p className="mt-2 text-gray-600">Memprioritaskan kesehatan dan kesejahteraan setiap hewan dalam perawatan kami.</p>
              </Card>
              <Card>
                <Users className="mx-auto h-12 w-12 text-secondary" />
                <h3 className="mt-6 text-xl font-semibold text-primary">Komunitas</h3>
                <p className="mt-2 text-gray-600">Membangun komunitas yang solid dan suportif bagi para pecinta reptil di Indonesia.</p>
              </Card>
            </div>
          </div>

          {/* Our Team */}
          <div className="mt-24">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-primary">Tim Profesional Kami</h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
                Orang-orang di balik layar yang berdedikasi penuh.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {teamMembers.map((member) => (
                <Card key={member.name} className="text-center">
                  <img src={member.image} alt={member.name} className="w-32 h-32 rounded-full mx-auto object-cover" loading="lazy" />
                  <h3 className="mt-6 text-xl font-semibold text-primary">{member.name}</h3>
                  <p className="mt-1 text-secondary font-medium">{member.role}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}

export default About;