import React from 'react'
import { FaChevronRight, FaRegBuilding, FaBroadcastTower, FaVideo } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/navigation";

const slides = [
  {
    bg: "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80')",
    heading: "Unique & Powerful Security Solutions",
    desc: "Not only will this reduce the probability of crime happening on your property, it will reduce or eliminate any liability that falls on you if you can show you have solid, well-designed commercial building security systems in place.",
    btn1: { text: "Explore Our Services", link: "/services" },
    btn2: { text: "More About Us!", link: "/about" }
  },
  {
    bg: "url('https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=1500&q=80')",
    heading: "Smart Systems For Safe Future!",
    desc: "Not only will this reduce the probability of crime happening on your property, it will reduce or eliminate any liability that falls on you if you can show you have solid, well-designed commercial building security systems in place.",
    btn1: { text: "Explore Our Services", link: "/services" },
    btn2: { text: "More About Us!", link: "/about" }
  }
];

const services = [
  {
    icon: <FaRegBuilding size={50} />,
    title: "Access Control Installation"
  },
  {
    icon: <FaBroadcastTower size={50} />,
    title: "Intruder Alarm Systems"
  },
  {
    icon: <FaVideo size={50} />,
    title: "CCTV & Video Surveillance"
  }
];

const Hero = () => {
  return (
    <section className="relative w-full min-h-[100vh] flex items-center justify-center">
      <Swiper
        modules={[Navigation]}
        navigation
        loop
        className="w-full h-full"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div
              className="w-full min-h-[100vh] flex flex-col bg-cover bg-center relative"
              style={{ backgroundImage: slide.bg }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-[#0e2235]/70 z-0"></div>
              
              {/* Spacer */}
              <div className="h-12 md:h-20 lg:h-28 flex-shrink-0"></div>
              
              {/* Animated Content */}
              <motion.div
                initial={{ opacity: 0, x: -80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative ml-[5%] z-10 flex flex-col items-start max-w-4xl mx-auto w-full py-8 space-y-6"
              >
                <h1 className="w-full text-white text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight drop-shadow-lg bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                  {slide.heading}
                </h1>
                <p className="text-white text-base md:text-lg lg:text-xl font-medium drop-shadow-lg bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                  {slide.desc}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-2">
                  <a
                    href={slide.btn1.link}
                    className="bg-[#AECA2E] hover:bg-gray-50 text-[#0e2235] font-bold px-6 sm:px-8 py-3 sm:py-4 rounded transition-all text-base sm:text-lg flex items-center gap-2 shadow"
                  >
                    {slide.btn1.text} <FaChevronRight />
                  </a>
                  <a
                    href={slide.btn2.link}
                    className="bg-white hover:bg-[#AECA2E] text-[#0e2235] font-bold px-6 sm:px-8 py-3 sm:py-4 rounded transition-all text-base sm:text-lg shadow"
                  >
                    {slide.btn2.text}
                  </a>
                </div>
              </motion.div>

              {/* Bottom Services */}
              <div className="relative z-10  w-full pt-[10%] bg-gradient-to-t from-[#0e2235]/80 via-transparent to-transparent">
                <div className="flex flex-col md:flex-row items-center justify-between px-[2%] gap-y-10 gap-x-12">
                  
                  {/* Services */}
                  <div className="flex gap-6 flex-wrap justify-center md:justify-start">
                    {services.map((service) => (
                      <motion.div
                        key={service.title}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="bg-white/20 hover:bg-[#AECA2E] backdrop-blur-md rounded-lg p-6 sm:p-8 flex flex-col items-center w-44 sm:w-56 h-40 sm:h-48 shadow-lg border border-white"
                      >
                        <div className="text-white mb-4">{service.icon}</div>
                        <h3 className="text-base sm:text-lg text-white font-bold text-center">
                          {service.title}
                        </h3>
                      </motion.div>
                    ))}
                  </div>

                  {/* Play Button */}
                  <motion.div
                    initial={{ opacity: 0, x: 80 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="flex items-center gap-6 sm:gap-8 text-white max-w-md mt-8 md:mt-0"
                  >
                    <div className="relative flex items-center justify-center">
                      <span className="absolute w-24 sm:w-32 h-24 sm:h-32 rounded-full bg-white/20 animate-pulse"></span>
                      <span className="absolute w-16 sm:w-24 h-16 sm:h-24 rounded-full bg-white/40"></span>
                      <span className="w-12 sm:w-16 h-12 sm:h-16 rounded-full bg-white flex items-center justify-center z-10">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#17408B">
                          <polygon points="9.5,7.5 16.5,12 9.5,16.5" />
                        </svg>
                      </span>
                    </div>
                    <p className="text-sm sm:text-base font-bold leading-snug">
                      Providing Value To Our Clients<br />
                      Through Ongoing Product & Innovation.
                    </p>
                  </motion.div>

                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero;
