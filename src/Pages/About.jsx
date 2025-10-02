import React from 'react';
import AboutHero from '../Componet/AboutHero';
import AboutHero2 from '../Componet/AboutHero2';
// import AboutHer from '../Componet/Aboy1';
import AboutHero1 from '../Componet/Aboy1'
import { FaCheck } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const About = () => {
  const features = [
    'Alarm Monitoring 24/7',
    'Security Monitoring Equipment',
    'Smart Home Controls',
    'Live Stream From Any Mobile',
    'Lifetime Rate Lock Guarantee',
    'Lifetime Equipment Warranty',
    'Fire Monitor And Detection',
    'Alerts, Schedules & Automations',
    'Easy And Fair Cancellation',
    'Professional Grade Protection',
    'Easy And Fair Cancellation',
    'Professional Grade Protection',
  ];

  const data = [
    'Live Stream From Any Mobile and Lifetime Guarantee',
    'Alerts, Schedules, Automations, and All Smart Controls',
    'Professional Grade Protection and Monitoring 24/7',
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  const fadeLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
  };

  const fadeRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
  };

  return (
    <>
      {/* Hero Section */}
      <AboutHero1
        header="About Us"
        url="https://demo.farost.net/wiseguard/wp-content/uploads/slider-5-small.webp"

        text="Not only will this reduce the probability of crime happening on your property, it will reduce or eliminate any liability that falls on you if you can show you have solid, well-designed commercial building security systems in place."
        btntext="Protect My Home"
        btnlink="/package"
        btntext2="Watch Video"
        main="Home"
        texter="About Us"
        videoId='https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'
      />
      <AboutHero />
      <AboutHero2 />

      {/* Video Security Section */}
      <motion.div
        className="py-16 px-4 sm:px-[5%] md:px-[10%] bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#AECA2E]/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#04122b]/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-10 lg:gap-16">
            <motion.div
              className="w-full lg:w-1/2"
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="relative">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#04122b] leading-tight mb-6">
                  Keep An Eye On Everything With Our Video Security!
                </h1>
                <div className="w-24 h-1 bg-[#AECA2E] rounded-full mb-8"></div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#AECA2E]/20 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#AECA2E]" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v8a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z" />
                    </svg>
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                    24/7 MONITORING
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="w-full lg:w-1/2 space-y-6"
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
                  For the Chief Officers shaping the smart businesses of tomorrow. We deliver powerful insightful security solutions that enable protectors to drive forward. As the leader in home security, not only will this reduce the probability of crime happening on your property, but it will also reduce or eliminate any liability that falls on you if you can show you have solid, well-designed commercial building security systems in place.
                </p>

                <div className="space-y-4">
                  {data.map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-300 group"
                      whileHover={{ x: 5 }}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      viewport={{ once: true }}
                    >
                      <div className="mt-1 w-8 h-8 rounded-full flex items-center justify-center bg-[#AECA2E] transition-transform duration-300 group-hover:scale-110">
                        <FaCheck className="text-white text-sm" />
                      </div>
                      <span className="text-gray-700 font-medium text-base leading-relaxed group-hover:text-[#04122b] transition-colors duration-300">
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

             
            </motion.div>
          </div>
        </div>
      </motion.div>
      {/* Feature List with Zoom Effect */}
      <motion.div
        className="hidden lg:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-[5%] md:px-[10%] mb-16"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="group relative p-6 rounded-xl shadow-lg transition-all duration-300 ease-in-out transform bg-white border border-gray-100 flex flex-col justify-between h-auto overflow-hidden"
            whileHover={{
              scale: 1.03,
              backgroundColor: "#AECA2E",
              color: "#fff",
              y: -5
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-[#AECA2E]/10 rounded-full -mr-8 -mt-8"></div>

            <div className="flex items-start gap-4 z-10">
              <div className="w-10 h-10 bg-[#001841] rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-white">
                <FaCheck className="text-white text-sm group-hover:text-[#001841]" />
              </div>
              <span className="text-gray-800 text-lg font-medium group-hover:text-white transition-colors duration-300">
                {feature}
              </span>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#AECA2E]/90 to-[#a0b829] opacity-0 group-hover:opacity-100 rounded-lg transition-opacity duration-300" style={{ zIndex: -1 }}></div>

            {/* Bottom accent line */}
            <div className="absolute bottom-0 left-0 h-1 bg-[#001841] w-full transition-all duration-300 group-hover:bg-white"></div>
          </motion.div>
        ))}
      </motion.div>
      {/* Contact CTA */}
      <motion.div
        className="py-16 flex justify-center bg-gradient-to-br from-gray-50 to-gray-100 text-center px-4 sm:px-[5%] relative overflow-hidden"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#AECA2E]/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#001841]/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-4">
              Don't worry about anything, our security experts will install your new system, activate it, and show you how to use it.
            </p>
            <Link
              to="#"
              className="inline-flex items-center text-[#AECA2E] font-bold text-lg transition-all duration-300 group"
            >
              Contact Us Now
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>

          {/* Decorative elements */}
          <div className="flex justify-center mt-6 space-x-2">
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                className="w-2 h-2 bg-[#AECA2E] rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: item * 0.3
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>    </>
  );
};

export default About;
