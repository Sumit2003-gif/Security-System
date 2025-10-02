import React, { useState } from 'react';
import { FaCheck, FaChevronRight, FaPlay, FaTimes } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const AboutHero = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const data = [
    'Live Stream From Any Mobile and Lifetime Guarantee',
    'Alerts, Schedules, Automations, and All Smart Controls',
    'Professional Grade Protection and Monitoring 24/7',
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const openVideoModal = () => {
    setIsVideoOpen(true);
    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
  };

  const closeVideoModal = () => {
    setIsVideoOpen(false);
    document.body.style.overflow = 'auto'; // Re-enable scrolling
  };

  return (
    <>
      <div className="bg-gradient-to-br from-white to-gray-50 py-16 md:py-24 px-4 md:px-8 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#AECA2E]/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#17408B]/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-12 md:mb-16"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#001841] mb-6 leading-tight">
              Providing Best Practices<br />
              For Security Protocols &<br />
              <span className="text-[#17408B]">Standard Procedures!</span>
            </h1>
            <div className="w-24 h-1 bg-[#AECA2E] mx-auto rounded-full"></div>
          </motion.div>

          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left: Image */}
            <motion.div 
              className="flex-1 w-full relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  className="w-full h-auto max-h-[450px] object-cover transition-transform duration-700 hover:scale-105"
                  src="https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/banner-7-qcs5zf43pd6i2mpqrw0jymgetwmsg5hqllxqug64o0.webp"
                  alt="Security System Installation"
                />
                <button
                  onClick={openVideoModal}
                  className="absolute bottom-6 cursor-pointer right-6 bg-[#A3D500] hover:bg-[#8FBF00] text-white font-bold px-6 py-4 rounded-xl flex items-center gap-3 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
                >
                  <FaPlay className="text-white text-xl" />
                  Watch Video
                </button>
              </div>
            </motion.div>

            {/* Right: Text Content */}
            <motion.div 
              className="flex-1 w-full"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <div className="bg-white/70 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100">
                <motion.p
                  className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.7 }}
                  viewport={{ once: true }}
                >
                  Helping families live intelligently means we're always working to bring our customers the latest technology. 
                  As one of the premier providers of smart home technology, we are recognized throughout the industry for our 
                  products, innovation & customer satisfaction.
                </motion.p>

                <motion.h2
                  className="text-[#001841] text-lg md:text-xl font-bold mb-6 leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.7 }}
                  viewport={{ once: true }}
                >
                  Don't worry about anything, our security experts will install your new system, activate it, and show you how to use it.
                </motion.h2>

                {/* Bullet Points */}
                <motion.div 
                  className="space-y-4 mb-8"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.7 }}
                  viewport={{ once: true }}
                >
                  {data.map((item, index) => (
                    <motion.div 
                      key={index} 
                      className="flex items-start gap-3 group"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                      viewport={{ once: true }}
                    >
                      <div className="mt-1 w-8 h-8 bg-[#AECA2E] rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                        <FaCheck className="text-white text-sm" />
                      </div>
                      <span className="text-gray-600 font-medium text-base md:text-lg leading-tight group-hover:text-[#17408B] transition-colors duration-300">{item}</span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Button + Author */}
                <motion.div 
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.7 }}
                  viewport={{ once: true }}
                >
                  <button
                    onClick={scrollToTop}
                    className="bg-[#17408B] cursor-pointer hover:bg-[#AECA2E] text-white hover:text-[#17408B] font-bold px-6 md:px-8 py-3 md:py-4 rounded-lg transition-all duration-300 text-lg flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    How do I start? <FaChevronRight />
                  </button>
                  <div className="flex items-center gap-4 p-3 bg-white rounded-lg shadow-sm">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#17408B] to-[#0d1f3d] flex items-center justify-center">
                      <span className="text-white font-bold">MB</span>
                    </div>
                    <div>
                      <div className="font-bold text-[#001841] text-lg">Michael Brian</div>
                      <div className="text-[#17408B] text-sm">The Founder</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div 
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeVideoModal}
          >
            <motion.div 
              className="relative w-full max-w-4xl aspect-video"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute -top-12 right-0 text-white text-2xl hover:text-[#AECA2E] transition-colors"
                onClick={closeVideoModal}
              >
                <FaTimes />
              </button>
              <iframe
                className="w-full h-full rounded-lg"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Security Solutions Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AboutHero;