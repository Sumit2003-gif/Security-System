import React from "react";
import About from "../Componet/Aboy1";
import PricingSection from "../Componet/PricingCards";
import { motion } from "framer-motion";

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

  return (
    <div className="bg-gray-50">
      {/* Hero / About Section */}
      <About
        header="Packages"
        url="https://demo.farost.net/wiseguard/wp-content/uploads/slider-5-small.webp"
        btntext="How I Do Start"
        btntext2="Watch Video"
        main="Home"
        texter="Packages & Pricing"
        text="Not only will this reduce the probability of crime happening on your property, it will reduce or eliminate any liability that falls on you if you can show you have solid, well-designed commercial building security systems in place."
      />

      {/* Pricing Section with animation */}
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8"
          variants={fadeUp}
        >
          Choose Your Security Package
        </motion.h2>

        {/* Pricing Cards (Already a component) */}
        <motion.div variants={fadeUp}>
          <PricingSection />
        </motion.div>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        className="bg-blue-900 text-white py-12 px-6 text-center"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h3
          className="text-2xl md:text-3xl font-bold mb-4"
          variants={fadeUp}
        >
          Peace of Mind, Guaranteed
        </motion.h3>
        <motion.p
          className="max-w-2xl mx-auto text-base md:text-lg mb-6"
          variants={fadeUp}
        >
          Don’t worry about anything, our security experts will install your new
          system, activate it, and show you how to use it.
        </motion.p>
        <motion.a
          href="/contacts"
          whileHover={{ scale: 1.05 }}
          className="inline-block bg-[#AECA2E] text-black font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-[#9BCC4A] transition-all"
        >
          Contact Us Now
        </motion.a>
      </motion.div>
    </div>
  );
};

export default ProtectedHome;
