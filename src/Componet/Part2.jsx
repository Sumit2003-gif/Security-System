import React from "react";
import {
  FaChevronRight,
  FaPhoneAlt,
  FaArrowRight,
  FaFilePdf,
} from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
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
  url ,
  services = [],
  sliderImages = [],
  chartData = [],
  brochureLinks = [],
  phone = "",
  paragraphs = [],
  caseStudies = [],
  heroSection = false,
}) => {
  return (
    <>
      <div className="flex flex-col lg:flex-row gap-8 px-6 lg:px-16 py-12 bg-white">
        {/* Left Side */}
        <div className="w-full lg:w-1/3 space-y-6">
          {/* Services */}
          {services.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Services</h2>
              <div className="space-y-3">
                {services.map((item, index) => (
                  <button
                    key={index}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded text-left font-medium ${
                      index === 0
                        ? "bg-[#AECA2E] text-[#0e2235]"
                        : "bg-[#00338D] text-white hover:bg-[#001f5c]"
                    }`}
                  >
                    {item}
                    <FaChevronRight />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tailored Solutions */}
          <div className="bg-[#AECA2E] text-white p-8 rounded-md shadow-md">
            <h1 className="text-2xl font-bold mb-4">
              Tailored Solutions For Your Security Priorities
            </h1>
            <p className="text-base leading-relaxed mb-6">
              We will design, install, and upgrade solutions to meet business
              specific needs and budgets from large.
            </p>
            <button className="bg-white text-[#0e2235] font-semibold px-6 py-3 rounded-md flex items-center gap-2 hover:bg-gray-100 transition mb-6">
              Get Started Now <FaArrowRight />
            </button>
            {phone && (
              <div className="flex items-center gap-3 text-lg font-medium">
                <FaPhoneAlt />
                <span>{phone}</span>
              </div>
            )}
          </div>

          {/* Download Brochure */}
          {brochureLinks.length > 0 && (
            <div className="bg-white shadow-md p-6 rounded-md max-w-md">
              <h1 className="text-xl font-bold text-[#0e2235] mb-6">
                Download Brochure
              </h1>
              <div className="space-y-4">
                {brochureLinks.map((item, i) => (
                  <a
                    key={i}
                    href={item.link}
                    download
                    className="flex items-center bg-[#1746A2] text-white rounded-md overflow-hidden"
                  >
                    <div className="bg-[#123B88] p-4 flex items-center justify-center">
                      <FaFilePdf className="text-3xl" />
                    </div>
                    <span className="px-6 py-4 font-semibold">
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
          <h2 className="text-2xl font-bold text-gray-800 mb-4">{title}</h2>
          
          {/* Dynamic Paragraphs */}
          {paragraphs.map((p, i) => (
            <p
              key={i}
              className={`text-gray-600 ${
                i === paragraphs.length - 1 ? "mb-6" : "mb-4"
              } leading-relaxed`}
            >
              {p}
              
            </p>
            
          ))}
            <img src={url} alt={title} className="rounded-md shadow-md mb-6" />
            <p className="text-gray-600 mb-4">
                {texter}
            </p>
            <p className="text-gray-600 mb-6">
                {texter1}
            </p>
          {/* Image Slider */}
          {sliderImages.length > 0 && (
            <Swiper spaceBetween={20} slidesPerView={1} loop={true}>
              {sliderImages.map((imgPair, i) => (
                <SwiperSlide key={i}>
                  <div className="grid grid-cols-2 gap-4">
                    {imgPair.map((img, j) => (
                      <img
                        key={j}
                        src={img}
                        alt={`Slide ${i + 1} - Img ${j + 1}`}
                        className="rounded-md shadow-md w-full h-64 object-cover"
                      />
                    ))}
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
          <div className="mt-10"> <h1 className="text-2xl font-bold mb-4">Key Benefits</h1> <p className="text-gray-600 mb-4"> We can partner with you to design and implement a scalable integrated security solution that addresses your toughest security challenges, while gaining efficiencies across your systems and teams. </p> <div className="border-b py-3 cursor-pointer text-[#AECA2E] font-semibold"> Do I need a certain cell phone provider? </div> <div className="border-b py-3 cursor-pointer text-blue-900 font-semibold"> How does security monthly monitoring work? </div> <div className="border-b py-3 cursor-pointer text-blue-900 font-semibold"> How does the 30 day money back guarantee work? </div> </div>

          {/* Stats & Charts */}
          {chartData.length > 0 && (
            <div className="grid md:grid-cols-2 gap-8 items-center py-12">
              <div>
                <h2 className="text-2xl font-bold mb-4">Stats & Charts</h2>
                <p className="text-gray-600 mb-4">
                  Keep an eye on all of the important activity at your business. With single and multi-site viewing, live-streaming and recorded video, it’s easy to monitor the key aspects of your business when you can’t be there.
                </p>
                <p className="text-gray-600 mb-4"> Unlike traditional video surveillance systems, STANLEY Security can provide reliable, off-site storage that cannot be disabled by employees or damaged if your business experiences a fire or flooding. Create secure zones for your staff and stock plus manage access for multiple employees across multiple access points from one central application. </p>
                <p className="text-gray-600"> Secure, 24/7 cloud recording options eliminate the need for additional hardware and enables access to live and recorded video clips. </p>
              </div>

              <div className="flex flex-col items-center">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={120}
                      paddingAngle={2}
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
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
        <div className="px-6 lg:px-16 py-12 bg-gray-50">
          <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Explore Our Case Studies & <br className="hidden md:block" /> Latest
            Success Stories
          </h1>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((_, i) => (
              <BlogCard key={i} />
            ))}
          </div>
          <div className="flex justify-center mt-10">
            <button className="px-6 py-3 bg-[#00338D] text-white font-semibold rounded-lg shadow-md hover:bg-[#001f5c] transition">
              View More
            </button>
          </div>
        </div>
      )}

      {heroSection && <Hero6 />}
    </>
  );
};

export default ServiceOverview;
