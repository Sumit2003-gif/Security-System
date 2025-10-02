import React, { useState } from "react";
import { FaCheck, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const InfoCard = ({
  icon,
  title,
  description,
  points = [],
  buttonText = "Read More",
  image,
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="bg-gray-50 shadow-lg rounded-xl overflow-hidden cursor-pointer flex flex-col transition-all duration-500"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ height: "550px" }} // Fixed card height
    >
      {/* Top Section */}
      <div className="p-6 flex-grow overflow-hidden">
        {/* Icon */}
        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
          {icon}
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2">{title}</h1>

        {/* Description */}
        <p className="text-gray-500 text-sm mb-4">{description}</p>

        {/* Points */}
        <div
          className={`transition-all duration-500 ease-in-out ${
            hovered
              ? "opacity-0 max-h-0 -translate-y-3"
              : "opacity-100 max-h-40 translate-y-0"
          } overflow-hidden`}
          style={{ transitionProperty: "opacity, max-height, transform" }}
        >
          <div className="space-y-2">
            {points.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-5 h-5 bg-[#AECA2E] rounded-full flex items-center justify-center">
                  <FaCheck className="text-white text-sm" />
                </div>
                <span className="text-gray-600 font-bold text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expanding Image Section */}
      <div
        className="relative w-full overflow-hidden transition-all duration-500"
        style={{
          height: hovered ? "300px" : "180px", // Only height changes
          transitionProperty: "height",
        }}
      >
        <img
          src={image}
          alt="card preview"
          className="w-full h-full object-cover transition-all duration-500"
          style={{
            objectPosition: hovered ? "top" : "bottom", // Image appears to grow from bottom up
            transitionProperty: "object-position",
          }}
        />

        {/* Button Overlay */}
        {hovered && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300">
            <Link to="/services">
            <button className="bg-[#AECA2E] w-full cursor-pointer text-center text-white font-bold flex items-center gap-2 px-6 py-3 rounded-md hover:bg-lime-600 transition">
              {buttonText} <FaArrowRight />
              
            </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default InfoCard;
