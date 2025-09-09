import React from "react";
import { FaCheck, FaChevronRight } from "react-icons/fa";

const Hero2 = () => {
  const data = [
    "Live Stream From Any Mobile and Lifetime Rate Lock Guarantee",
    "Alerts, Schedules, Automations and All Smart Home Controls",
    "Professional Grade Protection and Alarm Monitoring 24/7",
  ];

  return (
    <section className="w-full bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 px-6">
        
        {/* Left: Text Content */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#001841] mb-8 leading-tight">
            Providing Best Practices<br />
            For Security Protocols &<br />
            Standard Procedures!
          </h1>
        <div className=" ml-[10%]">
          <p className="text-gray-500 text-lg mb-6">
            Helping families live intelligently means we’re always working to bring our customers the latest technology. 
            As one of the premier providers of smart home technology, we are recognized throughout the industry for our 
            products, innovation & customer satisfaction.
          </p>

          <h2 className="text-[#001841] text-lg font-bold mb-6">
            Don’t worry about anything, our security experts will install your new system, activate it, and show you how to use it.
          </h2>

          {/* Bullet Points */}
          <div className="space-y-4 mb-8">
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
          <div className="flex items-center gap-6 mt-8">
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
</div>
        {/* Right: Image + Card */}
        <div className="flex-1 relative flex justify-center items-center">
          {/* Main Image */}
          <img
            src="https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/slider-1-qd4qf76v06t2b5hzovwgmv193d2ur2b1ylnk5te132.webp"
            alt="Security"
            className="rounded-lg shadow-lg w-full max-w-md object-cover"
          />

          {/* Floating Card */}
          <div className="absolute bottom-[-40px] left-[-40px] bg-white shadow-2xl w-72 p-6 rounded-lg border border-gray-200">
            <p className="text-[#17408B] font-bold text-lg italic text-center bg-gray-100 p-4 rounded">
              Delivering Powerful &<br />
              Security Solutions That<br />
              Meets Your Needs!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero2;
