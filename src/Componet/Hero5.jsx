import React from 'react';
import InfoCard1 from './InfoCard1';
import { FaPhoneVolume, FaArrowRight } from "react-icons/fa";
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
    <div className="relative bg-cover bg-center bg-no-repeat py-20 sm:py-24 px-4 sm:px-6 md:px-8 lg:px-[10%] min-h-screen flex items-center" style={{ backgroundImage: "url('/path-to-your-image.png')" }}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1C39]/95 to-[#0B1C39]/85 z-0"></div>

      <div className="relative z-10 text-white w-full">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-20">
          <motion.div
            variants={fadeLeftVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Explore Our Case Studies & <br className="hidden md:block" /> Latest Success Stories.
            </h1>
            <div className="h-1 w-20 bg-[#AECA2E] mb-6"></div>
          </motion.div>

          <motion.div
            variants={fadeRightVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-gray-200 text-base md:text-lg leading-relaxed"
          >
            <p className="mb-6">
              For the Security and IT directors ensuring our places of work and leisure are safe.
              For the Chief Technology Officers shaping the smart businesses of tomorrow. We always
              understand that in a complex world, it is not enough to solve the challenges of today,
              we need to be ready for the opportunities of tomorrow.
            </p>

            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <motion.button
              onClick={() => window.scrollTo({top:0,behavior:'smooth'})}
                variants={fadeUpVariant}

                className="bg-[#AECA2E] hover:bg-[#c4e03a] cursor-pointer text-[#0B1C39] font-bold px-6 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 w-full md:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore All Cases <FaArrowRight />
              </motion.button>

              <motion.div 
                className="flex items-center gap-4"
                variants={fadeUpVariant}
              >
                <div className="relative">
                  <img
                    src="https://images.pexels.com/photos/834863/pexels-photo-834863.jpeg"
                    alt="phone icon"
                    className="rounded-full w-14 h-14 object-cover border-2 border-white/30"
                  />
                  <div className="absolute -right-2 -bottom-2 w-10 h-10 rounded-full flex justify-center items-center bg-[#AECA2E] shadow-lg">
                    <FaPhoneVolume className="text-white text-sm" />
                  </div>
                </div>
                <div>
                  <p className="font-bold text-white text-lg">010612445741</p>
                  <p className="text-gray-300 text-sm">Call 24HR / 7Days</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Info Cards */}
        <motion.div
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[1, 2, 3].map((_, index) => (
            <motion.div 
              key={index} 
              variants={fadeUpVariant} 
              className="transform transition-all duration-300 hover:-translate-y-2"
            >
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