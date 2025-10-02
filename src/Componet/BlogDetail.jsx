import React from "react";
import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { FaUser, FaCalendarAlt, FaComment, FaShareAlt, FaFacebookF, FaTwitter, FaLinkedinIn, FaArrowLeft } from "react-icons/fa";
import { Blogs } from "./BlogData";
// Mock blog data - should be the same as in BlogPage and BlogStandardPage

const BlogDetail = () => {
  const { id } = useParams();
  const blog = Blogs.find((b) => b.id.toString() === id);

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Blog Not Found</h1>
          <p className="text-gray-600 mb-8">The blog post you're looking for doesn't exist.</p>
          <Link to="/blog" className="inline-flex items-center gap-2 bg-[#00338D] text-white font-medium px-6 py-3 rounded-lg hover:bg-[#001f5c] transition">
            <FaArrowLeft /> Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  // Format the blog content to handle markdown-like headings
  const formatContent = (content) => {
    return content.split('\n').map((paragraph, index) => {
      if (paragraph.startsWith('## ')) {
        return <h2 key={index} className="text-2xl font-bold text-gray-800 mt-8 mb-4">{paragraph.substring(3)}</h2>;
      } else if (paragraph.startsWith('### ')) {
        return <h3 key={index} className="text-xl font-bold text-gray-800 mt-6 mb-3">{paragraph.substring(4)}</h3>;
      } else if (paragraph.startsWith('- ')) {
        return <li key={index} className="ml-6 list-disc">{paragraph.substring(2)}</li>;
      } else if (paragraph.trim() === '') {
        return <div key={index} className="h-4"></div>;
      } else {
        return <p key={index} className="text-gray-700 leading-relaxed mb-4">{paragraph}</p>;
      }
    });
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative h-96 bg-cover bg-center" style={{ backgroundImage: `url(${blog.image})` }}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/40"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Link to="/blog" className="inline-flex items-center gap-2 text-blue-200 hover:text-white mb-6 transition">
                <FaArrowLeft /> Back to Blog
              </Link>
              <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-blue-100">
                <span className="flex items-center gap-2">
                  <FaUser /> {blog.author}
                </span>
                <span className="flex items-center gap-2">
                  <FaCalendarAlt /> {blog.date}
                </span>
                <span className="flex items-center gap-2">
                  <FaComment /> {blog.comments} comments
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Blog Content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg p-8 md:p-12"
        >
          <div className="prose prose-lg max-w-none">
            {formatContent(blog.content)}
          </div>

          {/* Tags */}
          <div className="mt-12 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {['Security', 'Technology', 'Business', 'AI', 'Surveillance'].map((tag, index) => (
                <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Share Section */}
          <div className="mt-12 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Share this article</h3>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white hover:bg-blue-700 transition">
                <FaFacebookF />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-blue-400 flex items-center justify-center text-white hover:bg-blue-500 transition">
                <FaTwitter />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-blue-700 flex items-center justify-center text-white hover:bg-blue-800 transition">
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Related Articles */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Blogs.filter(b => b.id !== blog.id).slice(0, 2).map((relatedBlog) => (
              <div key={relatedBlog.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <img src={relatedBlog.image} alt={relatedBlog.title} className="w-full h-48 md:h-full object-cover" />
                  </div>
                  <div className="p-5 md:w-2/3">
                    <h3 className="font-bold text-gray-800 mb-2">{relatedBlog.title}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{relatedBlog.content.substring(0, 100)}...</p>
                    <Link to={`/blog/${relatedBlog.id}`} className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center gap-1">
                      Read More 
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;