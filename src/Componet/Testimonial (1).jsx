import React, { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Mr. John Doe",
    title: "Software Engineer",
    image: "/assets/woman.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.",
  },
  {
    name: "Ms. Jane Smith",
    title: "Product Designer",
    image:
      "https://eightheme.com/raiou/wp-content/uploads/sites/23/elementor/thumbs/woman-working-on-interior-design-project-1-q0ft7rcdpkxpqqs7pe13dm5gb83fdr433ozexci7gg.jpg",
    text: "Aliquam erat volutpat. Suspendisse potenti. In faucibus massa arcu, vitae cursus mi hendrerit nec.",
  },
  {
    name: "Dr. Emily Stone",
    title: "Marketing Lead",
    image:
      "https://eightheme.com/raiou/wp-content/uploads/sites/23/elementor/thumbs/interior-design-of-living-room-1-q0ft7h05mejk7178drk746rdrzie12z1e9t2naxjcw.jpg",
    text: "Donec sollicitudin molestie malesuada. Curabitur arcu erat, accumsan id imperdiet et, porttitor at sem.",
  },
];

const TestimonialSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-swipe every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section className="bg-white py-16 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-start">
        {/* LEFT TEXT SECTION */}
        <div>
          <h5 className="text-sm text-teal-600 uppercase tracking-widest mb-2">
            Testimonials Client
          </h5>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight text-gray-900">
            They Was Use Our Services &<br />
            Get The Geat Experience From Us
          </h2>
          <p className="text-gray-500 mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis.
          </p>

          {/* Testimonial Card */}
          <div className="bg-gray-100 p-6 rounded-3xl shadow-md max-w-xl transition-all duration-700 ease-in-out">
            <div className="text-black mb-2">★★★★★</div>
            <blockquote className="text-gray-600 italic text-lg">
              <span className="text-3xl text-gray-400">“</span>
              {activeTestimonial.text}
            </blockquote>
            <div className="flex items-center mt-6">
              <img
                src={activeTestimonial.image}
                alt={activeTestimonial.name}
                className="rounded-full w-10 h-10 mr-4 object-cover"
              />
              <div>
                <p className="font-bold text-gray-800">
                  {activeTestimonial.name}
                </p>
                <p className="text-sm text-teal-500 uppercase tracking-wide">
                  {activeTestimonial.title}
                </p>
              </div>
            </div>
          </div>

          {/* Button */}
          <a
            href="/"
            className="mt-8 inline-flex items-center px-6 py-3 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 transition"
          >
            → All Testimonials
          </a>
        </div>

        {/* RIGHT IMAGE GRID */}
        <div className="grid grid-cols-2 grid-rows-3 gap-4 h-[600px]">
          {/* Tall Image (Left) */}
          <div className="row-span-2 rounded-2xl overflow-hidden">
            <img
              src="https://images.pexels.com/photos/5292199/pexels-photo-5292199.jpeg"
              alt="Woman smiling"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Top Right Image */}
          <div className="rounded-2xl overflow-hidden">
            <img
              src="https://images.pexels.com/photos/4491919/pexels-photo-4491919.jpeg"
              alt="Dog on sofa"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Wide Bottom Image (takes 2 columns) */}
          <div className="row-span-2 col-span-2 rounded-2xl overflow-hidden">
            <img
              src="https://images.pexels.com/photos/23496705/pexels-photo-23496705.jpeg"
              alt="Team working"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
