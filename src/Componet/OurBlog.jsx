// BlogPage.js (for /blog route)
import React from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaCalendarAlt, FaUser, FaComment, FaArrowRight } from 'react-icons/fa';
import BlogCard from './OurBlogCard';
import AboutHero1 from './Aboy1';
import { blogData } from './BlogData';

// Mock blog data

const BlogPage = () => {
 const [searchTerm, setSearchTerm] = React.useState('');
  const [filteredBlogs, setFilteredBlogs] = React.useState(blogData);

  React.useEffect(() => {
    const results = blogData.filter(blog =>
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredBlogs(results);
  }, [searchTerm]);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <AboutHero1
       header="Our Blog"
        url="https://demo.farost.net/wiseguard/wp-content/uploads/slider-5-small.webp"

        text="Not only will this reduce the probability of crime happening on your property, it will reduce or eliminate any liability that falls on you if you can show you have solid, well-designed commercial building security systems in place."
        btntext="Protect My Home"
        btnlink="/package"
        btntext2="Watch Video"
        main="Home"
        texter="Our Blog"
        videoId='https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'/>
      {/* Blog Grid */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <BlogCard
                  image={blog.image}
                  category={blog.category}
                  date={blog.date}
                  author={blog.author}
                  title={blog.title}
                  description={blog.description}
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

export default BlogPage;