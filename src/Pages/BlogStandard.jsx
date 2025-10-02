// BlogStandardPage.js (for /blog-standard route)
import React from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaCalendarAlt, FaUser, FaComment, FaArrowRight } from 'react-icons/fa';
import BlogTemplate from '../Componet/BlogTemplate';
import { blogData } from '../Componet/BlogData';
import AboutHero1 from '../Componet/Aboy1';
// Using the same blog data as BlogPage

const BlogStandardPage = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [filteredBlogs, setFilteredBlogs] = React.useState(blogData);

  React.useEffect(() => {
    const results = blogData.filter(blog =>
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredBlogs(results);
  }, [searchTerm]);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <AboutHero1
       header="Blog Standard"
        url="https://demo.farost.net/wiseguard/wp-content/uploads/slider-5-small.webp"

        text="Not only will this reduce the probability of crime happening on your property, it will reduce or eliminate any liability that falls on you if you can show you have solid, well-designed commercial building security systems in place."
        btntext="Protect My Home"
        btnlink="/package"
        btntext2="Watch Video"
        main="Home"
        texter="Blog Standard"
        videoId='https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'/>
      {/* Featured Post */}
      <div className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Article</h2>
            <div className="h-1 w-24 bg-[#AECA2E] mb-6"></div>
            
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:w-2/5">
                  <img 
                    src={blogData[0].image} 
                    alt={blogData[0].title} 
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-3/5 p-8">
                  <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <FaCalendarAlt /> {blogData[0].date}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaUser /> {blogData[0].author}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaComment /> {blogData[0].comments} comments
                    </span>
                  </div>
                  <span className="inline-block bg-[#AECA2E] text-blue-900 text-xs font-bold px-3 py-1 rounded-full mb-3">
                    {blogData[0].category}
                  </span>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{blogData[0].title}</h3>
                  {/* Create a short description from the content */}
                  <p className="text-gray-600 mb-6">
                    {blogData[0].content.substring(0, 150)}...
                  </p>
                  <a 
                    href={`/blog/${blogData[0].id}`} 
                    className="inline-flex items-center gap-2 bg-[#00338D] text-white font-medium px-6 py-3 rounded-lg hover:bg-[#001f5c] transition"
                  >
                    Read Full Article <FaArrowRight />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredBlogs.slice(1).map((blog) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <BlogTemplate
                  image={blog.image}
                  category={blog.category}
                  date={blog.date}
                  author={blog.author}
                  comments={blog.comments}
                  title={blog.title}
                  description={blog.content.substring(0, 120) + "..."}
                  link={`/blog/${blog.id}`}
                />
              </motion.div>
            ))}
          </div>
          
          {filteredBlogs.length === 0 && (
            <div className="text-center py-12">
              <h3 className="text-xl font-medium text-gray-700">No articles found</h3>
              <p className="text-gray-500 mt-2">Try adjusting your search term</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogStandardPage;