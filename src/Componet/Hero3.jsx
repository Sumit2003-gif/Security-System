import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Hero3 = () => {
  const swiperRef = useRef(null);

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
    <section className="bg-[#050B23] text-white py-16 px-8">
      <div className="max-w-[1200px] mx-auto">
        <motion.h1
          className="text-4xl font-bold mb-6 text-justify w-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          From Door And Window Sensors To Mobile Apps And Cameras System, We Help Secure All Business Services!
        </motion.h1>

        <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-[9%]">

          {/* Left Side - Text */}
          <motion.div
            className="w-full md:w-1/4 text-justify p-6 flex flex-col justify-center"
            variants={leftVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="mb-4 max-w-lg text-sm">
              We deliver powerful and insightful security solutions that enable protectors to drive forward.
              As the leader in security, we customize a home security system to meet your safety needs.
            </p>
            <p className="mb-6 max-w-lg text-sm">
              Ensuring our places of work and leisure are safe shaping the smart businesses of tomorrow.
            </p>
            <button className="bg-white text-[#1C2A5E] font-bold py-3 px-6 mb-8 hover:bg-gray-200 transition">
              Awards & Milestones →
            </button>
          </motion.div>

          {/* Right Side - Features + Slider */}
          <motion.div
            className="flex-1 grid grid-cols-2 gap-8 p-6"
            variants={rightVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-[15%] border-b border-gray-600 pb-[3%]"
                custom={index}
                variants={featureVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="text-4xl text-[#AECA2E]">{feature.icon}</div>
                <div>
                  <h2 className="font-bold text-xl mb-2">{feature.header}</h2>
                  <p className='text-justify'>{feature.text}</p>
                </div>
              </motion.div>
            ))}

            {/* Swiper Slider */}
            <div className="col-span-2">
              <Swiper
                modules={[Pagination, Autoplay]}
                spaceBetween={20}
                slidesPerView={2}
                loop={true}
                pagination={{ clickable: true }}
                autoplay={{ delay: 3000 }}
                onSwiper={(swiper) => { swiperRef.current = swiper; }}
              >
                {Sliders.map((slider, index) => (
                  <SwiperSlide key={index}>
                    <div className="relative group overflow-hidden">
                      <img src={slider.url} alt={slider.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-all duration-300">
                        <h1 className="text-lg font-bold">{slider.title}</h1>
                        <p className="text-sm w-[70%] opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-40 transition-all duration-300">
                          {slider.text}
                        </p>
                      </div>
                      <div className="absolute right-0 bottom-0 text-white bg-[#AECA2E] text-center size-[60px] cursor-pointer group-hover:bg-white group-hover:text-[#AECA2E] transition flex justify-center items-center text-4xl">
                        +
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Bottom contact section */}
              <motion.div
                className="flex flex-col md:flex-row justify-between items-start gap-4 mt-[7%]"
                variants={bottomVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {/* Left text */}
                <div className='grid gap-[20%]'>
                  <p className="text-white text-justify leading-relaxed font-semibold border-2 w-[70%] text-[80%]">
                    For the Security and IT directors ensuring our places of work and leisure are safe.
                    For the Chief Officers shaping the smart businesses of tomorrow. We deliver powerful
                    insightful security solutions that enable protectors to drive forward. As the leader in home security,
                    we can help you customize a home security system to meet your safety needs.
                  </p>
                  <div className='flex gap-4 flex-wrap'>
                    <button className="bg-white text-blue-700 font-semibold px-6 py-3 flex items-center gap-2 shadow hover:bg-gray-100 transition">
                      Products And Solutions
                      <span className="text-lg">→</span>
                    </button>
                    <button className="border-2 border-lime-400 text-lime-400 font-semibold px-6 py-3 hover:bg-lime-400 hover:text-white transition">
                      Schedule A Visit
                    </button>
                  </div>
                </div>

                {/* Right navigation buttons */}
                <div className="flex gap-4 mt-4 md:mt-0">
                  <button onClick={() => swiperRef.current?.slidePrev()} className="w-10 h-10 border-b-2 border-l-2 rotate-45 hover:border-blue-900 transition"></button>
                  <button onClick={() => swiperRef.current?.slideNext()} className="w-10 h-10 border-r-2 border-t-2 rotate-45 hover:border-blue-900 transition"></button>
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
