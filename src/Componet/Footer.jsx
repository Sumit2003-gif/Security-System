import React from 'react';
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { HiMail, HiPhone, HiLocationMarker, HiArrowSmUp } from 'react-icons/hi';

const Footer = () => {
  // Scroll to top handler
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#031124] text-gray-300 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1IiBoZWlnaHQ9IjUiPgo8cmVjdCB3aWR0aD0iNSIgaGVpZ2h0PSI1IiBmaWxsPSIjMDMxMTI0Ij48L3JlY3Q+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiMxMTIiLz4KPC9zdmc+')] opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 text-sm relative z-10">
        {/* Logo */}
        <div className="flex flex-col space-y-6 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center space-x-3">
            <img
              src="https://demo.farost.net/wiseguard/wp-content/uploads/footer-logo.png"
              alt="WiseGuard Logo"
              className="h-12"
            />
          </div>
          <p className="text-gray-400 text-sm">
            Providing security solutions for businesses and homes across the nation.
          </p>
          <div className="flex space-x-4">
            <a href="#" aria-label="Facebook" className="bg-[#AFCA32]/10 hover:bg-[#AFCA32]/20 text-[#AFCA32] hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300">
              <FaFacebookF />
            </a>
            <a href="#" aria-label="Twitter" className="bg-[#AFCA32]/10 hover:bg-[#AFCA32]/20 text-[#AFCA32] hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300">
              <FaTwitter />
            </a>
            <a href="#" aria-label="YouTube" className="bg-[#AFCA32]/10 hover:bg-[#AFCA32]/20 text-[#AFCA32] hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300">
              <FaYoutube />
            </a>
            <a href="#" aria-label="Instagram" className="bg-[#AFCA32]/10 hover:bg-[#AFCA32]/20 text-[#AFCA32] hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300">
              <FaInstagram />
            </a>
            <a href="#" aria-label="LinkedIn" className="bg-[#AFCA32]/10 hover:bg-[#AFCA32]/20 text-[#AFCA32] hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-bold mb-4 text-lg relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-8 after:h-0.5 after:bg-[#AFCA32]">Company</h3>
          <ul className="space-y-3 text-gray-400">
            <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="team" className="hover:text-white transition-colors">Leadership Team</a></li>
            <li><a href="/blog" className="hover:text-white transition-colors">News & Media</a></li>
            <li><a href="/" className="hover:text-white transition-colors">Our Products</a></li>
            <li><a href="/blog" className="hover:text-white transition-colors">Reviews</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-bold mb-4 text-lg relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-8 after:h-0.5 after:bg-[#AFCA32]">Services</h3>
          <ul className="space-y-3 text-gray-400">
            <li><a  className="hover:text-white transition-colors">Business Security</a></li>
            <li><a className="hover:text-white transition-colors">Fire Detection</a></li>
            <li><a className="hover:text-white transition-colors">Access Control</a></li>
            <li><a  className="hover:text-white transition-colors">Alarm Systems</a></li>
            <li><a  className="hover:text-white transition-colors">CCTV & Video</a></li>
            <li><a className="hover:text-white transition-colors">Smart Home</a></li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="text-white font-bold mb-4 text-lg relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-8 after:h-0.5 after:bg-[#AFCA32]">Help</h3>
          <ul className="space-y-3 text-gray-400">
            <li><a className="hover:text-white transition-colors">Knowledge Base</a></li>
            <li><a  className="hover:text-white transition-colors">Security Resources</a></li>
            <li><a  className="hover:text-white transition-colors">Terms & Conditions</a></li>
            <li><a  className="hover:text-white transition-colors">Shipping Policy</a></li>
            <li><a  className="hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="sm:col-span-2 lg:col-span-1">
          <h3 className="text-white font-bold mb-4 text-lg relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-8 after:h-0.5 after:bg-[#AFCA32]">Contact Us</h3>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="mt-1 text-[#AFCA32]">
                <HiMail size={20} />
              </div>
              <div>
                <p className="font-medium">Email</p>
                <a href="mailto:Wiseguard@farost.net" className="text-[#AFCA32] hover:text-white transition-colors">
                  Wiseguard@farost.net
                </a>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="mt-1 text-[#AFCA32]">
                <HiPhone size={20} />
              </div>
              <div>
                <p className="font-medium">Phone</p>
                <a href="tel:0201061245741" className="text-[#AFCA32] hover:text-white transition-colors">
                  02 01061245741
                </a>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="mt-1 text-[#AFCA32]">
                <HiLocationMarker size={20} />
              </div>
              <div>
                <p className="font-medium">Headquarters</p>
                <p className="text-gray-400">2307 Beverley Rd</p>
                <p className="text-gray-400">Brooklyn, New York 11226 U.S.</p>
                <button
                  className="flex items-center text-white font-medium space-x-1 hover:text-[#AFCA32] transition mt-2"
                  aria-label="Get Directions"
                >
                  <span>Get Directions</span>
                  <HiArrowSmUp size={18} className="rotate-45" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <p className="text-gray-500 text-sm">© 2025 WiseGuard. All Rights Reserved.</p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-gray-500 text-sm">
              <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
            
            <button
              className="mt-4 md:mt-0 flex items-center space-x-1 text-gray-500 hover:text-[#AFCA32] transition-colors"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <span>Back To Top</span>
              <HiArrowSmUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;