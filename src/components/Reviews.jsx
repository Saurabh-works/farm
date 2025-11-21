import { Star, Quote, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';


const reviews = [
  {
    id: 1,
    name: 'Priya & Rahul Sharma',
    event: 'Wedding',
    rating: 5,
    comment: 'decorDelight made our wedding absolutely magical! Their attention to detail and creativity exceeded all our expectations. The team was professional, punctual, and brought our vision to life perfectly. Highly recommended!',
    date: 'October 2024',
    gradient: 'from-rose-500 to-pink-600',
  },
  {
    id: 2,
    name: 'Amit Patel',
    event: 'Corporate Event',
    rating: 5,
    comment: 'We hired decorDelight for our annual corporate gala, and they delivered beyond expectations. The setup was professional, elegant, and perfectly aligned with our brand. Great team to work with!',
    date: 'September 2024',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 3,
    name: 'Sneha Reddy',
    event: 'Engagement',
    rating: 5,
    comment: 'The engagement decoration was absolutely stunning! Every little detail was perfect. The team understood exactly what we wanted and created a romantic atmosphere that our guests are still talking about.',
    date: 'August 2024',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 4,
    name: 'Rajesh & Meera Kumar',
    event: 'Sangeet Ceremony',
    rating: 5,
    comment: 'Our sangeet night was a huge success thanks to decorDelight! The vibrant colors, beautiful floral arrangements, and lighting created the perfect festive atmosphere. Excellent service from start to finish!',
    date: 'November 2024',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    id: 5,
    name: 'Anjali Desai',
    event: 'Birthday Party',
    rating: 5,
    comment: 'My daughter\'s 5th birthday party was a dream come true! The princess theme was executed perfectly with beautiful decorations, balloon installations, and a stunning cake table. Thank you decorDelight!',
    date: 'June 2024',
    gradient: 'from-pink-400 to-rose-400',
  },
  {
    id: 6,
    name: 'Vikram Singh',
    event: 'Baby Shower',
    rating: 5,
    comment: 'We are so grateful to decorDelight for making our baby shower so special. The pastel decorations were elegant and tasteful. The team was easy to work with and very accommodating to our requests.',
    date: 'July 2024',
    gradient: 'from-teal-500 to-cyan-500',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05, type: "spring" }}
        >
          <Star
            className={`w-5 h-5 ${
              index < rating
                ? 'fill-[#D4AF37] text-[#D4AF37]'
                : 'fill-gray-300 text-gray-300'
            }`}
          />
        </motion.div>
      ))}
    </div>
  );
}

export function Reviews() {
  const averageRating = (reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length).toFixed(1);

  return (
    <section id="reviews" className="bg-gradient-to-br from-[#E8E2DB] via-white to-[#F7F4F0] py-20 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-[#C9A581] to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-tl from-[#2C74B3] to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C9A581]/20 to-[#2C74B3]/20 rounded-full px-6 py-2 mb-4">
            <Sparkles className="w-4 h-4 text-[#C9A581]" />
            <span className="text-sm text-[#0A2647]">Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl text-[#0A2647] mb-4 bg-gradient-to-r from-[#0A2647] to-[#2C74B3] bg-clip-text text-transparent">
            Customer Reviews
          </h2>
          <p className="text-xl text-gray-600 mb-6 max-w-2xl mx-auto">
            See what our happy clients have to say about us
          </p>
          
          {/* Rating Summary */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-6 bg-white rounded-2xl px-8 py-4 shadow-lg border border-gray-100"
          >
            <StarRating rating={5} />
            <div className="text-3xl text-[#0A2647]">{averageRating}/5.0</div>
            <div className="text-gray-600">({reviews.length} reviews)</div>
          </motion.div>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="relative group"
            >
              {/* Glow effect on hover */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${review.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
              
              <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 h-full flex flex-col">
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 opacity-10">
                  <Quote className="w-16 h-16 text-[#0A2647]" />
                </div>

                {/* Rating */}
                <div className="mb-4 relative z-10">
                  <StarRating rating={review.rating} />
                </div>

                {/* Review Content */}
                <p className="text-gray-600 mb-6 italic leading-relaxed flex-grow relative z-10">
                  "{review.comment}"
                </p>

                {/* Reviewer Info */}
                <div className="border-t border-gray-100 pt-6 relative z-10">
                  <div className="flex items-center gap-4 mb-2">
                    <div className={`w-12 h-12 bg-gradient-to-br ${review.gradient} rounded-full flex items-center justify-center shadow-md`}>
                      <span className="text-white text-lg">
                        {review.name.split(' ')[0][0]}{review.name.split('&')[1] ? review.name.split('&')[1].trim()[0] : review.name.split(' ')[1][0]}
                      </span>
                    </div>
                    <div>
                      <p className="text-[#0A2647]">{review.name}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span className={`inline-block px-2 py-1 rounded-full bg-gradient-to-r ${review.gradient} text-white text-xs`}>
                          {review.event}
                        </span>
                        <span>• {review.date}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative Corner */}
                <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-[#C9A581] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Reviews Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-[#C9A581] via-[#2C74B3] to-[#C9A581] rounded-3xl blur-xl opacity-20" />
          <div className="relative bg-gradient-to-br from-white to-[#F7F4F0] rounded-3xl p-10 text-center border-2 border-[#C9A581]/20 shadow-xl">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#C9A581] to-[#D4AF37] rounded-full mb-6 shadow-lg">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-3xl text-[#0A2647] mb-4">Find Us on Google</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Read more reviews from our satisfied customers on Google Reviews
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
              <img
                src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
                alt="Google"
                className="h-8"
              />
              <StarRating rating={5} />
              <span className="text-2xl text-[#0A2647]">{averageRating}/5.0</span>
            </div>
            <button
              onClick={() => window.open('https://www.google.com/search?q=decordelight+reviews', '_blank')}
              className="bg-gradient-to-r from-[#C9A581] to-[#D4AF37] hover:from-[#D4AF37] hover:to-[#C9A581] text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Read More Reviews
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
