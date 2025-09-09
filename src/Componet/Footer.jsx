import React from 'react';
import { FaFacebookF, FaTwitter, FaYoutube } from 'react-icons/fa';
import { HiMail, HiPhone, HiLocationMarker, HiArrowSmUp } from 'react-icons/hi';

const Footer = () => {
  // Scroll to top handler
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#031124] text-gray-300 relative overflow-hidden pt-[5%]">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-5 gap-12 text-sm">
        {/* Logo */}
        <div className="flex items-center space-x-3 md:col-span-1">
          <img
            src="https://demo.farost.net/wiseguard/wp-content/uploads/footer-logo.png"
            alt="WiseGuard Logo"
            className="h-10"
          />
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-bold mb-4">Company</h3>
          <ul className="space-y-2 text-gray-400">
            <li>About Us</li>
            <li>Leadership Team</li>
            <li>News & Media</li>
            <li>Our Products</li>
            <li>Reviews</li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-bold mb-4">Services</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Business Security</li>
            <li>Fire Detection</li>
            <li>Access control</li>
            <li>Alarm Systems</li>
            <li>CCTV & Video</li>
            <li>Smart Home</li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="text-white font-bold mb-4">Help</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Knowledge base</li>
            <li>Security resources</li>
            <li>Terms & Conditions</li>
            <li>Shipping Policy</li>
            <li>Contact us</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="flex items-center space-x-2 mb-3 text-[#AFCA32] font-semibold">
            <HiMail size={20} />
            <span>Wiseguard@farost.net</span>
          </div>
          <div className="flex items-center space-x-2 mb-6 text-[#AFCA32] font-semibold">
            <HiPhone size={20} />
            <span>02 01061245741</span>
          </div>

          <div className="text-gray-500 mb-4 text-xs">
            <p>Headquarters:</p>
            <p>2307 Beverley Rd Brooklyn,</p>
            <p>New York 11226 U.S.</p>
          </div>

          <button
            className="flex items-center text-white font-bold space-x-2 hover:text-[#AFCA32] transition"
            aria-label="Get Directions"
          >
            <HiLocationMarker size={18} />
            <span>Get Directions</span>
          </button>
        </div>
      </div>

      {/* Social & bottom */}
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between border-b border-gray-700 py-6 text-xs">
        <div className="flex space-x-6 mb-4 md:mb-0 text-[#AFCA32]">
          <a href="#" aria-label="Facebook" className="hover:text-white flex text-lg justify-center items-center" >
            <FaFacebookF />
            <span className="ml-1 font-bold">Facebook</span>
          </a>
          <a href="#" aria-label="Twitter" className="hover:text-white flex text-lg justify-center items-center">
            <FaTwitter />
            <span className="ml-1 font-bold">Twitter</span>
          </a>
          <a href="#" aria-label="YouTube" className="hover:text-white flex text-lg justify-center items-center">
            <FaYoutube />
            <span className="ml-1 font-bold">Youtube</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-gray-400">
          <span className="font-bold cursor-pointer hover:text-white">Terms & Conditions</span>
          <span className="font-bold cursor-pointer hover:text-white">Privacy Policy</span>
          <span className="font-bold cursor-pointer hover:text-white">Sitemap</span>
        </div>

        <div
          className="flex items-center space-x-1 text-gray-600 cursor-pointer hover:text-[#AFCA32]"
          onClick={scrollToTop}
          role="button"
          tabIndex={0}
          onKeyPress={(e) => {
            if (e.key === 'Enter' || e.key === ' ') scrollToTop();
          }}
          aria-label="Back to top"
        >
          <span>Back To Top</span>
          <HiArrowSmUp size={18} />
        </div>
      </div>
      <div className='text-center py-[4%]'>
©2025 Theme, All Rights Reserved. With Love by Farost.net      </div>
    </footer>
  );
};

export default Footer;
