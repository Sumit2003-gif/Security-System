import React from "react";
import About from "../Componet/Aboy1";
import PricingSection from "../Componet/PricingCards";
import { motion } from "framer-motion";
import { FaShieldAlt, FaCheckCircle, FaHeadset, FaArrowRight } from "react-icons/fa";

const ProtectedHome = () => {
  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const features = [
    {
      icon: <FaShieldAlt className="text-2xl" />,
      title: "Advanced Protection",
      description: "State-of-the-art security systems for maximum safety"
    },
    {
      icon: <FaCheckCircle className="text-2xl" />,
      title: "Quality Guaranteed",
      description: "All installations backed by our satisfaction guarantee"
    },
    {
      icon: <FaHeadset className="text-2xl" />,
      title: "24/7 Support",
      description: "Our team is always ready to assist you"
    }
  ];

  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen">
      {/* Hero / About Section */}
      <About
        header="Security Packages"
        url="https://demo.farost.net/wiseguard/wp-content/uploads/slider-5-small.webp"
        btntext="Get Started"
        btntext2="Watch Video"
        main="Home"
        texter="Packages & Pricing"
        text="Not only will this reduce the probability of crime happening on your property, it will reduce or eliminate any liability that falls on you if you can show you have solid, well-designed commercial building security systems in place."
      />

      {/* Features Section */}
      <motion.div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div 
          className="text-center mb-16"
          variants={fadeUp}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Why Choose Our Security Packages?
          </h2>
          <div className="h-1 w-24 bg-[#AECA2E] mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We offer comprehensive security solutions tailored to meet your specific needs and budget.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
              variants={fadeUp}
              whileHover={{ y: -10 }}
            >
              <div className="text-[#AECA2E] mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Pricing Section with animation */}
      <div className="bg-white py-16">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div 
            className="text-center mb-12"
            variants={fadeUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Choose Your Security Package
            </h2>
            <div className="h-1 w-24 bg-[#AECA2E] mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Flexible pricing plans designed to meet your security needs and budget.
            </p>
          </motion.div>

          {/* Pricing Cards (Already a component) */}
          <motion.div variants={fadeUp}>
            <PricingSection />
          </motion.div>
        </motion.div>
      </div>

      {/* Call to Action */}
      <motion.div
        className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16 px-6"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#AECA2E] text-blue-900 mb-6"
            variants={fadeUp}
          >
            <FaShieldAlt className="text-2xl" />
          </motion.div>
          
          <motion.h3
            className="text-2xl md:text-3xl font-bold mb-4"
            variants={fadeUp}
          >
            Peace of Mind, Guaranteed
          </motion.h3>
          
          <motion.p
            className="text-blue-100 max-w-2xl mx-auto text-base md:text-lg mb-8"
            variants={fadeUp}
          >
            Don't worry about anything, our security experts will install your new
            system, activate it, and show you how to use it.
          </motion.p>
          
          <motion.div
            className="flex flex-col sm:flex-row justify-center gap-4"
            variants={fadeUp}
          >
            <motion.a
              href="/contacts"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center bg-[#AECA2E] text-blue-900 font-bold px-8 py-3 rounded-lg shadow-lg hover:bg-[#c4e03a] transition-all"
            >
              Contact Us Now <FaArrowRight className="ml-2" />
            </motion.a>
            
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center bg-transparent border-2 border-white text-white font-bold px-8 py-3 rounded-lg hover:bg-white/10 transition-all"
            >
              Learn More
            </motion.a>
          </motion.div>
        </div>
      </motion.div>

      {/* Testimonial Section */}
      <motion.div
        className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-3xl font-bold text-gray-800 mb-12"
            variants={fadeUp}
          >
            What Our Clients Say
          </motion.h2>
          
          <motion.div 
            className="bg-white p-8 rounded-xl shadow-lg"
            variants={fadeUp}
          >
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            
            <p className="text-gray-600 italic text-lg mb-6">
              "The security system installed by this team has given us complete peace of mind. 
              The installation was professional, and the customer service has been exceptional. 
              I highly recommend their services to anyone looking for reliable security solutions."
            </p>
            
            <p className="font-bold text-gray-800">- Sarah Johnson, Business Owner</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProtectedHome;