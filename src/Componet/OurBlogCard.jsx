import React from "react";
import { FaArrowRight } from "react-icons/fa";

const BlogCard = ({
  image,
  category,
  date,
  author,
  title,
  description,
  link = "#",
}) => {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition">
      {/* Image Section */}
      <div className="relative">
        <img src={image} alt={title} className="w-full h-56 object-cover" />
        {category && (
          <span className="absolute bottom-2 right-2 bg-[#AECA2E] text-white text-xs font-semibold px-3 py-1 rounded">
            {category}
          </span>
        )}
      </div>

      {/* Content Section */}
      <div className="p-5">
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <span>{date}</span>
          <span className="mx-2">|</span>
          <span>{author}</span>
        </div>

        {/* Title + Button same line */}
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <a
            href={link}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#00338D] text-white hover:bg-[#001f5c] transition flex-shrink-0"
          >
            <FaArrowRight />
          </a>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{description}</p>
      </div>
    </div>
  );
};

export default BlogCard;
