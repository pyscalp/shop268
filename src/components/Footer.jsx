import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail, Phone, MapPin } from 'lucide-react';

function Footer() {
  const quickLinks = [
    { name: 'Tentang Kami', path: '/about' },
    { name: 'Layanan', path: '/services' },
    { name: 'Galeri', path: '/gallery' },
    { name: 'Kontak', path: '/contact' },
  ];
  
  const socialLinks = [
    { icon: Mail, href: 'mailto:info@tokotoke.id', label: 'Email' },
    { icon: Phone, href: 'tel:+6281234567890', label: 'Phone' },
  ];

  return (
    <footer className="bg-primary text-text-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-white">
              <Globe className="w-8 h-8" />
              <span>Toko Toke ID</span>
            </Link>
            <p className="mt-4 text-accent text-sm">
              Penyedia toke berkualitas premium dan terpercaya di seluruh Indonesia.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white">Navigasi</h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-accent hover:text-white transition-colors duration-300">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white">Hubungi Kami</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 text-accent" />
                <span>Jl. Konservasi No. 123, Jakarta, Indonesia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent" />
                <a href="tel:+6281234567890" className="hover:text-white transition-colors duration-300">+62 812-3456-7890</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent" />
                <a href="mailto:info@tokotoke.id" className="hover:text-white transition-colors duration-300">info@tokotoke.id</a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-semibold text-white">Ikuti Kami</h3>
            <div className="flex mt-4 space-x-4">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="text-accent hover:text-white transition-colors duration-300">
                  <social.icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-secondary pt-8 text-center text-sm text-accent">
          <p>&copy; {new Date().getFullYear()} Toko Toke Indonesia. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;