// AboutTeam.jsx
import React from 'react';
import TeamCard from '../Componet/TeamCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaStar, FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa';
import AboutHero1 from '../Componet/Aboy1';

const AboutTeam = () => {
  const teamMembers = [
    {
      name: 'Mike Dooley',
      title: 'Chief Executive',
      image:
        'https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/team-1-qcs6x0ubcnv9i907szd2gk12h24crj3y4mfapw9x28.jpg',
    },
    {
      name: 'Sarah Johnson',
      title: 'Operations Manager',
      image:
'https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/team-1-qcs6x0ubcnv9i907szd2gk12h24crj3y4mfapw9x28.jpg',    },
    {
      name: 'David Smith',
      title: 'Security Specialist',
      image:
'https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/team-1-qcs6x0ubcnv9i907szd2gk12h24crj3y4mfapw9x28.jpg',    },
    {
      name: 'Emma Wilson',
      title: 'Support Lead',
      image:
'https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/team-1-qcs6x0ubcnv9i907szd2gk12h24crj3y4mfapw9x28.jpg',    },
  ];

  const testimonials = [
    {
      name: 'John Carter',
      role: 'Business Owner',
      feedback:
        'WiseGuard helped us set up a top-notch security system for our office. Their team is professional, responsive, and truly reliable.',
      image:
        'https://randomuser.me/api/portraits/men/32.jpg',
      rating: 5
    },
    {
      name: 'Lisa Brown',
      role: 'Home Owner',
      feedback:
        'I feel safer at home now thanks to their 24/7 monitoring. The installation process was smooth and easy to understand.',
      image:
        'https://randomuser.me/api/portraits/women/65.jpg',
      rating: 5
    },
    {
      name: 'Mark Davis',
      role: 'Store Manager',
      feedback:
        'The team provided excellent customer service and explained everything clearly. Highly recommended!',
      image:
        'https://randomuser.me/api/portraits/men/45.jpg',
      rating: 4
    },
  ];

  return (
    <div>
      {/* Hero / Intro Section */}
      <AboutHero1
        header="Leadership"
        url="https://demo.farost.net/wiseguard/wp-content/uploads/slider-5-small.webp"
        text="Not only will this reduce the probability of crime happening on your property, it will reduce or eliminate any liability that falls on you if you can show you have solid, well-designed commercial building security systems in place."
        btntext="Awards & Milestones"
        btntext2="Watch Video"
        main="Home"
        texter="Leadership"
      />

      {/* Team Section */}
      <div className="py-16 px-4 sm:px-8 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#AECA2E]/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#050B23]/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#04122b] mb-4">Meet Our Leadership Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our dedicated team of security experts is committed to providing the best protection for your business and home.
            </p>
            <div className="w-24 h-1 bg-[#AECA2E] mx-auto mt-6 rounded-full"></div>
          </motion.div>

          <Swiper
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
            className="pb-12"
          >
            {teamMembers.map((member, index) => (
              <SwiperSlide key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="h-full"
                >
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden h-full flex flex-col transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
                    <div className="relative">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-64 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <div className="flex space-x-3">
                          <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#AECA2E] transition-colors duration-300">
                            <FaLinkedin />
                          </a>
                          <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#AECA2E] transition-colors duration-300">
                            <FaTwitter />
                          </a>
                          <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#AECA2E] transition-colors duration-300">
                            <FaFacebook />
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 flex-grow flex flex-col">
                      <h3 className="text-xl font-bold text-[#04122b] mb-2">{member.name}</h3>
                      <p className="text-[#AECA2E] font-medium mb-4">{member.title}</p>
                      <div className="mt-auto pt-4 border-t border-gray-100">
                        <button className="text-sm font-medium text-[#04122b] hover:text-[#AECA2E] transition-colors duration-300">
                          View Profile →
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-20 bg-gradient-to-br from-[#050B23] to-[#0a1955] text-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSg0NSkiPjxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjAyKSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwYXR0ZXJuKSIvPjwvc3ZnPg==')] opacity-10"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10 px-4 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients about their experience with our security solutions.
            </p>
            <div className="w-24 h-1 bg-[#AECA2E] mx-auto mt-6 rounded-full"></div>
          </motion.div>

          <Swiper
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {testimonials.map((testi, index) => (
              <SwiperSlide key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="h-full"
                >
                  <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl h-full flex flex-col border border-white/10 transform transition-transform duration-300 hover:-translate-y-2 hover:border-[#AECA2E]/30">
                    <div className="flex items-center mb-6">
                      <FaQuoteLeft className="text-[#AECA2E] text-2xl mr-4" />
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <FaStar 
                            key={i} 
                            className={`${i < testi.rating ? 'text-[#AECA2E]' : 'text-gray-500'} mr-1`} 
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-200 italic mb-8 flex-grow">"{testi.feedback}"</p>
                    <div className="flex items-center mt-auto pt-6 border-t border-white/10">
                      <img
                        src={testi.image}
                        alt={testi.name}
                        className="w-14 h-14 rounded-full object-cover mr-4 border-2 border-[#AECA2E]"
                      />
                      <div>
                        <h4 className="font-semibold text-lg">{testi.name}</h4>
                        <p className="text-sm text-gray-300">{testi.role}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default AboutTeam;