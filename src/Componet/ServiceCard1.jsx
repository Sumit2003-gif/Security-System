import React from "react";

const BlogCard = () => {
  return (
    <div className="max-w-sm bg-white rounded-lg shadow hover:shadow-lg transition p-2">
      {/* Image */}
      <img
        src="https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/case-5-qcs64umgifape0q50hcvo17pe5g1oco7t4v1ag37uc.webp"
        alt="Door Access"
        className="rounded-md w-full h-56 object-cover"
      />

      {/* Content */}
      <div className="mt-3 px-2 pb-4">
        {/* Tags */}
        <div className="text-sm text-lime-600 font-medium space-x-2 mb-1">
          <span>Doorbell</span>, <span>Guide</span>, <span>Security</span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-[#0a1f44] leading-snug">
          The Comprehensive Guide To Smart Doorbell Camera…
        </h3>
      </div>
    </div>
  );
};

export default BlogCard;
