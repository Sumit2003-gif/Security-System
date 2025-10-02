import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaPlay, FaTimes } from 'react-icons/fa';

const AboutHero1 = ({ header, url, text, btntext, btnlink, btntext2, main, texter, videoId }) => {
  // State for video modal
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // Motion Variants
  const floatVariant = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const buttonHover = {
    scale: 1.05,
    boxShadow: "0px 10px 25px rgba(0,0,0,0.2)",
    transition: { duration: 0.3 },
  };

  // Function to open video modal
  const openVideoModal = () => {
    setIsVideoOpen(true);
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
  };

  // Function to close video modal
  const closeVideoModal = () => {
    setIsVideoOpen(false);
    // Re-enable body scroll
    document.body.style.overflow = 'auto';
  };

  return (
    <>
      <div
        style={{
          position: 'relative',
          backgroundImage: `url(${url})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        className="min-h-[70vh] sm:min-h-[80vh] flex items-center justify-center text-gray-50 p-4"
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/70 via-blue-950/80 to-blue-950/90"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            {/* Floating Header with decorative line */}
            <div className="mb-6">
              <div className="h-1 w-24 bg-[#AECA2E] mx-auto mb-4 rounded-full"></div>
              <motion.h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight tracking-tight"
                variants={floatVariant}
                animate="animate"
              >
                {header}
              </motion.h1>
              <div className="h-1 w-16 bg-[#AECA2E] mx-auto rounded-full"></div>
            </div>

            {/* Paragraph with enhanced styling */}
            <motion.div
              className="bg-black/30 backdrop-blur-md border border-white/10 rounded-xl p-6 mb-8 shadow-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.3, duration: 1 } }}
            >
              <p className="text-base sm:text-lg md:text-xl leading-relaxed">
                {text}
              </p>
            </motion.div>

            {/* Buttons with improved styling */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
              <Link to={btnlink || "/newpage"}>
                <motion.button
                  whileHover={buttonHover}
                  className="bg-[#AECA2E] cursor-pointer hover:bg-[#c4e03a] text-blue-950 font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg w-full sm:w-auto flex items-center justify-center"
                >
                  {btntext}
                </motion.button>
              </Link>

              <motion.button
                whileHover={buttonHover}
                onClick={openVideoModal}
                className="bg-white/90 cursor-pointer hover:bg-white text-blue-950 font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg w-full sm:w-auto flex items-center justify-center gap-2"
              >
                <FaPlay className="text-sm" />
                {btntext2}
              </motion.button>
            </div>

            {/* Enhanced Breadcrumb */}
            <motion.div
              className="mt-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.5, duration: 0.8 } }}
            >
              <div className="inline-block bg-white/90 backdrop-blur-sm px-6 py-4 rounded-xl shadow-lg">
                <div className="flex items-center text-blue-950 font-medium text-sm sm:text-base">
                  {/* Home Link */}
                  <Link to="/" className="hover:text-[#AECA2E] transition-colors flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    {main}
                  </Link>
                  
                  {/* Separator */}
                  <span className="mx-3 text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                  
                  {/* Current Page */}
                  <span className="text-gray-600">{texter}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoOpen && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={closeVideoModal}>
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button 
              onClick={closeVideoModal}
              className="absolute -top-12 right-0 text-white text-2xl hover:text-[#AECA2E] transition-colors"
            >
              <FaTimes />
            </button>
            
            {/* YouTube Video Embed */}
            <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-lg">
              <iframe 
                src={`https://www.youtube.com/embed/${videoId || 'dQw4w9WgXcQ'}?autoplay=1`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AboutHero1;