import React, { useState } from "react";
import {
  FaChevronRight,
  FaPhoneAlt,
  FaArrowRight,
  FaFilePdf,
  FaChartPie,
  FaImage,
  FaBook,
} from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import BlogCard from "./ServiceCard1";
import Hero6 from "./Hero6";

const ServiceOverview = ({
  title = "Overview",
  texter,
  texter1,
  url,
  services = [],
  sliderImages = [],
  chartData = [],
  brochureLinks = [],
  phone = "",
  paragraphs = [],
  caseStudies = [],
  heroSection = false,
}) => {
  const [activeService, setActiveService] = useState(0);

  return (
    <>
      <div className=" overflow-hidden flex flex-col lg:flex-row gap-8 px-4 sm:px-6 lg:px-16 py-12 bg-white">
        {/* Left Side */}
        <div className="w-full lg:w-1/3 space-y-6">
          {/* Services */}
          {services.length > 0 && (
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <FaChartPie className="text-[#AECA2E]" /> Services
              </h2>
              <div className="space-y-2">
                {services.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveService(index)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-left font-medium transition-all duration-300 ${
                      index === activeService
                        ? "bg-[#AECA2E] text-[#0e2235] shadow-md"
                        : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {item}
                    <FaChevronRight
                      className={`transition-transform duration-300 ${
                        index === activeService ? "rotate-90" : ""
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tailored Solutions */}
          <div className="bg-gradient-to-br from-[#AECA2E] to-[#c4e03a] text-white p-6 rounded-xl shadow-lg">
            <h1 className="text-xl font-bold mb-3 flex items-center gap-2">
              <FaBook /> Tailored Solutions
            </h1>
            <p className="text-sm leading-relaxed mb-5 text-white/90">
              We will design, install, and upgrade solutions to meet business
              specific needs and budgets from large.
            </p>
            <button className="bg-white text-[#0e2235] font-semibold px-5 py-2.5 rounded-lg flex items-center gap-2 hover:bg-gray-100 transition-all duration-300 shadow-md w-full">
              Get Started Now <FaArrowRight className="text-sm" />
            </button>
            {phone && (
              <div className="flex items-center gap-3 mt-4 text-lg font-medium">
                <div className="bg-white/20 p-2 rounded-full">
                  <FaPhoneAlt />
                </div>
                <span>{phone}</span>
              </div>
            )}
          </div>

          {/* Download Brochure */}
          {brochureLinks.length > 0 && (
            <div className="bg-white shadow-md rounded-xl p-6 border border-gray-100">
              <h1 className="text-xl font-bold text-[#0e2235] mb-4 flex items-center gap-2">
                <FaFilePdf className="text-red-500" /> Download Brochure
              </h1>
              <div className="space-y-3">
                {brochureLinks.map((item, i) => (
                  <a
                    key={i}
                    href={item.link}
                    download
                    className="flex items-center bg-blue-50 hover:bg-blue-100 text-blue-800 rounded-lg overflow-hidden transition-colors duration-300 group"
                  >
                    <div className="bg-blue-100 group-hover:bg-blue-200 p-3 flex items-center justify-center">
                      <FaFilePdf className="text-xl text-blue-600" />
                    </div>
                    <span className="px-4 py-3 font-medium text-sm">
                      {item.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Side */}
        <div className="w-full lg:w-2/3">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
              <span className="h-1 w-8 bg-[#AECA2E] rounded-full"></span>
              {title}
            </h2>
            <div className="h-px w-16 bg-gray-200 mb-6"></div>
          </div>
          
          {/* Dynamic Paragraphs */}
          <div className="space-y-4 mb-6">
            {paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-gray-600 leading-relaxed"
              >
                {p}
              </p>
            ))}
          </div>
          
          {/* Main Image */}
          {url && (
            <div className="mb-8 overflow-hidden rounded-xl shadow-lg">
              <img 
                src={url} 
                alt={title} 
                className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          )}
          
          {/* Additional Text */}
          <div className="space-y-4 mb-8">
            {texter && <p className="text-gray-600 leading-relaxed">{texter}</p>}
            {texter1 && <p className="text-gray-600 leading-relaxed">{texter1}</p>}
          </div>
          
          {/* Image Slider */}
          {sliderImages.length > 0 && (
            <div className="mb-12">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <FaImage className="text-blue-500" /> Gallery
              </h3>
              <div className="bg-gray-50 p-2 rounded-xl shadow-inner">
                <Swiper
                  modules={[Navigation, Pagination]}
                  spaceBetween={20}
                  slidesPerView={1}
                  loop={true}
                  navigation
                  pagination={{ clickable: true }}
                  className="rounded-lg"
                >
                  {sliderImages.map((imgPair, i) => (
                    <SwiperSlide key={i}>
                      <div className="grid grid-cols-2 gap-4">
                        {imgPair.map((img, j) => (
                          <div key={j} className="overflow-hidden rounded-lg shadow-md">
                            <img
                              src={img}
                              alt={`Slide ${i + 1} - Img ${j + 1}`}
                              className="w-full h-64 object-cover transition-transform duration-500 hover:scale-110"
                            />
                          </div>
                        ))}
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          )}
          
          {/* Key Benefits */}
          <div className="mb-12 bg-gray-50 p-6 rounded-xl shadow-inner">
            <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="h-1 w-8 bg-[#AECA2E] rounded-full"></span>
              Key Benefits
            </h1>
            <p className="text-gray-600 mb-4">
              We can partner with you to design and implement a scalable integrated security solution that addresses your toughest security challenges, while gaining efficiencies across your systems and teams.
            </p>
            <div className="space-y-3">
              {[
                "Do I need a certain cell phone provider?",
                "How does security monthly monitoring work?",
                "How does the 30 day money back guarantee work?"
              ].map((question, index) => (
                <div 
                  key={index} 
                  className={`border-b py-3 cursor-pointer font-medium transition-colors duration-300 ${
                    index === 0 
                      ? "text-[#AECA2E] hover:text-[#b5d842]" 
                      : "text-blue-900 hover:text-blue-700"
                  }`}
                >
                  {question}
                </div>
              ))}
            </div>
          </div>

          {/* Stats & Charts */}
          {chartData.length > 0 && (
            <div className="grid md:grid-cols-2 gap-8 items-center py-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 shadow-inner">
              <div>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <FaChartPie className="text-blue-500" /> Stats & Charts
                </h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Keep an eye on all of the important activity at your business. With single and multi-site viewing, live-streaming and recorded video, it's easy to monitor the key aspects of your business when you can't be there.
                  </p>
                  <p>
                    Unlike traditional video surveillance systems, STANLEY Security can provide reliable, off-site storage that cannot be disabled by employees or damaged if your business experiences a fire or flooding.
                  </p>
                  <p>
                    Create secure zones for your staff and stock plus manage access for multiple employees across multiple access points from one central application.
                  </p>
                  <p className="font-medium text-blue-700">
                    Secure, 24/7 cloud recording options eliminate the need for additional hardware and enables access to live and recorded video clips.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-md">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => [`${value}`, 'Value']}
                      labelFormatter={(name) => `Category: ${name}`}
                    />
                    <Legend
                      verticalAlign="bottom"
                      align="center"
                      layout="horizontal"
                      iconType="circle"
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Case Studies */}
      {caseStudies.length > 0 && (
        <div className="px-4 sm:px-6 lg:px-16 py-12 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="max-w-4xl mx-auto text-center mb-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">
              Explore Our Case Studies & Latest Success Stories
            </h1>
            <div className="h-1 w-24 bg-[#AECA2E] mx-auto rounded-full"></div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((_, i) => (
              <BlogCard key={i} />
            ))}
          </div>
          <div className="flex justify-center mt-10">
            <button className="px-6 py-3 bg-[#00338D] hover:bg-[#002a75] text-white font-semibold rounded-lg shadow-md transition-all duration-300 flex items-center gap-2">
              View More <FaArrowRight className="text-sm" />
            </button>
          </div>
        </div>
      )}

      {heroSection && <Hero6 />}
    </>
  );
};

export default ServiceOverview;