import React from 'react';
import InfoCard1 from './InfoCard1';
import { FaPhoneVolume } from "react-icons/fa";
import { motion } from 'framer-motion';

const Hero5 = () => {

  // Motion Variants
  const containerVariant = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } }
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const fadeLeftVariant = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
  };

  const fadeRightVariant = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
  };

  return (
    <div
      className="relative bg-cover bg-center bg-no-repeat py-16 sm:py-20 px-4 sm:px-[10%]"
      style={{ backgroundImage: "url('/path-to-your-image.png')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#0B1C39]/80 z-0"></div>

      <div className="relative z-10 text-white">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 mb-10 sm:mb-12">
          <motion.div
            variants={fadeLeftVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 leading-snug sm:leading-tight">
              Explore Our Case Studies & <br /> Latest Success Stories.
            </h1>
          </motion.div>

          <motion.div
            variants={fadeRightVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-gray-200 text-sm sm:text-base leading-relaxed"
          >
            <p className="mb-4">
              For the Security and IT directors ensuring our places of work and leisure are safe.
              For the Chief Technology Officers shaping the smart businesses of tomorrow. We always
              understand that in a complex world, it is not enough to solve the challenges of today,
              we need to be ready for the opportunities of tomorrow.
            </p>

            <motion.div
              className="flex flex-col sm:flex-row sm:items-center gap-4"
              variants={fadeUpVariant}
            >
              <button className="bg-white text-[#0B1C39] font-bold px-6 py-3 rounded-md hover:bg-gray-200 transition w-full sm:w-auto text-center">
                Explore All Cases →
              </button>

              <div className="flex items-center gap-2 mt-2 sm:mt-0">
                <img
                  src="https://images.pexels.com/photos/834863/pexels-photo-834863.jpeg"
                  alt="phone icon"
                  className="rounded-full w-12 h-12 object-cover"
                />
                <div
                  className="relative -left-6 w-10 h-10 border rounded-full flex justify-center items-center bg-[#AECA2E] transition-shadow duration-300
                  hover:shadow-[0_0_10px_3px_rgba(255,255,255,0.8)]"
                >
                  <FaPhoneVolume className="text-white" />
                </div>
                <div className='-ml-6 text-xs sm:text-sm'>
                  <p className="font-bold text-white">010612445741</p>
                  <p className="text-gray-300">Call 24HR / 7Days</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Info Cards */}
        <motion.div
          className='flex flex-col sm:flex-row gap-6 overflow-x-auto sm:overflow-visible'
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[1, 2, 3].map((_, index) => (
            <motion.div key={index} variants={fadeUpVariant} className="flex-1 min-w-[280px] sm:min-w-0">
              <InfoCard1
                image="https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/service-3-qcs6je6k956ty4qmiwtucxzjh3ykcw9sefdipmeicu.webp"
                label="Detection, Fire Alarms"
                title="Getting The Right Fire Alarm Detection System Online"
                description="The systems feature manual call and sounder devices wirelessly linked to main panel. Whilst wireless systems are more expensive than hard wired standard versions, they negate the"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Hero5;
