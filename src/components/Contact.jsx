import { useState } from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, MessageCircle, Clock, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: '',
    eventDate: '',
    location: '',
    budget: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create WhatsApp message
    const whatsappMessage = `Hi! I would like to inquire about decoration services.%0A%0AName: ${formData.name}%0APhone: ${formData.phone}%0AEmail: ${formData.email}%0AEvent Type: ${formData.eventType}%0AEvent Date: ${formData.eventDate}%0ALocation: ${formData.location}%0ABudget: ${formData.budget}%0A%0AMessage: ${formData.message}`;
    
    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/YOUR_PHONE_NUMBER?text=${whatsappMessage}`, '_blank');
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSelectChange = (event) => {
    setFormData({
      ...formData,
      eventType: event.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      content: '+91 98765 43210',
      subtext: 'Mon - Sun: 9:00 AM - 9:00 PM',
      gradient: 'from-teal-500 to-cyan-500',
      href: 'tel:+919876543210',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@decordelight.com',
      subtext: 'We\'ll respond within 24 hours',
      gradient: 'from-rose-500 to-pink-500',
      href: 'mailto:info@decordelight.com',
    },
    {
      icon: MapPin,
      title: 'Location',
      content: '123 Decoration Street',
      subtext: 'Mumbai, Maharashtra 400001',
      gradient: 'from-purple-500 to-pink-500',
      href: 'https://maps.google.com',
    },
  ];

  const socialLinks = [
    {
      icon: Instagram,
      name: 'Instagram',
      url: 'https://instagram.com/decordelight',
      gradient: 'from-purple-600 to-pink-500',
    },
    {
      icon: Facebook,
      name: 'Facebook',
      url: 'https://facebook.com/decordelight',
      gradient: 'from-blue-600 to-blue-400',
    },
    {
      icon: MessageCircle,
      name: 'WhatsApp',
      url: 'https://wa.me/YOUR_PHONE_NUMBER',
      gradient: 'from-green-600 to-green-400',
    },
  ];

  return (
    <section id="contact" className="bg-gradient-to-br from-white via-[#F7F4F0] to-[#E8E2DB] py-20 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#2C74B3] to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-[#C9A581] to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C9A581]/20 to-[#2C74B3]/20 rounded-full px-6 py-2 mb-4">
            <Sparkles className="w-4 h-4 text-[#C9A581]" />
            <span className="text-sm text-[#0A2647]">Get In Touch</span>
          </div>
          <h2 className="text-4xl md:text-5xl text-[#0A2647] mb-4 bg-gradient-to-r from-[#0A2647] to-[#2C74B3] bg-clip-text text-transparent">
            Contact Us
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Let's create something beautiful together
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#C9A581] to-[#2C74B3] rounded-3xl blur-xl opacity-20" />
              <div className="relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                <h3 className="text-2xl text-[#0A2647] mb-6">Send us a message</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="text-[#0A2647]">Name *</label>
                    <input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      required
                      className="mt-1 border-gray-200 focus:border-[#C9A581] focus:ring-[#C9A581] rounded-xl"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="phone" className="text-[#0A2647]">Phone *</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 9876543210"
                        required
                        className="mt-1 border-gray-200 focus:border-[#C9A581] focus:ring-[#C9A581] rounded-xl"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="text-[#0A2647]">Email</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your@email.com"
                        className="mt-1 border-gray-200 focus:border-[#C9A581] focus:ring-[#C9A581] rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="eventType" className="text-[#0A2647]">Event Type *</label>
                    <select
                      id="eventType"
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleSelectChange}
                      required
                      className="mt-1 border-gray-200 focus:border-[#C9A581] focus:ring-[#C9A581] rounded-xl"
                    >
                      <option value="" disabled>Select event type</option>
                      <option value="Wedding">Wedding</option>
                      <option value="Engagement">Engagement</option>
                      <option value="Birthday">Birthday</option>
                      <option value="Baby Shower">Baby Shower</option>
                      <option value="Corporate Event">Corporate Event</option>
                      <option value="Haldi/Sangeet">Haldi/Sangeet</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="eventDate" className="text-[#0A2647]">Event Date *</label>
                      <input
                        id="eventDate"
                        name="eventDate"
                        type="date"
                        value={formData.eventDate}
                        onChange={handleInputChange}
                        required
                        className="mt-1 border-gray-200 focus:border-[#C9A581] focus:ring-[#C9A581] rounded-xl"
                      />
                    </div>
                    <div>
                      <label htmlFor="budget" className="text-[#0A2647]">Budget Range</label>
                      <input
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        placeholder="e.g., ₹50,000 - ₹1,00,000"
                        className="mt-1 border-gray-200 focus:border-[#C9A581] focus:ring-[#C9A581] rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="location" className="text-[#0A2647]">Event Location *</label>
                    <input
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="Venue name or city"
                      required
                      className="mt-1 border-gray-200 focus:border-[#C9A581] focus:ring-[#C9A581] rounded-xl"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="text-[#0A2647]">Additional Details</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us more about your vision..."
                      rows={4}
                      className="mt-1 border-gray-200 focus:border-[#C9A581] focus:ring-[#C9A581] rounded-xl"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#25D366] to-[#20BD5A] hover:from-[#20BD5A] hover:to-[#25D366] text-white py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Send via WhatsApp
                  </button>
                </form>
              </div>
            </div>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <motion.a
                    key={index}
                    href={info.href}
                    target={info.icon === MapPin ? '_blank' : undefined}
                    rel={info.icon === MapPin ? 'noopener noreferrer' : undefined}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02 }}
                    className="block group"
                  >
                    <div className="relative">
                      <div className={`absolute -inset-1 bg-gradient-to-r ${info.gradient} opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-300`} />
                      <div className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                        <div className="flex items-start gap-4">
                          <div className={`w-14 h-14 bg-gradient-to-br ${info.gradient} rounded-xl flex items-center justify-center shadow-md flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                            <Icon className="w-7 h-7 text-white" />
                          </div>
                          <div className="flex-grow">
                            <h4 className="text-lg text-[#0A2647] mb-1">{info.title}</h4>
                            <p className="text-gray-900 mb-1">{info.content}</p>
                            <p className="text-sm text-gray-500">{info.subtext}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Social Media */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#C9A581] via-[#2C74B3] to-[#C9A581] rounded-2xl blur-xl opacity-20" />
                <div className="relative bg-gradient-to-br from-[#0A2647] to-[#2C74B3] rounded-2xl p-8">
                  <h4 className="text-white text-xl mb-6">Follow Us</h4>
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
                          whileTap={{ scale: 0.95 }}
                          className="group relative"
                        >
                          <div className={`absolute -inset-1 bg-gradient-to-r ${social.gradient} opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300`} />
                          <div className="relative w-14 h-14 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-xl flex items-center justify-center transition-all border border-white/20">
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                        </motion.a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Google Maps */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#2C74B3] to-[#C9A581] rounded-2xl blur-xl opacity-20" />
                <div className="relative bg-gray-100 rounded-2xl overflow-hidden shadow-xl h-80">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995942783!3d19.082177513112776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="decorDelight Location"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}