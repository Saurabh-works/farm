import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Heart, Award, Users, Clock, Sparkles } from 'lucide-react';

import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

const carouselImages = [
  {
    url: 'https://images.unsplash.com/photo-1752857015591-c1b85c01c461?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwZGVjb3JhdGlvbiUyMGVsZWdhbnR8ZW58MXx8fHwxNzYzNjI5Nzk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Elegant Wedding Decorations',
    subtitle: 'Where Dreams Meet Reality',
  },
  {
    url: 'https://images.unsplash.com/photo-1762709117970-95eed4f7e1f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdhZ2VtZW50JTIwcGFydHklMjBkZWNvcmF0aW9ufGVufDF8fHx8MTc2MzcwMjQyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Memorable Engagements',
    subtitle: 'Celebrate Your Love Story',
  },
  {
    url: 'https://images.unsplash.com/photo-1741969494307-55394e3e4071?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMHBhcnR5JTIwZGVjb3JhdGlvbnxlbnwxfHx8fDE3NjM3MzM0NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Joyful Birthdays',
    subtitle: 'Making Every Moment Magical',
  },
  {
    url: 'https://images.unsplash.com/photo-1762765684665-6b6855bb6fe6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBldmVudCUyMHZlbnVlfGVufDF8fHx8MTc2Mzc1MzU4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Professional Corporate Events',
    subtitle: 'Excellence in Every Detail',
  },
];

const services = [
  {
    title: 'Wedding',
    icon: '💍',
    description: 'Create your dream wedding with stunning decorations',
    gradient: 'from-rose-100 via-pink-50 to-white',
  },
  {
    title: 'Engagement',
    icon: '💝',
    description: 'Celebrate your special moment with elegant setups',
    gradient: 'from-purple-100 via-pink-50 to-white',
  },
  {
    title: 'Birthday',
    icon: '🎂',
    description: 'Make every birthday unforgettable and fun',
    gradient: 'from-blue-100 via-cyan-50 to-white',
  },
  {
    title: 'Corporate Events',
    icon: '🏢',
    description: 'Professional setups for business occasions',
    gradient: 'from-slate-100 via-gray-50 to-white',
  },
];

const whyChooseUs = [
  {
    icon: Heart,
    title: 'Passionate Team',
    description: 'We love what we do and it shows in every detail',
    color: 'from-rose-500 to-pink-500',
  },
  {
    icon: Award,
    title: 'Quality Service',
    description: 'ISO certified with proven track record',
    color: 'from-amber-500 to-yellow-500',
  },
  {
    icon: Users,
    title: 'Customer First',
    description: 'Your satisfaction is our top priority',
    color: 'from-teal-500 to-cyan-500',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'Always ready before your event starts',
    color: 'from-blue-500 to-indigo-500',
  },
];

export function Welcome() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="bg-gradient-to-br from-[#F7F4F0] via-white to-[#E8E2DB]">
      {/* Hero Carousel */}
      <div className="relative h-[600px] md:h-[700px] overflow-hidden">
        {carouselImages.map((image, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentSlide ? 1 : 0 }}
            transition={{ duration: 1 }}
            className={`absolute inset-0 ${
              index === currentSlide ? 'z-10' : 'z-0'
            }`}
          >
            <ImageWithFallback
              src={image.url}
              alt={image.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#0A2647]/80 via-[#144272]/60 to-[#2C74B3]/40" />
            
            {/* Hero Content */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white px-4 max-w-5xl">
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-2 mb-6"
                >
                  <Sparkles className="w-4 h-4 text-[#C9A581]" />
                  <span className="text-sm">Premium Event Decoration Services</span>
                </motion.div>
                
                <motion.h1
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="text-4xl md:text-7xl mb-4 bg-gradient-to-r from-white via-[#E8D4B8] to-[#C9A581] bg-clip-text text-transparent"
                >
                  {image.title}
                </motion.h1>
                
                <motion.p
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="text-xl md:text-3xl mb-8 text-[#E8D4B8]"
                >
                  {image.subtitle}
                </motion.p>
                
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.9, duration: 0.8 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                  <button
                    onClick={scrollToContact}
                    className="bg-gradient-to-r from-[#C9A581] to-[#D4AF37] hover:from-[#D4AF37] hover:to-[#C9A581] text-white px-8 py-6 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 border-none"
                  >
                    Get Started
                  </button>
                  <button
                    onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 text-white px-8 py-6 text-lg"
                  >
                    View Gallery
                  </button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Carousel Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-full p-3 md:p-4 transition-all border border-white/20 z-20"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-full p-3 md:p-4 transition-all border border-white/20 z-20"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide 
                  ? 'bg-[#C9A581] w-12' 
                  : 'bg-white/50 w-2 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Service Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C9A581]/20 to-[#2C74B3]/20 rounded-full px-6 py-2 mb-4">
            <Sparkles className="w-4 h-4 text-[#C9A581]" />
            <span className="text-sm text-[#0A2647]">What We Offer</span>
          </div>
          <h2 className="text-4xl md:text-5xl text-[#0A2647] mb-4 bg-gradient-to-r from-[#0A2647] to-[#2C74B3] bg-clip-text text-transparent">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive event decoration solutions tailored to your vision
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`bg-gradient-to-br ${service.gradient} rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group`}
            >
              <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl text-[#0A2647] mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-gradient-to-br from-[#0A2647] via-[#144272] to-[#2C74B3] py-20 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-[#C9A581] rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#2C74B3] rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-6 py-2 mb-4 border border-white/20">
              <Sparkles className="w-4 h-4 text-[#C9A581]" />
              <span className="text-sm text-white">Why Choose Us</span>
            </div>
            <h2 className="text-4xl md:text-5xl text-white mb-4">
              Excellence You Can Trust
            </h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Experience the difference with our dedicated team
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center group"
                >
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl mb-6 border border-white/20 group-hover:scale-110 transition-transform duration-300">
                    <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl text-white mb-3">{item.title}</h3>
                  <p className="text-white/70">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
