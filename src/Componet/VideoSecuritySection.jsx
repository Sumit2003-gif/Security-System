import React from 'react';
import { motion } from 'framer-motion';
import { FaCheck } from 'react-icons/fa';
const data = [
    'Live Stream From Any Mobile and Lifetime Guarantee',
    'Alerts, Schedules, Automations, and All Smart Controls',
    'Professional Grade Protection and Monitoring 24/7',
  ];

const VideoSecuritySection = ({ data }) => {
  // Animation variants

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const fadeLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2 } }
  };

  const fadeRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.4 } }
  };

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.1 * i,
        duration: 0.5
      }
    })
  };

  return (
    <motion.section
      className="py-20 px-4 sm:px-[5%] md:px-[10%] bg-gradient-to-br from-gray-50 to-gray-100"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-12 lg:gap-16">
          {/* Heading Section */}
          <div className="w-full lg:w-1/2">
            <motion.div
              className="relative"
              variants={fadeLeft}
            >
              {/* Decorative element */}
              <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-[#AECA2E]/20 blur-xl"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-blue-500/20 blur-xl"></div>
              
              <motion.h1 
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#04122b] leading-tight relative z-10"
              >
                Keep An Eye On Everything With Our <span className="text-[#AECA2E]">Video Security</span>!
              </motion.h1>
              
              {/* Decorative underline */}
              <div className="mt-6 h-1.5 w-24 bg-[#AECA2E] rounded-full"></div>
            </motion.div>
          </div>

          {/* Content Section */}
          <motion.div 
            className="w-full lg:w-1/2 space-y-6 bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
            variants={fadeRight}
          >
            <p className="text-gray-600 text-lg leading-relaxed">
              For the Chief Officers shaping the smart businesses of tomorrow. We deliver powerful insightful security solutions that enable protectors to drive forward. As the leader in home security, not only will this reduce the probability of crime happening on your property, but it will also reduce or eliminate any liability that falls on you if you can show you have solid, well-designed commercial building security systems in place.
            </p>
            
            <div className="space-y-4 pt-2">
              {data.map((item, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-center gap-4 group"
                  custom={index}
                  variants={listItemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ x: 5 }}
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-[#AECA2E] group-hover:bg-green-600 transition-colors duration-300 shadow-md">
                    <FaCheck className="text-white text-lg" />
                  </div>
                  <span className="text-gray-700 font-medium text-lg">{item}</span>
                </motion.div>
              ))}
            </div>
            
            {/* Call to action button */}
            <motion.button
              className="mt-8 bg-[#AECA2E] hover:bg-[#c4e03a] text-[#04122b] font-bold px-6 py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Learn More About Our Security Solutions
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default VideoSecuritySection;