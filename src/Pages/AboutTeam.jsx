// AboutTeam.jsx
import React from 'react';
import Aboy1 from '../Componet/Aboy1';
import TeamCard from '../Componet/TeamCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { motion } from 'framer-motion';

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
    },
    {
      name: 'Lisa Brown',
      role: 'Home Owner',
      feedback:
        'I feel safer at home now thanks to their 24/7 monitoring. The installation process was smooth and easy to understand.',
      image:
        'https://randomuser.me/api/portraits/women/65.jpg',
    },
    {
      name: 'Mark Davis',
      role: 'Store Manager',
      feedback:
        'The team provided excellent customer service and explained everything clearly. Highly recommended!',
      image:
        'https://randomuser.me/api/portraits/men/45.jpg',
    },
  ];

  return (
    <div>
      {/* Hero / Intro Section */}
      <Aboy1
        header="About Us"
                url="https://demo.farost.net/wiseguard/wp-content/uploads/slider-5-small.webp"

        text="Not only will this reduce the probability of crime happening on your property, it will reduce or eliminate any liability that falls on you if you can show you have solid, well-designed commercial building security systems in place."
        btntext="Protect My Home"
        btntext2="Watch Video"
        main="Home"
        texter="About Us"
      />

      {/* Team Section */}
      <div className="py-16 px-4 sm:px-8 bg-gray-50">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-12"
        >
          Meet Our Team
        </motion.h2>

        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
        >
          {teamMembers.map((member, index) => (
            <SwiperSlide key={index}>
              <TeamCard
                name={member.name}
                title={member.title}
                image={member.image}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Testimonials Section */}
      <div className="py-20 bg-white">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl md:text-4xl font-bold text-center mb-14"
        >
          What Our Clients Say
        </motion.h2>

        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1280: { slidesPerView: 3 },
          }}
          className="max-w-6xl mx-auto px-6"
        >
          {testimonials.map((testi, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-gray-100 p-8 rounded-2xl shadow-md hover:shadow-xl transition"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testi.image}
                    alt={testi.name}
                    className="w-14 h-14 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-lg">{testi.name}</h4>
                    <p className="text-sm text-gray-600">{testi.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{testi.feedback}"</p>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default AboutTeam;
