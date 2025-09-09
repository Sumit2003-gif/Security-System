import React from "react";
import BlogCard from "../Componet/OurBlogCard";

const OurBlog = () => {
  return (
    <div>
      {/* Hero Section with Background Image */}
      <div
        className="relative h-[350px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `url('https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/case-5-qcs64umgifape0q50hcvo17pe5g1oco7t4v1ag37uc.webp')`,
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Centered Text */}
        <div className="relative z-10 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">Our Blog</h1>
          <p className="text-white text-sm">
            <span className="font-semibold">Home</span> &gt; Our Blog
          </p>
        </div>
      </div>

      {/* Blog Card Section */}
      <div className="px-6 lg:px-20 py-16 bg-gray-50">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
          <BlogCard
            image="https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/case-5-qcs64umgifape0q50hcvo17pe5g1oco7t4v1ag37uc.webp"
            category="Company, Security"
            date="Aug 18, 2023"
            author="Sophia Barry"
            title="Why Should Manufacturing & Companies Outsource Their Commercial Security?"
            description="Businesses are benefitting from outsourced commercial security solutions like monitoring and remote security management, and discover what’s possible for manufacturing..."
            link="/blog/security-outsourcing"
          />
          <BlogCard
            image="https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/case-5-qcs64umgifape0q50hcvo17pe5g1oco7t4v1ag37uc.webp"
            category="Company, Security"
            date="Aug 18, 2023"
            author="Sophia Barry"
            title="The Future of Smart Security in Companies"
            description="Smart AI-powered monitoring and predictive threat detection are reshaping how businesses approach safety..."
            link="/blog/smart-security"
          />
          <BlogCard
            image="https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/case-5-qcs64umgifape0q50hcvo17pe5g1oco7t4v1ag37uc.webp"
            category="Company, Security"
            date="Aug 18, 2023"
            author="Sophia Barry"
            title="Top 5 Benefits of Remote Security Monitoring"
            description="From cost efficiency to faster response times, discover why remote monitoring is becoming a go-to for modern businesses..."
            link="/blog/remote-monitoring"
          />
        </div>
      </div>
    </div>
  );
};

export default OurBlog;
