import React from "react";
import { Phone, MapPin, Clock } from "lucide-react";
import Hero6 from "../Componet/Hero6";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div
        className="relative bg-cover bg-center py-28 px-6"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative text-center text-white max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            Contact <span className="text-lime-400">Us</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
            Let’s connect! Whether you have a question about our services, need
            assistance, or just want to talk security — we’re here for you.
          </p>
        </div>
      </div>

      {/* Map Section */}
      <div className="w-full px-4 md:px-12 mt-12 mb-16">
        <div className="overflow-hidden rounded-2xl shadow-lg">
          <iframe
            title="DealAcre Hisar Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.6079482183853!2d75.7225!3d29.1539!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391232d6e3f8a2cf%3A0x5e5d7b2bafba5c0!2sHisar%2C%20Haryana!5e0!3m2!1sen!2sin!4v1692400000000!5m2!1sen!2sin"
            width="100%"
            height="420"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
      <Hero6/>

      {/* Contact Section */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl bg-white">
        {/* Left Info Section */}
        <div className="bg-gradient-to-br from-lime-600 to-lime-500 text-white p-12 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-6 leading-snug">
              Tailored Solutions For Your Security Priorities
            </h2>
            <p className="mb-10 text-white/90 leading-relaxed">
              We design, install, and upgrade solutions to meet your business
              needs and budget, ensuring maximum protection and satisfaction.
            </p>

            <div className="space-y-5 text-lg">
              <p className="flex items-center gap-4">
                <span className="bg-white/20 p-3 rounded-full">
                  <Phone size={22} />
                </span>
                <span>
                  <strong>Emergency Line:</strong> +91 98765 43210
                </span>
              </p>
              <p className="flex items-center gap-4">
                <span className="bg-white/20 p-3 rounded-full">
                  <MapPin size={22} />
                </span>
                <span>
                  <strong>Location:</strong> Brooklyn, New York, USA
                </span>
              </p>
              <p className="flex items-center gap-4">
                <span className="bg-white/20 p-3 rounded-full">
                  <Clock size={22} />
                </span>
                <span>
                  <strong>Mon - Fri:</strong> 8:00 am - 7:00 pm
                </span>
              </p>
            </div>
          </div>

          <button className="mt-10 bg-white text-lime-600 font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300">
            Get Started Now →
          </button>
        </div>

        {/* Right Form Section */}
        <div className="p-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Get In Touch
          </h2>
          <p className="text-gray-600 mb-8">
            Fill out the form below and our team will get back to you shortly.
          </p>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Name"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-lime-500 transition"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-lime-500 transition"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Phone"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-lime-500 transition"
              />
              <select className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-lime-500 transition">
                <option>Select Your Services</option>
                <option>Web Development</option>
                <option>UI/UX Design</option>
                <option>Digital Marketing</option>
              </select>
            </div>

            <textarea
              placeholder="Additional Details"
              rows="4"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-lime-500 transition"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-lime-600 hover:bg-lime-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-xl transition-transform hover:scale-[1.02] duration-300"
            >
              Submit Request →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
