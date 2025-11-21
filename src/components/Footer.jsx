import { Instagram, Facebook, MessageCircle, Phone, Mail, MapPin, Heart, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'projects', label: 'Projects' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
  ];

  const services = [
    'Wedding Decoration',
    'Engagement Decoration',
    'Birthday Parties',
    'Baby Shower',
    'Corporate Events',
    'Haldi & Sangeet',
    'Custom Themes',
    'Floral Arrangements',
  ];

  const socialLinks = [
    {
      icon: Instagram,
      url: 'https://instagram.com/decordelight',
      name: 'Instagram',
      gradient: 'from-purple-600 to-pink-500',
    },
    {
      icon: Facebook,
      url: 'https://facebook.com/decordelight',
      name: 'Facebook',
      gradient: 'from-blue-600 to-blue-400',
    },
    {
      icon: MessageCircle,
      url: 'https://wa.me/YOUR_PHONE_NUMBER',
      name: 'WhatsApp',
      gradient: 'from-green-600 to-green-400',
    },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-[#0A2647] via-[#144272] to-[#2C74B3] text-white overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A581] rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#2C74B3] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#C9A581] to-[#D4AF37] rounded-full blur opacity-50" />
                <div className="relative w-12 h-12 bg-gradient-to-br from-[#C9A581] to-[#D4AF37] rounded-full flex items-center justify-center shadow-lg">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              </div>
              <span className="text-2xl">decorDelight</span>
            </div>
            <p className="text-white/80 mb-6 leading-relaxed">
              Making your moments beautiful with stunning event decorations since 2014.
            </p>
            
            {/* Certifications */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-lg flex items-center justify-center border border-white/20">
                  <span className="text-xs text-[#C9A581]">ISO</span>
                </div>
                <span className="text-sm text-white/80">ISO 9001:2015 Certified</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-lg flex items-center justify-center border border-white/20">
                  <span className="text-xs text-[#C9A581]">GST</span>
                </div>
                <span className="text-sm text-white/80">GST Registered</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-[#C9A581] to-[#D4AF37] rounded-full" />
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-white/70 hover:text-white hover:translate-x-2 transition-all duration-300 inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-[#C9A581] group-hover:w-4 transition-all duration-300" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-[#C9A581] to-[#D4AF37] rounded-full" />
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index} className="text-white/70 text-sm flex items-start gap-2">
                  <span className="text-[#C9A581] mt-1">•</span>
                  {service}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-[#C9A581] to-[#D4AF37] rounded-full" />
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-lg flex items-center justify-center flex-shrink-0 border border-white/20 group-hover:bg-white/20 transition-all">
                  <Phone className="w-5 h-5 text-[#C9A581]" />
                </div>
                <div>
                  <a href="tel:+919876543210" className="text-white/80 hover:text-white transition-colors">
                    +91 98765 43210
                  </a>
                  <p className="text-xs text-white/50 mt-1">Mon - Sun: 9 AM - 9 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3 group">
                <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-lg flex items-center justify-center flex-shrink-0 border border-white/20 group-hover:bg-white/20 transition-all">
                  <Mail className="w-5 h-5 text-[#C9A581]" />
                </div>
                <div>
                  <a href="mailto:info@decordelight.com" className="text-white/80 hover:text-white transition-colors break-all">
                    info@decordelight.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 group">
                <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-lg flex items-center justify-center flex-shrink-0 border border-white/20 group-hover:bg-white/20 transition-all">
                  <MapPin className="w-5 h-5 text-[#C9A581]" />
                </div>
                <div className="text-white/80 text-sm">
                  123 Decoration Street<br />
                  Mumbai, Maharashtra 400001
                </div>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-white/10 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <span>© {new Date().getFullYear()} decorDelight. Made with</span>
              <Heart className="w-4 h-4 text-[#C9A581] fill-[#C9A581]" />
              <span>All rights reserved.</span>
            </div>

            {/* Social Media */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className="group relative"
                    aria-label={social.name}
                  >
                    <div className={`absolute -inset-1 bg-gradient-to-r ${social.gradient} opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300`} />
                    <div className="relative w-12 h-12 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-xl flex items-center justify-center transition-all border border-white/20">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
