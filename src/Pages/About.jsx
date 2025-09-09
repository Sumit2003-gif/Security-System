import React from 'react';
import AboutHero from '../Componet/AboutHero';
import AboutHero2 from '../Componet/AboutHero2';
import Aboy1 from '../Componet/Aboy1';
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
      <Aboy1
        header="About Us"
                url="https://demo.farost.net/wiseguard/wp-content/uploads/slider-5-small.webp"

        text="Not only will this reduce the probability of crime happening on your property, it will reduce or eliminate any liability that falls on you if you can show you have solid, well-designed commercial building security systems in place."
        btntext="Protect My Home"
        btnlink="/package"
        btntext2="Watch Video"
        main="Home"
        texter="About Us"
      />
      <AboutHero />
      <AboutHero2 />

      {/* Video Security Section */}
      <motion.div
        className="py-16 px-4 sm:px-[5%] md:px-[10%]"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-10">
          <motion.h1
            className="text-4xl sm:text-5xl font-bold text-[#04122b] leading-tight w-full lg:w-1/2"
            variants={fadeLeft}
          >
            Keep An Eye On Everything With Our Video Security!
          </motion.h1>

          <motion.div className="w-full lg:w-1/2 space-y-4" variants={fadeRight}>
            <p className="text-gray-500 text-base sm:text-lg leading-relaxed">
              For the Chief Officers shaping the smart businesses of tomorrow. We deliver powerful insightful security solutions that enable protectors to drive forward. As the leader in home security, not only will this reduce the probability of crime happening on your property, but it will also reduce or eliminate any liability that falls on you if you can show you have solid, well-designed commercial building security systems in place.
            </p>
            {data.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-[#AECA2E]">
                  <FaCheck className="text-white text-sm" />
                </div>
                <span className="text-gray-500 font-semibold">{item}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Feature List with Zoom Effect */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-[5%] md:px-[10%] mb-16"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="group relative p-6 rounded-lg shadow-md transition-all duration-300 ease-in-out transform bg-gray-200 flex flex-col justify-between h-[120px]"
            whileHover={{ scale: 1.05, backgroundColor: "#AECA2E", color: "#fff" }}
          >
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 p-1 mt-1 bg-[#001841] rounded-full flex items-center justify-center">
                <FaCheck className="text-white" />
              </div>
              <span className="text-gray-700 text-lg font-medium group-hover:text-white">
                {feature}
              </span>
            </div>
            <div className="absolute inset-0 bg-[#AECA2E] opacity-0 group-hover:opacity-20 rounded-lg" style={{ zIndex: -1 }}></div>
          </motion.div>
        ))}
      </motion.div>

      {/* Contact CTA */}
      <motion.div
        className="py-16 flex justify-center bg-gray-50 text-center px-4 sm:px-[5%]"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <p className="text-lg text-gray-700 border-2 w-full sm:w-2/4 p-4 rounded-lg">
          Don’t worry about anything, our security experts will install your new system, activate it, and show you how to use it.
          <Link to="#" className="text-[#AECA2E] font-bold ml-2 transition-all hover:underline">
            Contact Us Now
          </Link>
        </p>
      </motion.div>
    </>
  );
};

export default About;
