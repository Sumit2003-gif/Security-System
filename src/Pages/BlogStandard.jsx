import React from "react";
import BlogTemplate from "../Componet/BlogTemplate";
import blogs from "../Componet/Blogs";

const BlogStandard = () => {
  const blogs = [
    {
      id: 1,
      image: "https://demo.farost.net/wiseguard/wp-content/uploads/2023/08/blog-6-840x562.webp",
      category: "Home Security",
      date: "Aug 18, 2023",
      author: "Mike Dooley",
      comments: 3,
      title: "Three Important Things You Must Look For While Choosing Home Security",
      description: "It is natural if you feel the need for improvising...",
      content: "Yahan par pura blog content likho jo detail page pe show hoga..."
    },
    {
      id: 2,
      image: "https://demo.farost.net/wiseguard/wp-content/uploads/2023/08/blog-7-840x562.webp",
      category: "Cyber Security",
      date: "Sep 10, 2023",
      author: "Sophia Lee",
      comments: 5,
      title: "How to Protect Your Business from Rising Cyber Threats",
      description: "With cyber threats becoming more advanced...",
      content: "Yahan iska full detail content..."
    },
    // ...baaki blogs
  ];

  return (
    <div>
      {/* Hero Section */}
      <div
        className="relative h-[350px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `url('https://demo.farost.net/wiseguard/wp-content/uploads/elementor/thumbs/case-5-qcs64umgifape0q50hcvo17pe5g1oco7t4v1ag37uc.webp')`,
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Our Blog
          </h1>
          <p className="text-white text-sm">
            <span className="font-semibold">Home</span> &gt; Our Blog
          </p>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="max-w-7xl mx-auto px-5 py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <BlogTemplate
              key={blog.id}
              image={blog.image}
              category={blog.category}
              date={blog.date}
              author={blog.author}
              comments={blog.comments}
              title={blog.title}
              description={blog.description}
              link={`/blog/${blog.id}`}   // 🔥 plural route match
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogStandard;
