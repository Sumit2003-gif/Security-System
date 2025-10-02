import React from 'react';
import { FaChevronRight, FaQuoteLeft, FaStar, FaCheck } from 'react-icons/fa'; // ✅ Added FaCheck
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Link } from 'react-router-dom';
import Servicepart from '../Componet/Servicepart';
import Hero3 from '../Componet/Hero3';
import Hero6 from '../Componet/Hero6';
import TestimonialSection from '../Componet/Testimonial (1)';

// Slide hero content
const slide = {
  bg: "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80')",
  heading: 'Unique & Powerful Security Solutions',
  desc:
    'Not only will this reduce the probability of crime happening on your property, it will reduce or eliminate any liability that falls on you if you can show you have solid, well-designed commercial building security systems in place.',
  btn1: { text: 'Explore Our Services', link: '/services' },
  btn2: { text: 'More About Us!', link: '/about' },
};

const testimonials = [
  {
    image: '/avatars/client1.jpg',
    name: 'Bran John',
    company: 'Datasoft Inc',
    rating: 5,
    message:
      'The Technician that came to my home today was absolutely fantastic! Courteous, thoughtful, and professional. I thank him for showing me what new cameras can do!',
  },
  {
    image: '/avatars/client2.jpg',
    name: 'Sarah Miles',
    company: 'VisionTech',
    rating: 5,
    message:
      'Super professional team! Installation was fast and the interface is user-friendly. I feel much safer now.',
  },
  {
    image: '/avatars/client3.jpg',
    name: 'David Lee',
    company: 'SafeNet Co.',
    rating: 4,
    message:
      'Everything was smooth from booking to setup. The technician answered all my questions with patience.',
  },
  {
    image: '/avatars/client4.jpg',
    name: 'Emma Watson',
    company: 'SecureHome',
    rating: 5,
    message:
      'I love how I can monitor everything remotely. Game changer for home security!',
  },
];

// Feature lists
const data = [
  'Live View from Anywhere',
  'High-Definition Recordings',
  'Cloud Storage Options',
  'Smart Motion Alerts',
];

const features = [
  'Remote Access',
  '24/7 Monitoring',
  'Smart Alerts',
  'AI Threat Detection',
  'Remote Access',
  '24/7 Monitoring',
  'Smart Alerts',
  'AI Threat Detection',
  'Remote Access',
  '24/7 Monitoring',
  'Smart Alerts',
  'AI Threat Detection',
];

const Services = () => {
  return (
    <div className='overflow-hidden'>
      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex items-center justify-center">
        <div
          className="w-full min-h-screen flex flex-col bg-cover bg-center relative"
          style={{ backgroundImage: slide.bg }}
        >
          <div className="absolute inset-0 bg-black/60 z-0"></div>

          <div className="relative z-10 flex flex-col items-start justify-center px-6 md:px-16 py-24 max-w-5xl mx-auto space-y-8">
            <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-md">
              {slide.heading}
            </h1>
            <p className="text-white text-lg md:text-xl font-medium drop-shadow-md max-w-2xl">
              {slide.desc}
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link
                to={slide.btn1.link}
                className="bg-[#AECA2E] hover:bg-[#cbe752] text-[#0e2235] font-bold px-6 py-3 rounded transition-all text-base md:text-lg flex items-center gap-2 shadow-md"
              >
                {slide.btn1.text} <FaChevronRight />
              </Link>
              <Link
                to={slide.btn2.link}
                className="bg-white hover:bg-[#AECA2E] text-[#0e2235] font-bold px-6 py-3 rounded transition-all text-base md:text-lg shadow-md"
              >
                {slide.btn2.text}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Cards Section */}
      <Servicepart />

      {/* Mid Description Section */}
      <Hero3 />

      {/* Video Security Info Section */}
      <div className="py-20 bg-white">
        <div className="flex flex-col lg:flex-row items-start px-[5%] gap-12">
          <h1 className="text-4xl lg:text-5xl text-[#04122b] font-bold leading-tight lg:w-1/2">
            Keep An Eye On Everything With Our Video Security!
          </h1>

          <div className="lg:w-1/2">
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              For the Chief Officers shaping the smart businesses of tomorrow. We deliver powerful insightful security solutions that enable protectors to drive forward. As the leader in home security, not only will this reduce the probability of crime happening on your property, but it will also reduce or eliminate any liability that falls on you if you can show you have solid, well-designed commercial building security systems in place.
            </p>

            {data.map((item, index) => (
              <div key={index} className="flex items-center gap-3 mt-4">
                <div className="w-6 h-6 bg-[#AECA2E] text-white rounded-full flex items-center justify-center text-sm">
                  <FaCheck />
                </div>
                <span className="text-gray-700 font-medium text-base">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Feature Grid Section */}
      <div className="py-16 px-6 bg-gray-100">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-6 bg-white rounded-md shadow hover:shadow-lg transition-transform transform hover:scale-105"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#001841] text-white rounded-full flex items-center justify-center">
                  <FaCheck className="text-xl group-hover:text-[#AECA2E]" />
                </div>
                <span className="text-gray-800 text-lg font-semibold group-hover:text-[#AECA2E]">
                  {feature}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Footer Section */}
      <div className="py-16 bg-[#F9FAFB] flex justify-center items-center">
        <div className="text-center max-w-3xl px-4">
          <p className="text-lg text-gray-800 font-medium mb-6">
            Don’t worry about anything, our security experts will install your new system, activate it, and show you how to use it.
          </p>
          <Link
            to="/contact"
            className="inline-block mt-4 bg-[#AECA2E] text-[#0e2235] font-bold px-6 py-3 rounded hover:bg-[#cbe752] transition"
          >
            Contact Us Now
          </Link>
        </div>
      </div>

      <Hero6 />

      {/* Testimonials Section */}
      <TestimonialSection/>
    </div>
  );
};

export default Services;
