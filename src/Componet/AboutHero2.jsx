import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';
import { motion } from 'framer-motion';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Hero3 = () => {
    const swiperRef = useRef(null);

    // Function to scroll to top
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const features = [
        {
            header: "Easy To Setup And Use",
            text: "We'll customize the right system for your home's needs. If someone forces you to disarm system your Duress PIN.",
            icon: "🏠",
        },
        {
            header: "Reliable Customer Support",
            text: "No drilling or tools needed. If you are not 100% satisfied with our services, just return it for a full refund even pay return shipping.",
            icon: "📞",
        },
        {
            header: "Faster Emergency Dispatch",
            text: "Secret Alerts quietly alert you if someone accesses private areas, without sounding an alarm. Do it right from your phone.",
            icon: "🚨",
        },
        {
            header: "Protection Guarantee",
            text: "If a burglary occurs while our security system is armed, we'll pay up to $2000 of your insurance plan deductible.",
            icon: "🛡️",
        },
    ];

    const Sliders = [
        {
            url: "https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/industry-6-qcs6bco9s67uahtqoot6i4qht3dwkn1x2ug4f6xnk8.webp",
            title: "Commercial Building",
            text: "We understand the complexity of the factors that come into site size to expensive machinery to lift."
        },
        {
            url: "https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/blog-4-qcs6yrti2ka1kpt0xb9j4pyynpy5d515armnwe7iiw.webp",
            title: "Commercial Building",
            text: "We understand the complexity of the factors that come into site size to expensive machinery to lift."
        },
        {
            url: "https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/industry-6-qcs6bco9s67uahtqoot6i4qht3dwkn1x2ug4f6xnk8.webp",
            title: "Commercial Building",
            text: "We understand the complexity of the factors that come into site size to expensive machinery to lift."
        },
        {
            url: "https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/industry-6-qcs6bco9s67uahtqoot6i4qht3dwkn1x2ug4f6xnk8.webp",
            title: "Commercial Building",
            text: "We understand the complexity of the factors that come into site size to expensive machinery to lift."
        },
        {
            url: "https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/blog-4-qcs6yrti2ka1kpt0xb9j4pyynpy5d515armnwe7iiw.webp",
            title: "Commercial Building",
            text: "We understand the complexity of the factors that come into site size to expensive machinery to lift."
        },
    ];

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { 
            opacity: 1, 
            transition: { 
                staggerChildren: 0.1 
            } 
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { 
            y: 0, 
            opacity: 1,
            transition: { duration: 0.5 }
        }
    };

    return (
        <section className="bg-gradient-to-br from-[#050B23] to-[#0a1955] text-white py-16 md:py-24 px-4 md:px-8 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSg0NSkiPjxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjAyKSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwYXR0ZXJuKSIvPjwvc3ZnPg==')] opacity-10"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.h1 
                    className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 md:mb-12 text-center md:text-left"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    From Door And Window Sensors To Mobile Apps And Cameras System, We Help Secure All Business Services!
                </motion.h1>

                <div className="flex flex-col lg:flex-row justify-between items-start gap-8 md:gap-12">
                    {/* Left Side - Text */}
                    <motion.div 
                        className="w-full lg:w-1/3 bg-[#0a1955]/30 backdrop-blur-sm p-6 rounded-xl border border-[#AECA2E]/20"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                    >
                        <motion.p 
                            className="mb-4 text-gray-200 text-base md:text-lg leading-relaxed"
                            variants={itemVariants}
                        >
                            We deliver powerful and insightful security solutions that enable protectors to drive forward.
                            As the leader in security, we customize a home security system to meet your safety needs.
                        </motion.p>
                        <motion.p 
                            className="mb-8 text-gray-200 text-base md:text-lg leading-relaxed"
                            variants={itemVariants}
                        >
                            Ensuring our places of work and leisure are safe shaping the smart businesses of tomorrow.
                        </motion.p>

                        <motion.button 
                            onClick={scrollToTop}
                            className="bg-gradient-to-r cursor-pointer from-[#AECA2E] to-[#a0b829] text-[#050B23] font-bold py-3 px-6 rounded-lg hover:opacity-90 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl w-full md:w-auto flex items-center justify-center"
                            variants={itemVariants}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Awards & Milestones →
                        </motion.button>
                    </motion.div>

                    {/* Right Side - Features + Slider */}
                    <motion.div 
                        className="w-full lg:w-2/3"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        {/* Features Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                            {features.map((feature, index) => (
                                <motion.div 
                                    key={index}
                                    className="bg-[#0a1955]/30 backdrop-blur-sm p-5 rounded-xl border border-[#AECA2E]/20 hover:border-[#AECA2E]/40 transition-all duration-300 flex items-start gap-4"
                                    variants={itemVariants}
                                >
                                    <div className="text-3xl">{feature.icon}</div>
                                    <div>
                                        <h3 className="font-bold text-lg md:text-xl mb-2">{feature.header}</h3>
                                        <p className="text-gray-300 text-sm md:text-base">{feature.text}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Swiper Slider */}
                        <div className="relative">
                            <Swiper
                                modules={[Pagination, Autoplay, Navigation]}
                                spaceBetween={20}
                                slidesPerView={1}
                                breakpoints={{
                                    640: { slidesPerView: 1 },
                                    768: { slidesPerView: 2 },
                                    1024: { slidesPerView: 3 },
                                }}
                                loop={true}
                                pagination={{ clickable: true, dynamicBullets: true }}
                                autoplay={{ delay: 3000, disableOnInteraction: false }}
                                navigation={{
                                    prevEl: '.swiper-button-prev',
                                    nextEl: '.swiper-button-next',
                                }}
                                onSwiper={(swiper) => { swiperRef.current = swiper; }}
                                className="pb-12"
                            >
                                {Sliders.map((slider, index) => (
                                    <SwiperSlide key={index}>
                                        <div className="relative group overflow-hidden rounded-xl shadow-lg h-64 md:h-80">
                                            <img 
                                                src={slider.url} 
                                                alt={slider.title} 
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                            />
                                            <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6 bg-gradient-to-t from-black/90 via-black/60 to-transparent transition-all duration-300">
                                                <h3 className="text-lg md:text-xl font-bold mb-2">{slider.title}</h3>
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

                            {/* Custom Navigation */}
                            <div className="swiper-button-prev absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="swiper-button-next absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>

                        {/* Bottom Section */}
                        <motion.div 
                            className="mt-10 md:mt-16 bg-[#0a1955]/30 backdrop-blur-sm p-6 rounded-xl border border-[#AECA2E]/20"
                            variants={itemVariants}
                        >
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                <div className="w-full md:w-2/3">
                                    <p className="text-gray-200 text-sm md:text-base leading-relaxed mb-6">
                                        For the Security and IT directors ensuring our places of work and leisure are safe.
                                        For the Chief Officers shaping the smart businesses of tomorrow. We deliver powerful
                                        insightful security solutions that enable protectors to drive forward. As the leader in home security,
                                        we can help you customize a home security system to meet your safety needs.
                                    </p>
                                    <div className="flex flex-wrap gap-4">
                                        <button 
                                            onClick={scrollToTop}
                                            className="bg-gradient-to-r cursor-pointer from-[#17408B] to-[#1a3a7c] text-white font-semibold px-6 py-3 rounded-lg flex items-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                                        >
                                            Products And Solutions
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                            </svg>
                                        </button>
                                        <button 
                                            onClick={scrollToTop}
                                            className="bg-transparent cursor-pointer border-2 border-[#AECA2E] text-[#AECA2E] font-semibold px-6 py-3 rounded-lg hover:bg-[#AECA2E] hover:text-[#050B23] transition-all duration-300 transform hover:-translate-y-1"
                                        >
                                            Schedule A Visit
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero3;