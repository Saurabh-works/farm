import { Trophy, Target, Eye, CheckCircle2, Sparkles, TrendingUp, Users2, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

const stats = [
  { number: '500+', label: 'Events Completed', icon: Award },
  { number: '10+', label: 'Years Experience', icon: TrendingUp },
  { number: '450+', label: 'Happy Clients', icon: Users2 },
  { number: '100%', label: 'Satisfaction Rate', icon: Trophy },
];

const expertise = [
  {
    title: 'Custom Theme Design',
    description: 'Personalized themes tailored to your vision',
    gradient: 'from-rose-500 to-pink-500',
  },
  {
    title: 'Floral Arrangements',
    description: 'Beautiful fresh and artificial floral designs',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Lighting & Ambiance',
    description: 'Professional lighting to set the perfect mood',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    title: 'Complete Setup & Cleanup',
    description: 'End-to-end service for hassle-free events',
    gradient: 'from-teal-500 to-cyan-500',
  },
];

export function About() {
  return (
    <section id="about" className="bg-gradient-to-br from-white via-[#F7F4F0] to-[#E8E2DB] py-20 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#C9A581]/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#2C74B3]/20 to-transparent rounded-full blur-3xl" />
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
            <span className="text-sm text-[#0A2647]">Our Story</span>
          </div>
          <h2 className="text-4xl md:text-5xl text-[#0A2647] mb-4 bg-gradient-to-r from-[#0A2647] to-[#2C74B3] bg-clip-text text-transparent">
            About Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transforming spaces into memorable experiences since 2014
          </p>
        </motion.div>

        {/* Company Intro with Team Photo */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-[#C9A581]/10 rounded-full px-4 py-2 mb-4">
              <Sparkles className="w-4 h-4 text-[#C9A581]" />
              <span className="text-sm text-[#0A2647]">Who We Are</span>
            </div>
            <h3 className="text-3xl text-[#0A2647] mb-6">Creating Magic, One Event at a Time</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              decorDelight is a passionate team of event decoration specialists dedicated to making
              your celebrations extraordinary. With over a decade of experience, we've transformed
              countless events into unforgettable memories.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              From intimate gatherings to grand celebrations, we bring creativity, professionalism,
              and attention to detail to every project. Our team works closely with clients to
              understand their vision and bring it to life with stunning decorations.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We specialize in weddings, engagements, birthdays, corporate events, and more. Every
              event is unique, and we pride ourselves on creating custom designs that reflect your
              personality and style.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-[#C9A581]/20 to-[#2C74B3]/20 rounded-3xl blur-xl" />
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1652107990078-71ac8b908302?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwd29ya2luZ3xlbnwxfHx8fDE3NjM2MzE1NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Our Professional Team"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2647]/50 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative mb-20"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-[#C9A581] via-[#2C74B3] to-[#0A2647] rounded-3xl blur-xl opacity-20" />
          <div className="relative bg-gradient-to-br from-[#0A2647] via-[#144272] to-[#2C74B3] rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center group"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl mb-4 border border-white/20 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-[#C9A581]" />
                    </div>
                    <div className="text-3xl md:text-5xl text-white mb-2 bg-gradient-to-r from-white to-[#C9A581] bg-clip-text text-transparent">
                      {stat.number}
                    </div>
                    <div className="text-white/80">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Mission and Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-[#C9A581] to-[#D4AF37] rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />
            <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#C9A581] to-[#D4AF37] rounded-2xl flex items-center justify-center shadow-lg">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl text-[#0A2647]">Our Mission</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To create stunning, memorable decorations that exceed our clients' expectations while
                providing exceptional service and innovative designs. We strive to make every event
                special and stress-free for our clients.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-[#2C74B3] to-[#5A9BD4] rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />
            <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#2C74B3] to-[#5A9BD4] rounded-2xl flex items-center justify-center shadow-lg">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl text-[#0A2647]">Our Vision</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To be the most trusted and preferred event decoration company, known for creativity,
                quality, and customer satisfaction. We aim to set new standards in the industry through
                continuous innovation and excellence.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Experience and Specialties */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C9A581]/20 to-[#2C74B3]/20 rounded-full px-6 py-2 mb-4">
              <Sparkles className="w-4 h-4 text-[#C9A581]" />
              <span className="text-sm text-[#0A2647]">What We Do Best</span>
            </div>
            <h3 className="text-3xl text-[#0A2647] mb-4">Our Expertise</h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {expertise.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="relative group"
              >
                <div className={`absolute -inset-1 bg-gradient-to-r ${item.gradient} rounded-2xl opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-300`} />
                <div className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                  <div className={`w-12 h-12 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center mb-4`}>
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg text-[#0A2647] mb-2">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ISO Certification */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-[#D4AF37] via-[#C9A581] to-[#D4AF37] rounded-3xl blur-xl opacity-30" />
          <div className="relative bg-gradient-to-br from-white to-[#F7F4F0] rounded-3xl p-8 md:p-12 text-center border-2 border-[#C9A581]/30 shadow-xl">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-[#D4AF37] to-[#C9A581] rounded-3xl mb-6 shadow-lg">
              <Trophy className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-3xl text-[#0A2647] mb-4">ISO Certified Quality</h3>
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
              We are proud to be ISO 9001:2015 certified, ensuring the highest standards of quality
              management in all our services. This certification reflects our commitment to excellence,
              customer satisfaction, and continuous improvement.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
