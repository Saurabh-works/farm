import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export function FloatingWhatsApp() {
  const [isHovered, setIsHovered] = useState(false);

  const handleWhatsAppClick = () => {
    window.open(
      'https://wa.me/YOUR_PHONE_NUMBER?text=Hi! I would like to inquire about your decoration services.',
      '_blank'
    );
  };

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-6 right-6 z-50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 10 }}
        transition={{ duration: 0.2 }}
        className="absolute right-full mr-4 top-1/2 -translate-y-1/2 whitespace-nowrap bg-white px-4 py-2 rounded-lg shadow-xl border border-gray-100"
      >
        <p className="text-sm text-gray-700">Chat with us on WhatsApp!</p>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full">
          <div className="w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-l-8 border-l-white" />
        </div>
      </motion.div>

      {/* Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleWhatsAppClick}
        className="relative group"
        aria-label="Contact us on WhatsApp"
      >
        {/* Animated rings */}
        <motion.div
          animate={{
            scale: [1, 1.5, 1.5, 1],
            opacity: [0.5, 0, 0, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 rounded-full bg-[#25D366]"
        />
        <motion.div
          animate={{
            scale: [1, 1.5, 1.5, 1],
            opacity: [0.5, 0, 0, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute inset-0 rounded-full bg-[#25D366]"
        />

        {/* Main button */}
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#25D366] to-[#20BD5A] rounded-full blur opacity-50 group-hover:opacity-100 transition-opacity" />
          <div className="relative bg-gradient-to-r from-[#25D366] to-[#20BD5A] hover:from-[#20BD5A] hover:to-[#25D366] rounded-full p-4 shadow-2xl transition-all duration-300">
            <MessageCircle className="w-7 h-7 text-white" />
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}
