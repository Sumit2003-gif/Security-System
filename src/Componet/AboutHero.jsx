import React from 'react';
import { FaCheck, FaChevronRight,FaPlay } from 'react-icons/fa';
import {Link} from 'react-router-dom';

const AboutHero = () => {
  const data = [
    'Live Stream From Any Mobile and Lifetime Guarantee',
    'Alerts, Schedules, Automations, and All Smart Controls',
    'Professional Grade Protection and Monitoring 24/7',
  ];

  return (
    <div className="bg-white py-16 px-6">
      <h1 className="text-4xl md:text-5xl font-extrabold text-[#001841] mb-8 leading-tight">
            Providing Best Practices<br />
            For Security Protocols &<br />
            Standard Procedures!
          </h1>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Left: Text Content */}
         <div className="flex-1 mt-20 ml-5 relative left-5">
          <img
            className="w-full h-[450px] rounded-lg shadow-lg"
            src="https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/banner-7-qcs5zf43pd6i2mpqrw0jymgetwmsg5hqllxqug64o0.webp"
            alt="Security System Installation"
          />
          <Link
      href="#"
      className="absolute right-0 bottom-0 bg-[#A3D500] hover:bg-[#8FBF00] text-white font-bold px-8 py-6 rounded-xs w-1/2 flex items-center justify-between gap-3 transition-all"
    >
      <FaPlay className="text-white text-xl" />
      Watch Video
    </Link>
        </div>
        <div className="relative flex-1 -top-28">
          

          <p className="text-gray-500 text-lg mb-6  w-3/4 mx-auto">
            Helping families live intelligently means we’re always working to bring our customers the latest technology. 
            As one of the premier providers of smart home technology, we are recognized throughout the industry for our 
            products, innovation & customer satisfaction.
          </p>

          <h2 className="text-[#001841] text-lg font-bold mb-6 w-3/4 mx-auto">
            Don’t worry about anything, our security experts will install your new system, activate it, and show you how to use it.
          </h2>

          {/* Bullet Points */}
          <div className="space-y-4 mb-8 w-3/4 mx-auto ">
            {data.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#AECA2E] rounded-full flex items-center justify-center">
                  <FaCheck className="text-white text-sm" />
                </div>
                <span className="text-gray-500 font-bold text-base">{item}</span>
              </div>
            ))}
          </div>

          {/* Button + Author */}
          <div className="flex items-center gap-6 mt-8 w-3/4 mx-auto">
            <a
              href="#"
              className="bg-[#17408B] hover:bg-[#AECA2E] text-white hover:text-[#17408B] font-bold px-8 py-4 rounded transition-all text-lg flex items-center gap-2 shadow"
            >
              How do I start? <FaChevronRight />
            </a>
            <div>
              <div className="font-bold text-[#001841] text-lg">Michael Brian</div>
              <div className="text-[#17408B] text-sm">The Founder</div>
            </div>
          </div>
        </div>

        {/* Right: Image Section */}
       
      </div>
    </div>
  );
};

export default AboutHero;
