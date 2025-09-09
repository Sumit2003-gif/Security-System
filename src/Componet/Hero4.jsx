import React from 'react';
import { FaBuilding } from "react-icons/fa";
import InfoCard from './InforCard';
import { motion } from 'framer-motion';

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
    <div className="bg-gray-100 py-12 px-6 sm:px-[10%]">

      {/* Section Header */}
      <motion.div 
        className="text-center mb-10"
        variants={textVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h3 className="text-[#AECA2E] text-sm sm:text-base font-semibold uppercase mb-2">
          A Trusted Partner For Security Around The Globe
        </h3>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B1C39] leading-tight">
          Protect Your Business With <br />
          Our Unique Solutions
        </h1>
      </motion.div>

      {/* Info Cards */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {[1, 2, 3].map((_, index) => (
          <motion.div key={index} variants={cardVariant}>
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
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom Contact Section */}
      <motion.div
        className='grid justify-center items-center mt-10'
        variants={buttonVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <p className="text-sm text-center sm:text-sm w-full md:w-1/2 font-medium mb-6 max-w-3xl mx-auto">
          Don’t worry about anything — our security experts will install your new system, activate it, and show you how to use it.
          <span className="font-semibold text-[#AECA2E]"> Contact Us Now</span>
        </p>
        <button className="mx-auto bg-[#18336b] border-2 border-white w-full md:w-1/4 text-nowrap hover:bg-[#0c1c3c] transition px-6 py-3 rounded-md font-bold text-[#fff]">
          Explore All Services
        </button>
      </motion.div>
    </div>
  );
};

export default Hero4;
