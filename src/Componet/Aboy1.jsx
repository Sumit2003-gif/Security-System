import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const About = ({ header,url, text, btntext,btnlink, btntext2, main, texter }) => {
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
    boxShadow: "0px 4px 15px rgba(0,0,0,0.3)",
    transition: { duration: 0.3 },
  };

  return (
    <div
      style={{
        position: 'relative',
        backgroundImage: `url(${url})` , //"url('')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      className="h-[500px] sm:h-[600px] md:h-[700px] flex items-center justify-center text-gray-50 p-4"
    >
      {/* Bluish transparent overlay */}
      <div className="absolute inset-0 bg-blue-950/60"></div>

      <motion.div
        className="text-center relative z-10 px-4 sm:px-8"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        {/* Floating Header */}
        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 leading-snug"
          variants={floatVariant}
          animate="animate"
        >
          {header}
        </motion.h1>

        {/* Paragraph Fade Up */}
        <motion.p
          className="text-base sm:text-lg md:text-xl mb-6 w-full sm:w-3/4 mx-auto border border-gray-300 p-4 rounded-lg bg-black/20 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.3, duration: 1 } }}
        >
          {text}
        </motion.p>

        {/* Buttons */}
        <div className="space-x-4 mt-4 flex flex-col sm:flex-row justify-center gap-4">
        <Link to={btnlink || "/newpage"}>
          <motion.button
            whileHover={buttonHover}
            className="bg-[#AECA2E] text-white px-8 font-bold py-3 rounded-lg hover:bg-[#9BCC4A] transition-all"
          >
            {btntext}
          </motion.button>
          </Link>

          <motion.button
            whileHover={buttonHover}
            className="bg-white text-blue-950 font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition-all"
          >
            {btntext2}
          </motion.button>
        </div>

        {/* Breadcrumb Fade In */}
        <motion.div
          className="flex justify-center items-center mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.5, duration: 0.8 } }}
        >
          <div className="relative top-50 bg-gray-100 border w-full sm:w-3/4 py-3 rounded-lg shadow-md">
            <div className="text-black font-bold text-sm sm:text-base text-center">
              {/* Home pr Link */}
              <Link to="/" className="hover:text-blue-600 transition">
                {main}
              </Link>
              <span className="mx-2">&gt;</span>
              {/* Current Page (sirf text) */}
              <span className="text-gray-600">{texter}</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default About;
