import { MapPin, Calendar, Users, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

import { motion } from 'motion/react';


const projects = [
  {
    id: 1,
    title: 'Royal Palace Wedding',
    category: 'Wedding',
    location: 'Grand Hyatt, Mumbai',
    date: 'October 2024',
    guests: '500+ Guests',
    description: 'A stunning royal-themed wedding with gold and ivory decorations, featuring crystal chandeliers, floral arches, and elegant table settings.',
    image: 'https://images.unsplash.com/photo-1712314947761-a8d718bd8c32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3ZWRkaW5nJTIwdmVudWV8ZW58MXx8fHwxNzYzNzUzNjk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradient: 'from-rose-500 to-pink-600',
  },
  {
    id: 2,
    title: 'Tech Summit 2024',
    category: 'Corporate',
    location: 'Convention Center, Bangalore',
    date: 'September 2024',
    guests: '1000+ Attendees',
    description: 'Modern corporate event setup with sleek stage design, LED displays, branded backdrops, and professional lighting for a technology conference.',
    image: 'https://images.unsplash.com/photo-1762765684810-b734486c5eda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBjb25mZXJlbmNlJTIwaGFsbHxlbnwxfHx8fDE3NjM3NTAxNDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradient: 'from-slate-600 to-gray-700',
  },
  {
    id: 3,
    title: 'Garden Engagement Party',
    category: 'Engagement',
    location: 'The Leela Palace, Delhi',
    date: 'August 2024',
    guests: '150 Guests',
    description: 'Romantic outdoor engagement celebration with fairy lights, floral installations, rustic wooden elements, and a beautiful backdrop for photos.',
    image: 'https://images.unsplash.com/photo-1762216444265-a675abbb48dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJkZW4lMjBwYXJ0eSUyMHNldHVwfGVufDF8fHx8MTc2Mzc1MzY5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 4,
    title: 'Diamond Jubilee Reception',
    category: 'Wedding',
    location: 'Taj Palace, Jaipur',
    date: 'July 2024',
    guests: '300 Guests',
    description: 'Elegant wedding reception with traditional and modern elements, featuring elaborate centerpieces, ambient lighting, and luxurious drapery.',
    image: 'https://images.unsplash.com/photo-1759477274116-e3cb02d2b9d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWNlcHRpb24lMjBoYWxsJTIwZGVjb3JhdGlvbnxlbnwxfHx8fDE3NjM3NTM2OTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradient: 'from-rose-500 to-pink-600',
  },
  {
    id: 5,
    title: 'Princess Birthday Bash',
    category: 'Birthday',
    location: 'Private Villa, Goa',
    date: 'June 2024',
    guests: '80 Guests',
    description: 'Magical princess-themed birthday party with pink and gold decorations, balloon installations, custom cake table, and themed props.',
    image: 'https://images.unsplash.com/photo-1741969494307-55394e3e4071?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMHBhcnR5JTIwZGVjb3JhdGlvbnxlbnwxfHx8fDE3NjM3MzM0NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 6,
    title: 'Vibrant Sangeet Night',
    category: 'Haldi/Sangeet',
    location: 'ITC Maurya, Chennai',
    date: 'November 2024',
    guests: '250 Guests',
    description: 'Colorful sangeet celebration with traditional marigold decorations, dance floor setup, DJ booth, and vibrant lighting effects.',
    image: 'https://images.unsplash.com/photo-1720798231764-06391343c4f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5nZWV0JTIwZGVjb3JhdGlvbnxlbnwxfHx8fDE3NjM3NTM2NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradient: 'from-amber-500 to-orange-500',
  },
];

export function Projects() {
  return (
    <section id="projects" className="bg-gradient-to-br from-white via-[#F7F4F0] to-[#E8E2DB] py-20 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#C9A581] to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-[#2C74B3] to-transparent rounded-full blur-3xl" />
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
            <span className="text-sm text-[#0A2647]">Success Stories</span>
          </div>
          <h2 className="text-4xl md:text-5xl text-[#0A2647] mb-4 bg-gradient-to-r from-[#0A2647] to-[#2C74B3] bg-clip-text text-transparent">
            Completed Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Showcasing our successful event transformations
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`grid lg:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Project Image */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className={`relative group ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}
              >
                <div className={`absolute -inset-4 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500`} />
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <div className="aspect-[16/10] overflow-hidden">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A2647]/60 via-transparent to-transparent" />
                  
                  {/* Decorative Corner */}
                  <div className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-[#C9A581] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </motion.div>

              {/* Project Details */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                <div className="relative">
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300"
                  >
                    {/* Category Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className={`inline-flex px-4 py-2 rounded-full bg-gradient-to-r ${project.gradient} text-white shadow-lg`}>
                        {project.category}
                      </div>
                      <div className="text-sm text-gray-500">Project #{project.id}</div>
                    </div>

                    {/* Title */}
                    <h3 className="text-3xl text-[#0A2647] mb-4">{project.title}</h3>

                    {/* Description */}
                    <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>

                    {/* Details */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-gray-600 group/item">
                        <div className={`w-10 h-10 bg-gradient-to-r ${project.gradient} rounded-xl flex items-center justify-center shadow-md group-hover/item:scale-110 transition-transform duration-300`}>
                          <MapPin className="w-5 h-5 text-white" />
                        </div>
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600 group/item">
                        <div className={`w-10 h-10 bg-gradient-to-r ${project.gradient} rounded-xl flex items-center justify-center shadow-md group-hover/item:scale-110 transition-transform duration-300`}>
                          <Calendar className="w-5 h-5 text-white" />
                        </div>
                        <span>{project.date}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600 group/item">
                        <div className={`w-10 h-10 bg-gradient-to-r ${project.gradient} rounded-xl flex items-center justify-center shadow-md group-hover/item:scale-110 transition-transform duration-300`}>
                          <Users className="w-5 h-5 text-white" />
                        </div>
                        <span>{project.guests}</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Decorative Element */}
                  <div className={`absolute -z-10 top-4 ${index % 2 === 0 ? 'right-4' : 'left-4'} w-full h-full bg-gradient-to-r ${project.gradient} opacity-5 rounded-3xl`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#C9A581] via-[#2C74B3] to-[#C9A581] rounded-3xl blur-xl opacity-30" />
            <div className="relative bg-gradient-to-br from-[#0A2647] to-[#2C74B3] rounded-3xl p-12 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-md rounded-full mb-6 border border-white/20">
                <Sparkles className="w-10 h-10 text-[#C9A581]" />
              </div>
              <h3 className="text-3xl text-white mb-4">
                Want to see your event featured here?
              </h3>
              <p className="text-white/80 mb-8 max-w-2xl mx-auto text-lg">
                Let's create something amazing together that will be remembered for years to come
              </p>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gradient-to-r from-[#C9A581] to-[#D4AF37] hover:from-[#D4AF37] hover:to-[#C9A581] text-white px-10 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 text-lg"
              >
                Start Your Project
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
