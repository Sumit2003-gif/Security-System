import React from "react";
import { motion } from "framer-motion";

const packages = [
  {
    title: "Package One",
    price: "$899",
    rooms: "3 X 3 Rooms",
    popular: false,
    color: "bg-blue-500 text-white",
  },
  {
    title: "Package Two",
    price: "$2,500",
    rooms: "9 X 9 Rooms",
    popular: true,
    color: "bg-white text-teal-600",
  },
  {
    title: "Package Three",
    price: "$5,900",
    rooms: "Full Room",
    popular: false,
    color: "bg-orange-500 text-white",
  },
];

// Motion variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const PricingSection = () => {
  return (
    <section className="py-20 bg-gray-50 text-center">
      {/* Section Title */}
      <motion.h4
        className="text-sm tracking-widest text-teal-600 font-semibold uppercase mb-2"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        Home Security Package
      </motion.h4>

      <motion.h2
        className="text-3xl md:text-4xl font-bold mb-12 text-gray-800"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        Find peace of mind with <br />
        24/7 monitoring
      </motion.h2>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {packages.map((pkg, index) => (
          <motion.div
            key={index}
            className={`relative rounded-2xl border shadow-lg overflow-hidden flex flex-col transition-all duration-300
              ${
                pkg.popular
                  ? "bg-teal-600 text-white border-teal-600 md:scale-105"
                  : "bg-white text-gray-900"
              }`}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
          >
            {/* Popular badge */}
            {pkg.popular && (
              <span className="absolute top-0 right-0 bg-white text-teal-600 px-3 py-1 text-sm font-semibold rounded-bl-xl z-20 shadow">
                Most Popular
              </span>
            )}

            {/* Title Strip */}
            <div className={`w-full py-4 ${pkg.color}`}>
              <h3 className="text-lg font-bold">{pkg.title}</h3>
            </div>

            {/* Card content */}
            <div className="flex-1 p-8 flex flex-col">
              <p className="text-xs uppercase tracking-wide mb-1">Start From</p>
              <p className="text-3xl font-extrabold mb-4">{pkg.price}</p>
              <p className="text-sm mb-4 opacity-80">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
              <ul className="text-sm space-y-2 mb-6 flex-1">
                <li>House Interior 3D</li>
                <li>{pkg.rooms}</li>
                <li>Free Revision</li>
                <li>Moneyback Guarantee</li>
                <li>Good Brand Furniture</li>
              </ul>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className={`mt-auto px-6 py-2 rounded-full font-semibold transition duration-300 shadow ${
                  pkg.popular
                    ? "bg-white text-teal-600 hover:bg-gray-200"
                    : "bg-teal-600 text-white hover:bg-teal-800"
                }`}
              >
                Order Package
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PricingSection;
