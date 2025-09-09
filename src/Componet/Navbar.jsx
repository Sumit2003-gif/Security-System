import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FaSearch, FaEnvelope, FaShoppingCart } from "react-icons/fa";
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
    path: "/news-media",
    dropdown: [
      { label: "Blog", path: "/blog" },
      { label: "Blog Standard", path: "/blog-standard" },
      { label: "Gallery", path: "/gallery" },
    ]
  },
  { label: "Contacts", path: "/contacts" },
];

const Navbar = () => {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <nav className="bg-[#0e2235] w-full z-50 relative border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-3 relative">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src="https://demo.farost.net/wiseguard/wp-content/themes/wiseguard/assets/images/logo/logo-light.png"
            alt="WiseGuard"
            className="h-10 md:h-12"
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
                  `font-bold text-base lg:text-lg flex items-center gap-1 px-2 py-2 transition-colors
                   ${isActive ? "text-lime-400" : "text-white"}`
                }
              >
                {item.label}
                {item.dropdown && (
                  <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </NavLink>

              {/* Underline highlight */}
              <span
                className={`pointer-events-none absolute left-0 right-0 -bottom-[17px] h-1 bg-lime-400 transition-transform origin-left
                  ${openIdx === idx ? "scale-x-100" : "scale-x-0"}
                `}
                style={{ transition: 'transform 0.2s' }}
              ></span>

              {/* Dropdown */}
              {item.dropdown && openIdx === idx && (
                <div className="absolute left-0 top-full w-72 bg-white rounded shadow-lg py-4 z-50 border-t-2 border-lime-400">
                  <ul>
                    {item.dropdown.map((drop, dIdx) => (
                      <li key={dIdx}>
                        <NavLink
                          to={drop.path}
                          className={({ isActive }) =>
                            `flex items-center px-6 py-2 text-base border-b last:border-b-0 border-gray-100
                             ${isActive ? "text-lime-600 font-bold" : "text-[#22324a] hover:text-lime-600"}`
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
          {/* Example buttons (disabled for now) */}
          {/* <button className="text-white text-xl hover:text-lime-400 transition-colors">
            <FaSearch />
          </button>
          <button className="bg-white rounded-full p-2 text-[#0e2235] text-xl hover:bg-lime-400 hover:text-white transition-colors">
            <FaEnvelope />
          </button> */}
          <div className="relative">
            {/* <button className="text-white text-2xl hover:text-lime-400 transition-colors">
              <FaShoppingCart />
            </button> */}
            <span className="absolute -top-2 -right-2 bg-lime-400 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">0</span>
          </div>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button className="text-white text-2xl">
            <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
