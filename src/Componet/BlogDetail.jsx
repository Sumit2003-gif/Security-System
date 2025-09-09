import React from "react";
import { useParams } from "react-router-dom";
import Blogs from "./Blogs";
// import blogs from "../data/blogs"; // step 2 wala array export karke yahan import karo

const BlogDetail = () => {
  const { id } = useParams();
  const blog = Blogs.find((b) => b.id.toString() === id);

  if (!blog) {
    return <h1 className="text-center text-2xl py-20">Blog not found</h1>;
  }

  return (
    <div className="max-w-4xl mx-auto px-5 py-16">
      <img src={blog.image} alt={blog.title} className="w-full h-80 object-cover rounded-lg mb-6" />
      <p className="text-sm text-gray-500 mb-2">
        {blog.date} | {blog.author} | {blog.comments} comments
      </p>
      <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>
      <p className="text-gray-700 leading-relaxed">{blog.content}</p>
    </div>
  );
};

export default BlogDetail;
