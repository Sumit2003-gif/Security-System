import React from "react";
import { FaRegCommentDots } from "react-icons/fa";

const BlogTemplate = ({
  image,
  category,
  date,
  author,
  comments = 0,
  title,
  description,
  link = "#",
}) => {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition">
      {/* Image Section with Overlay */}
      <div
        className="relative h-64 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Category Badge on Image */}
        {category && (
          <span className="absolute top-3 left-3 bg-[#AECA2E] text-white text-xs font-semibold px-3 py-1 rounded">
            {category}
          </span>
        )}
      </div>

      {/* Content Section */}
      <div className="p-6">
        {/* Meta Info */}
        <div className="flex items-center text-sm text-gray-500 mb-3 flex-wrap gap-2">
          <span>{date}</span>
          <span className="mx-1">|</span>
          <span>{author}</span>
          <span className="mx-1">|</span>
          <span className="flex items-center gap-1">
            <FaRegCommentDots className="text-gray-400" />
            {comments}
          </span>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-900 mb-3 leading-snug line-clamp-2">
          {title}
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-5 line-clamp-3">
          {description}
        </p>

        {/* Button */}
        <a
          href={link}
          className="inline-flex items-center px-5 py-2 bg-[#00338D] text-white text-sm font-medium rounded-md hover:bg-[#001f5c] transition"
        >
          Explore More
        </a>
      </div>
    </div>
  );
};

export default BlogTemplate;
