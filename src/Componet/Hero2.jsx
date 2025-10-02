import React from "react";
import { FaCheck, FaChevronRight } from "react-icons/fa";

const Hero2 = () => {
  const data = [
    "Live Stream From Any Mobile and Lifetime Rate Lock Guarantee",
    "Alerts, Schedules, Automations and All Smart Home Controls",
    "Professional Grade Protection and Alarm Monitoring 24/7",
  ];

  return (
    <section className="w-full bg-gradient-to-br from-gray-50 to-gray-100 py-12 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10 lg:gap-16 px-4 md:px-6">
        
        {/* Left: Text Content */}
        <div className="flex-1 w-full">
          <div className="mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#001841] mb-6 leading-tight">
              Providing Best Practices<br />
              For Security Protocols &<br />
              <span className="text-[#17408B]">Standard Procedures!</span>
            </h1>
            
            <div className="space-y-5">
              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                Helping families live intelligently means we’re always working to bring our customers the latest technology. 
                As one of the premier providers of smart home technology, we are recognized throughout the industry for our 
                products, innovation & customer satisfaction.
              </p>

              <h2 className="text-[#001841] text-lg md:text-xl font-bold">
                Don’t worry about anything, our security experts will install your new system, activate it, and show you how to use it.
              </h2>
            </div>
          </div>

          {/* Bullet Points */}
          <div className="space-y-4 mb-8 md:mb-10">
            {data.map((item, index) => (
              <div key={index} className="flex items-start gap-3 group">
                <div className="mt-1 w-8 h-8 bg-[#AECA2E] rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                  <FaCheck className="text-white text-sm" />
                </div>
                <span className="text-gray-600 font-medium text-base md:text-lg leading-tight group-hover:text-[#17408B] transition-colors duration-300">{item}</span>
              </div>
            ))}
          </div>

          {/* Button + Author */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-8 md:mt-10">
            <a
              href="#"
              className="bg-[#17408B] hover:bg-[#AECA2E] text-white hover:text-[#17408B] font-bold px-6 md:px-8 py-3 md:py-4 rounded-lg transition-all duration-300 text-lg flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              How do I start? <FaChevronRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <div className="flex items-center gap-4 p-3 bg-white rounded-lg shadow-sm">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-[#17408B] font-bold">MB</span>
              </div>
              <div>
                <div className="font-bold text-[#001841] text-lg">Michael Brian</div>
                <div className="text-[#17408B] text-sm">The Founder</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Image + Card */}
        <div className="flex-1 flex justify-center items-center relative">
          {/* Main Image */}
          <div className="relative w-full max-w-md lg:max-w-xl">
            <img
              src="https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/slider-1-qd4qf76v06t2b5hzovwgmv193d2ur2b1ylnk5te132.webp"
              alt="Security"
              className="rounded-2xl shadow-xl w-full h-auto object-cover transform transition-transform duration-500 hover:scale-[1.02]"
            />

            {/* Floating Card */}
            <div className="absolute -bottom-6 md:-bottom-10 left-4 md:left-8 bg-white shadow-2xl w-64 md:w-72 p-5 md:p-6 rounded-xl border border-gray-200 transform transition-all duration-300 hover:shadow-3xl hover:-translate-y-1">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-[#AECA2E] rounded-full flex items-center justify-center">
                <FaCheck className="text-white text-sm" />
              </div>
              <p className="text-[#17408B] font-bold text-lg md:text-xl italic text-center bg-gradient-to-r from-[#AECA2E]/10 to-[#17408B]/10 p-4 rounded-lg">
                Delivering Powerful &<br />
                Security Solutions That<br />
                Meets Your Needs!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero2;