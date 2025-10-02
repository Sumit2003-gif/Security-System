import React from 'react';
import Form from './Form';
import { motion } from 'framer-motion';
import { FaProjectDiagram, FaUsers, FaArrowRight, FaChartLine, FaShieldAlt } from "react-icons/fa";

const useCountUp = (end, duration) => {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    let start = 0;
    const increment = end / (duration / 50);
    const interval = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(interval);
      } else {
        setCount(Math.floor(start));
      }
    }, 50);
    return () => clearInterval(interval);
  }, [end, duration]);

  return count;
};

const Hero6 = () => {
  const projectsCount = useCountUp(6154, 2000);
  const employeesCount = useCountUp(112, 2000);

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
  };

  const fadeRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7 } }
  };

  const fadeLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7 } }
  };

  return (
    <div className="bg-gradient-to-br from-[#AFCA32] to-[#8fa529] min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-12 pt-[8%] text-white font-sans relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 relative z-10">
        
        {/* Left Side */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col justify-between"
        >
          <div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <FaShieldAlt className="text-white text-xl" />
              </div>
              <span className="text-sm font-semibold uppercase tracking-wider">Security Solutions</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6 tracking-tight"
            >
              Providing Best Security Protocols & Standardizing Practices for Procedures
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              className="text-base md:text-lg mb-10 mt-2 font-medium max-w-2xl leading-relaxed tracking-wide"
            >
              Whether you're home or away, we make smart simple, have a remote access and control everything from lights, locks, and thermostats.
            </motion.p>

            <motion.div

              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-10"
            >
              <button
              onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}
              className="bg-white text-[#0B1C39] px-6 py-3 cursor-pointer rounded-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center gap-2 w-full sm:w-auto justify-center">
                Our Products <FaArrowRight />
              </button>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-300 cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h4l3 9 4-18 3 9h4" />
                  </svg>
                </div>
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-300 cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-3.866 0-7 3.134-7 7v5h14v-5c0-3.866-3.134-7-7-7z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8V4m0 0L8 8m4-4l4 4" />
                  </svg>
                </div>
              </div>
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              className="text-base md:text-lg max-w-2xl mb-8 font-medium mt-6 leading-relaxed tracking-wide"
            >
              Our security camera system installation department is just passionate about providing the best security system services and solutions.
            </motion.p>

            {/* Count Up Stats */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              className="border-t border-white/30 pt-8 flex flex-col sm:flex-row gap-12 max-w-2xl"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <FaProjectDiagram className="text-white/80 text-2xl" />
                  <span className="text-4xl md:text-5xl font-extrabold leading-none block">{projectsCount.toLocaleString()}+</span>
                </div>
                <p className="font-bold text-lg md:text-xl mb-2 leading-snug">
                  Projects And Systems<br />Completed
                </p>
                <p className="text-sm md:text-base max-w-md leading-relaxed tracking-wide">
                  Ensure the valuable assets and environments that help you serve your customers and progress.
                </p>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <FaUsers className="text-white/80 text-2xl" />
                  <span className="text-4xl md:text-5xl font-extrabold leading-none block">{employeesCount.toLocaleString()}+</span>
                </div>
                <p className="font-bold text-lg md:text-xl mb-2 leading-snug">
                  Qualified Employees<br /> & Workers
                </p>
                <p className="text-sm md:text-base max-w-md leading-relaxed tracking-wide">
                  Keep your business connected your employees protected while you serve your customers.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Side - Form */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-white text-[#0B1C39] p-6 sm:p-8 md:p-10 rounded-2xl shadow-2xl"
        >
          <div className="mb-6">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Get In Touch</h2>
            <p className="text-gray-600">Fill out the form and we'll get back to you as soon as possible.</p>
          </div>
          <Form />
        </motion.div>
      </div>
    </div>
  );
};

export default Hero6;