import React from 'react';
import Form from './Form';
import { motion } from 'framer-motion';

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
    <div className="bg-[#AFCA32] min-h-screen flex items-center justify-center p-4 sm:p-12 pt-[8%] text-white font-sans">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Side */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col justify-between"
        >
          <div>
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              className="text-3xl md:text-4xl font-bold leading-snug mb-6 tracking-tight"
            >
              Providing Best Security Protocols & Standardizing Practices for Procedures
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              className="text-sm md:text-lg mb-10 mt-2 font-semibold max-w-md leading-relaxed tracking-wide"
            >
              Whether you’re home or away, we make smart simple, have a remote access and control everything from lights, locks, and thermostats.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-10"
            >
              <button className="bg-white text-[#0B1C39] px-6 py-2 rounded font-semibold hover:bg-gray-100 transition w-full sm:w-auto text-center">
                Our Products &rarr;
              </button>

              <div className="flex gap-4 text-white opacity-70">
                {/* Placeholder icons */}
                <div className="w-8 h-8 border-2 border-white rounded flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h4l3 9 4-18 3 9h4" />
                  </svg>
                </div>
                <div className="w-8 h-8 border-2 border-white rounded flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
              className="text-xs md:text-sm max-w-md mb-8 font-semibold mt-6 leading-relaxed tracking-wide"
            >
              Our security camera system installation department is just passionate about providing the best security system services and solutions.
            </motion.p>

            {/* Count Up Stats */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              className="border-t border-white border-opacity-40 pt-8 flex flex-col sm:flex-row gap-12 max-w-md"
            >
              <div className="flex-1">
                <span className="text-5xl font-extrabold leading-none block mb-2">{projectsCount.toLocaleString()}</span>
                <p className="font-bold text-lg mb-2 leading-snug">
                  Projects And Systems<br />Completed in 2020
                </p>
                <p className="text-sm max-w-[14rem] leading-relaxed tracking-wide">
                  Ensure the valuable assets and environments that help you serve your customers and progress.
                </p>
              </div>
              <div className="flex-1">
                <span className="text-5xl font-extrabold leading-none block mb-2">{employeesCount.toLocaleString()}</span>
                <p className="font-bold text-lg mb-2 leading-snug">
                  Qualified Employees<br /> & Workers With Us
                </p>
                <p className="text-sm max-w-[14rem] leading-relaxed tracking-wide">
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
          className="bg-white text-[#0B1C39] p-6 sm:p-8 rounded shadow-lg"
        >
          <Form />
        </motion.div>
      </div>
    </div>
  );
};

export default Hero6;
