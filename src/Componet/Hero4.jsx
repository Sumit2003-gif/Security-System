import React from 'react';
import { FaBuilding } from "react-icons/fa";
import InfoCard from './InforCard';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero4 = () => {

  // Motion Variants
  const containerVariant = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } }
  };

  const cardVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const textVariant = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const buttonVariant = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, delay: 1 } }
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#AECA2E]/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#18336b]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-12 md:mb-16"
          variants={textVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="inline-block px-4 py-1 bg-[#AECA2E]/10 rounded-full mb-4">
            <h3 className="text-[#AECA2E] text-sm sm:text-base font-semibold uppercase">
              A Trusted Partner For Security Around The Globe
            </h3>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0B1C39] leading-tight mb-4">
            Protect Your Business With <br />
            <span className="text-[#18336b]">Our Unique Solutions</span>
          </h1>
          <div className="w-24 h-1 bg-[#AECA2E] mx-auto rounded-full"></div>
        </motion.div>

        {/* Info Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[1, 2, 3].map((_, index) => (
            <motion.div 
              key={index} 
              variants={cardVariant}
              className="group"
            >
              <div className="h-full bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-2">
                <InfoCard
                  icon={<FaBuilding className="text-blue-600 text-2xl" />}
                  title="Access Control Installation"
                  description="Access control systems are an essential part of commercial security systems. You can effectively keep your building safe & secure by controlling the movement of people."
                  points={[
                    "Expertly installed by professionals",
                    "Smart home security packages",
                    "Money-back guarantee",
                  ]}
                  buttonText="Read More"
                  image="https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/service-3-qcs6je6k956ty4qmiwtucxzjh3ykcw9sefdipmeicu.webp"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Contact Section */}
        <motion.div
          className='mt-16 md:mt-20 text-center'
          variants={buttonVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="max-w-3xl mx-auto mb-8">
            <p className="text-gray-600 text-center text-base md:text-lg font-medium mb-6 leading-relaxed">
              Don’t worry about anything — our security experts will install your new system, activate it, and show you how to use it.
              <span className="font-semibold text-[#AECA2E]"> Contact Us Now</span>
            </p>
          </div>
          <Link to='/services'>
          <button className="mx-auto cursor-pointer bg-gradient-to-r from-[#18336b] to-[#0c1c3c] hover:from-[#0c1c3c] hover:to-[#18336b] text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center gap-2">
            Explore All Services
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero4;