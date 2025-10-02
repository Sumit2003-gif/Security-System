import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaSearch, FaEnvelope, FaShoppingCart, FaTimes, FaChevronDown } from "react-icons/fa";
import servicesData from './ServiceData';

const menu = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Company",
    dropdown: [
      { label: "About Us", path: "/about" },
      { label: "Team", path: "/team" },
    ]
  },
  {
    label: "Services",
    path: "/services",
    dropdown: servicesData.map(service => ({
      label: service.aboutData.header,
      path: `/service/${service.id}`
    }))
  },
  {
    label: "News & Media",
    
    dropdown: [
      { label: "Blog", path: "/blog" },
      { label: "Blog Standard", path: "/blog-standard" },
    ]
  },
  { label: "Contacts", path: "/contacts" },
];

const Navbar = () => {
  const [openIdx, setOpenIdx] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);

  const handleMobileDropdown = (index) => {
    setMobileDropdown(mobileDropdown === index ? null : index);
  };

  return (
    <nav className="bg-[#0e2235] w-full z-50 relative border-b border-gray-700 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-3 relative">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src="https://demo.farost.net/wiseguard/wp-content/themes/wiseguard/assets/images/logo/logo-light.png"
            alt="WiseGuard"
            className="h-10 md:h-12 transition-transform hover:scale-105"
          />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-8 h-full relative">
          {menu.map((item, idx) => (
            <li
              key={idx}
              className="relative group h-full flex flex-col justify-end"
              onMouseEnter={() => item.dropdown && setOpenIdx(idx)}
              onMouseLeave={() => setOpenIdx(null)}
            >
              {/* Top-level NavLink */}
              <NavLink
                to={item.path || "#"}
                className={({ isActive }) =>
                  `font-bold text-base lg:text-lg flex items-center gap-1 px-2 py-2 transition-all duration-300
                   ${isActive ? "text-lime-400" : "text-white hover:text-lime-300"}`
                }
              >
                {item.label}
                {item.dropdown && (
                  <FaChevronDown className="w-3 h-3 ml-1 transition-transform duration-300 group-hover:rotate-180" />
                )}
              </NavLink>

              {/* Underline highlight */}
              <span
                className={`pointer-events-none absolute left-0 right-0 -bottom-[17px] h-1 bg-lime-400 transition-all duration-300
                  ${openIdx === idx ? "scale-x-100" : "scale-x-0"}
                `}
              ></span>

              {/* Dropdown */}
              {item.dropdown && openIdx === idx && (
                <div className="absolute left-0 top-full w-72 bg-white rounded-lg shadow-xl py-4 z-50 border-t-2 border-lime-400 mt-1 transition-all duration-300 transform opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2">
                  <ul>
                    {item.dropdown.map((drop, dIdx) => (
                      <li key={dIdx}>
                        <NavLink
                          to={drop.path}
                          className={({ isActive }) =>
                            `flex items-center px-6 py-3 text-base border-b last:border-b-0 border-gray-100 transition-colors duration-300
                             ${isActive ? "text-lime-600 font-bold bg-lime-50" : "text-[#22324a] hover:text-lime-600 hover:bg-lime-50"}`
                          }
                        >
                          {drop.icon}
                          {drop.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Right Icons */}
        <div className="hidden md:flex items-center gap-4 lg:gap-5">
          <button className="text-white text-xl hover:text-lime-400 transition-colors duration-300 p-2 rounded-full hover:bg-lime-400/10">
            <FaSearch />
          </button>
          <button className="text-white text-xl hover:text-lime-400 transition-colors duration-300 p-2 rounded-full hover:bg-lime-400/10">
            <FaEnvelope />
          </button>
          <div className="relative">
            <button className="text-white text-xl hover:text-lime-400 transition-colors duration-300 p-2 rounded-full hover:bg-lime-400/10">
              <FaShoppingCart />
            </button>
            <span className="absolute -top-1 -right-1 bg-lime-400 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">0</span>
          </div>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button 
            className="text-white text-2xl p-2 rounded-lg hover:bg-lime-400/10 transition-colors duration-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FaTimes /> : (
              <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden fixed inset-0 z-50 transition-all duration-300 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div 
          className="absolute inset-0 bg-black/70"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
        <div className={`absolute top-0 right-0 bottom-0 w-64 bg-[#0e2235] shadow-xl transition-transform duration-300 transform ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-4">
            <div className="flex justify-between items-center mb-6">
              <img
                src="https://demo.farost.net/wiseguard/wp-content/themes/wiseguard/assets/images/logo/logo-light.png"
                alt="WiseGuard"
                className="h-8"
              />
              <button 
                className="text-white text-xl p-2 rounded-lg hover:bg-lime-400/10 transition-colors duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                <FaTimes />
              </button>
            </div>
            <ul>
              {menu.map((item, idx) => (
                <li key={idx} className="mb-1">
                  {item.dropdown ? (
                    <>
                      <button
                        className="flex items-center justify-between w-full text-white font-bold py-3 px-4 rounded-lg hover:bg-lime-400/10 transition-colors duration-300"
                        onClick={() => handleMobileDropdown(idx)}
                      >
                        <span>{item.label}</span>
                        <FaChevronDown className={`transition-transform duration-300 ${mobileDropdown === idx ? 'rotate-180' : ''}`} />
                      </button>
                      <div className={`overflow-hidden transition-all duration-300 ${mobileDropdown === idx ? 'max-h-96' : 'max-h-0'}`}>
                        <ul className="pl-4 py-2 space-y-1">
                          {item.dropdown.map((drop, dIdx) => (
                            <li key={dIdx}>
                              <NavLink
                                to={drop.path}
                                className={({ isActive }) =>
                                  `block py-2 px-4 rounded-lg transition-colors duration-300
                                   ${isActive ? "text-lime-400 font-bold bg-lime-400/10" : "text-gray-300 hover:text-lime-300 hover:bg-lime-400/10"}`
                                }
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {drop.label}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `block py-3 px-4 rounded-lg font-bold transition-colors duration-300
                         ${isActive ? "text-lime-400 bg-lime-400/10" : "text-white hover:text-lime-300 hover:bg-lime-400/10"}`
                      }
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-4 mt-6 pt-4 border-t border-gray-700">
              <button className="text-white text-xl p-2 rounded-lg hover:bg-lime-400/10 transition-colors duration-300">
                <FaSearch />
              </button>
              <button className="text-white text-xl p-2 rounded-lg hover:bg-lime-400/10 transition-colors duration-300">
                <FaEnvelope />
              </button>
              <div className="relative">
                <button className="text-white text-xl p-2 rounded-lg hover:bg-lime-400/10 transition-colors duration-300">
                  <FaShoppingCart />
                </button>
                <span className="absolute -top-1 -right-1 bg-lime-400 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar