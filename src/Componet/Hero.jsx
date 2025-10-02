import React, { useState, useEffect } from 'react';
import { FaChevronRight, FaRegBuilding, FaBroadcastTower, FaVideo, FaPlay, FaPause, FaTimes } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import "swiper/css";
import "swiper/css/effect-fade";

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
    icon: <FaRegBuilding className="text-white" />,
    title: "Access Control Installation"
  },
  {
    icon: <FaBroadcastTower className="text-white" />,
    title: "Intruder Alarm Systems"
  },
  {
    icon: <FaVideo className="text-white" />,
    title: "CCTV & Video Surveillance"
  }
];

const Hero = () => {
  const [swiper, setSwiper] = useState(null);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [animationKey, setAnimationKey] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    if (swiper) {
      if (isAutoplay) {
        swiper.autoplay.start();
      } else {
        swiper.autoplay.stop();
      }
    }
  }, [swiper, isAutoplay]);

  const toggleAutoplay = () => {
    setIsAutoplay(!isAutoplay);
  };

  const openVideoModal = () => {
    setIsVideoOpen(true);
    // Pause autoplay when video is opened
    if (swiper) {
      swiper.autoplay.stop();
    }
  };

  const closeVideoModal = () => {
    setIsVideoOpen(false);
    // Resume autoplay if it was enabled
    if (swiper && isAutoplay) {
      swiper.autoplay.start();
    }
  };

  // Reset animations when slide changes
  useEffect(() => {
    setAnimationKey(prev => prev + 1);
  }, [activeIndex]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const headingVariants = {
    hidden: { y: -50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 100
      }
    }
  };

  const descriptionVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 80
      }
    }
  };

  const buttonVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 8,
        stiffness: 120
      }
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.2 }
    }
  };

  const serviceVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 100
      }
    },
    hover: {
      y: -10,
      transition: { duration: 0.3 }
    }
  };

  const playButtonVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 8,
        stiffness: 100,
        delay: 0.5
      }
    },
    hover: {
      scale: 1.1,
      rotate: 5,
      transition: { duration: 0.3 }
    }
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop
        onSwiper={setSwiper}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="w-full h-full"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div
              className="w-full min-h-screen flex flex-col bg-cover bg-center relative"
              style={{ backgroundImage: slide.bg }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#0e2235]/90 to-[#0e2235]/70 z-0"></div>
              
              {/* Progress Bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-white/20 z-20">
                <div 
                  className={`h-full bg-[#AECA2E] transition-all duration-5000 ease-linear ${activeIndex === idx ? 'animate-progress' : ''}`} 
                  style={{ width: activeIndex === idx ? '100%' : '0%' }}
                ></div>
              </div>
              
              {/* Autoplay Toggle */}
              <button 
                onClick={toggleAutoplay}
                className="absolute top-4 right-4 z-20 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-2 rounded-full transition-all duration-300"
                aria-label={isAutoplay ? "Pause autoplay" : "Start autoplay"}
              >
                {isAutoplay ? <FaPause /> : <FaPlay />}
              </button>
              
              {/* Slide Indicator */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
                {slides.map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${i === activeIndex ? 'bg-[#AECA2E] w-6' : 'bg-white/50'}`}
                  ></div>
                ))}
              </div>
              
              {/* Animated Content */}
              <div className="relative z-10 flex-grow flex flex-col justify-center px-4 sm:px-6 md:px-8 lg:px-12 py-16 md:py-20 lg:py-24">
                <div className="max-w-4xl mx-auto w-full">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`content-${animationKey}-${idx}`}
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                    >
                      <motion.h1
                        variants={headingVariants}
                        className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
                      >
                        {slide.heading}
                      </motion.h1>
                      
                      <motion.p
                        variants={descriptionVariants}
                        className="text-white/90 text-base sm:text-lg md:text-xl mb-8 max-w-3xl"
                      >
                        {slide.desc}
                      </motion.p>
                      
                      <motion.div 
                        className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
                        variants={containerVariants}
                      >
                        <motion.a
                          href={slide.btn1.link}
                          variants={buttonVariants}
                          whileHover="hover"
                          className="bg-[#AECA2E] hover:bg-[#c4e03a] text-[#0e2235] font-bold px-6 py-3 sm:px-8 sm:py-4 rounded-lg transition-all duration-300 text-base sm:text-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                        >
                          {slide.btn1.text} <FaChevronRight className="text-sm" />
                        </motion.a>
                        <motion.a
                          href={slide.btn2.link}
                          variants={buttonVariants}
                          whileHover="hover"
                          className="bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3 sm:px-8 sm:py-4 rounded-lg transition-all duration-300 text-base sm:text-lg border border-white/30 hover:border-white/50 backdrop-blur-sm"
                        >
                          {slide.btn2.text}
                        </motion.a>
                      </motion.div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Bottom Services */}
              <div className="relative z-10 w-full bg-gradient-to-t from-[#0e2235] to-transparent pt-12 pb-8 px-4 sm:px-6 md:px-8 lg:px-12">
                <div className="max-w-7xl mx-auto">
                  <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
                    
                    {/* Services */}
                    <div className="flex flex-wrap justify-center gap-4 sm:gap-6 w-full lg:w-auto">
                      <AnimatePresence mode="wait">
                        {services.map((service, index) => (
                          <motion.div
                            key={`service-${animationKey}-${index}`}
                            variants={serviceVariants}
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                            whileHover="hover"
                            transition={{ delay: 0.3 + index * 0.1 }}
                            className="bg-white/10 hover:bg-[#AECA2E]/20 backdrop-blur-md rounded-xl p-5 sm:p-6 flex flex-col items-center w-40 sm:w-48 h-36 sm:h-44 transition-all duration-300 border border-white/10 hover:border-[#AECA2E]/30 shadow-lg"
                          >
                            <div className="text-3xl sm:text-4xl mb-3 text-[#AECA2E]">
                              {service.icon}
                            </div>
                            <h3 className="text-white text-sm sm:text-base font-bold text-center leading-tight">
                              {service.title}
                            </h3>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>

                    {/* Play Button */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`play-${animationKey}`}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="flex items-center gap-6 w-full lg:w-auto justify-center lg:justify-end"
                      >
                        <motion.div
                          variants={playButtonVariants}
                          whileHover="hover"
                          className="relative flex items-center justify-center"
                          onClick={openVideoModal}
                        >
                          <div className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#AECA2E]/20 animate-ping"></div>
                          <div className="absolute w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#AECA2E]/40"></div>
                          <button className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#AECA2E] flex items-center justify-center z-10 hover:bg-[#c4e03a] transition-colors duration-300 shadow-lg cursor-pointer">
                            <FaPlay className="text-[#0e2235] text-sm sm:text-base ml-1" />
                          </button>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.7 }}
                          className="text-white"
                        >
                          <p className="text-sm sm:text-base font-bold leading-snug">
                            Providing Value To Our Clients
                          </p>
                          <p className="text-xs sm:text-sm text-white/80">
                            Through Ongoing Product & Innovation
                          </p>
                        </motion.div>
                      </motion.div>
                    </AnimatePresence>

                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      
      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div 
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeVideoModal}
          >
            <motion.div 
              className="relative w-full max-w-4xl aspect-video"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute -top-12 right-0 text-white text-2xl hover:text-[#AECA2E] transition-colors"
                onClick={closeVideoModal}
              >
                <FaTimes />
              </button>
              <iframe
                className="w-full h-full rounded-lg"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Security Solutions Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <style jsx>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        .animate-progress {
          animation: progress 5s linear forwards;
        }
      `}</style>
    </section>
  );
};

export default Hero;