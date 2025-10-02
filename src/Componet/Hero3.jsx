import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Hero3 = () => {
  const swiperRef = useRef(null);

  // Function to scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const features = [
    { header: "Easy To Setup And Use", text: "We’ll customize the right system for your home’s needs. If someone forces you to disarm system your Duress PIN.", icon: "🏠" },
    { header: "Reliable Customer Support", text: "No drilling or tools needed. If you are not 100% satisfied with our services, just return it for a full refund even pay return shipping.", icon: "📞" },
    { header: "Faster Emergency Dispatch", text: "Secret Alerts quietly alert you if someone accesses private areas, without sounding an alarm. Do it right from your phone.", icon: "🚨" },
    { header: "Protection Guarantee", text: "If a burglary occurs while your our security system is armed, we’ll pay up to $2000 of your insurance plan deductible.", icon: "🛡️" },
  ];

  const Sliders = [
    { url: "https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/industry-6-qcs6bco9s67uahtqoot6i4qht3dwkn1x2ug4f6xnk8.webp", title: "Commercial Building", text: "We understand the complexity of the factors that come into site size to expensive machinery to lift." },
    { url: "https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/blog-4-qcs6yrti2ka1kpt0xb9j4pyynpy5d515armnwe7iiw.webp", title: "Commercial Building", text: "We understand the complexity of the factors that come into site size to expensive machinery to lift." },
    { url: "https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/industry-6-qcs6bco9s67uahtqoot6i4qht3dwkn1x2ug4f6xnk8.webp", title: "Commercial Building", text: "We understand the complexity of the factors that come into site size to expensive machinery to lift." },
  ];

  // Motion Variants
  const leftVariant = { hidden: { x: -100, opacity: 0 }, visible: { x: 0, opacity: 1, transition: { duration: 1 } } };
  const rightVariant = { hidden: { x: 100, opacity: 0 }, visible: { x: 0, opacity: 1, transition: { duration: 1 } } };
  const bottomVariant = { hidden: { y: 50, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 1 } } };
  const featureVariant = { hidden: { x: 50, opacity: 0 }, visible: i => ({ x: 0, opacity: 1, transition: { delay: i * 0.2, duration: 0.6 } }) };

  return (
    <section className="bg-gradient-to-br from-[#050B23] to-[#0a1955] text-white py-12 md:py-16 px-4 md:px-8">
      <div className="max-w-[1200px] mx-auto">
        <motion.h1
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 md:mb-8 text-center md:text-left"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          From Door And Window Sensors To Mobile Apps And Cameras System, We Help Secure All Business Services!
        </motion.h1>

        <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-[5%]">

          {/* Left Side - Text */}
          <motion.div
            className="w-full md:w-2/5 lg:w-1/3 text-justify p-6 flex flex-col justify-center bg-[#0a1955]/30 backdrop-blur-sm rounded-xl border border-[#AECA2E]/20"
            variants={leftVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="mb-4 text-gray-200 text-sm md:text-base leading-relaxed">
              We deliver powerful and insightful security solutions that enable protectors to drive forward.
              As the leader in security, we customize a home security system to meet your safety needs.
            </p>
            <p className="mb-6 text-gray-200 text-sm md:text-base leading-relaxed">
              Ensuring our places of work and leisure are safe shaping the smart businesses of tomorrow.
            </p>
            <button 
              onClick={scrollToTop}
              className="bg-gradient-to-r from-[#AECA2E] to-[#a0b829] text-[#050B23] font-bold py-3 px-6 rounded-lg hover:opacity-90 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl self-start"
            >
              Awards & Milestones →
            </button>
          </motion.div>

          {/* Right Side - Features + Slider */}
          <motion.div
            className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 p-6"
            variants={rightVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-4 p-4 bg-[#0a1955]/30 backdrop-blur-sm rounded-xl border border-[#AECA2E]/20 hover:border-[#AECA2E]/40 transition-all duration-300"
                custom={index}
                variants={featureVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="text-3xl md:text-4xl text-[#AECA2E]">{feature.icon}</div>
                <div>
                  <h2 className="font-bold text-lg md:text-xl mb-2">{feature.header}</h2>
                  <p className='text-gray-300 text-sm md:text-base leading-relaxed'>{feature.text}</p>
                </div>
              </motion.div>
            ))}

            {/* Swiper Slider */}
            <div className="col-span-1 md:col-span-2">
              <Swiper
                modules={[Pagination, Autoplay]}
                spaceBetween={20}
                slidesPerView={1}
                breakpoints={{
                  640: { slidesPerView: 1 },
                  768: { slidesPerView: 2 },
                }}
                loop={true}
                pagination={{ clickable: true, dynamicBullets: true }}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                onSwiper={(swiper) => { swiperRef.current = swiper; }}
                className="pb-10"
              >
                {Sliders.map((slider, index) => (
                  <SwiperSlide key={index}>
                    <div className="relative group overflow-hidden rounded-xl shadow-xl h-64 md:h-80">
                      <img src={slider.url} alt={slider.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6 bg-gradient-to-t from-black/90 via-black/60 to-transparent transition-all duration-300">
                        <h1 className="text-lg md:text-xl font-bold mb-2">{slider.title}</h1>
                        <p className="text-sm md:text-base text-gray-200 w-full opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-40 transition-all duration-500">
                          {slider.text}
                        </p>
                      </div>
                      <div className="absolute right-4 bottom-4 w-12 h-12 bg-[#AECA2E] rounded-full flex items-center justify-center cursor-pointer group-hover:bg-white group-hover:text-[#AECA2E] transition-all duration-300 shadow-lg group-hover:shadow-xl">
                        <span className="text-2xl font-bold">+</span>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Bottom contact section */}
              <motion.div
                className="flex flex-col md:flex-row justify-between items-start gap-6 mt-8 md:mt-12"
                variants={bottomVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {/* Left text */}
                <div className='w-full md:w-2/3'>
                  <p className="text-gray-200 text-sm md:text-base leading-relaxed font-medium mb-6 bg-[#0a1955]/30 backdrop-blur-sm p-4 rounded-xl border border-[#AECA2E]/20">
                    For the Security and IT directors ensuring our places of work and leisure are safe.
                    For the Chief Officers shaping the smart businesses of tomorrow. We deliver powerful
                    insightful security solutions that enable protectors to drive forward. As the leader in home security,
                    we can help you customize a home security system to meet your safety needs.
                  </p>
                  <div className='flex flex-wrap gap-4'>
                    <button 
                      onClick={scrollToTop}
                      className="bg-gradient-to-r from-[#17408B] to-[#1a3a7c] text-white font-semibold px-6 py-3 rounded-lg flex items-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                    >
                      Products And Solutions
                      <span className="text-lg">→</span>
                    </button>
                    <button 
                      onClick={scrollToTop}
                      className="bg-transparent border-2 border-[#AECA2E] text-[#AECA2E] font-semibold px-6 py-3 rounded-lg hover:bg-[#AECA2E] hover:text-[#050B23] transition-all duration-300 transform hover:-translate-y-1"
                    >
                      Schedule A Visit
                    </button>
                  </div>
                </div>

                {/* Right navigation buttons */}
                <div className="flex gap-4 mt-4 md:mt-0">
                  <button 
                    onClick={() => swiperRef.current?.slidePrev()} 
                    className="w-12 h-12 hidden lg:flex items-center justify-center rounded-full border-2 border-[#AECA2E] text-[#AECA2E] hover:bg-[#AECA2E] hover:text-[#050B23] transition-all duration-300"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button 
                    onClick={() => swiperRef.current?.slideNext()} 
                    className="w-12 h-12 hidden lg:flex items-center justify-center rounded-full border-2 border-[#AECA2E] text-[#AECA2E] hover:bg-[#AECA2E] hover:text-[#050B23] transition-all duration-300"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero3;