import React from 'react'
import { Link } from 'react-router-dom'

const InfoCard1 = ({ image, label, title, description, buttonText = "Explore More" }) => {
  return (
        <div className="max-w-sm bg-white shadow-md rounded-lg overflow-hidden pb-[3%]">
      {/* Image */}
      <img src={image} alt={title} className="w-full h-1/2 object-cover" />

      {/* Content */}
      <div className="p-6  ">
        {/* Label Badge */}
        <div className='bg-white relative h-[40px]  -top-10 p-6 pb-0 -left-6'>
        <span className="absolute -top-5  inline-block border bg-[#AECA2E] text-white text-xs font-semibold px-3 py-2 rounded-sm mb-3">
          {label}
        </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-[#0B1C39] mb-3 -mt-10">{title}</h3>

        {/* Description */}
        <p className="text-gray-500 text-sm mb-3">{description}</p>

        {/* Button */}
        <Link to="/blog">
        <button className="border border-[#0B1C39] cursor-pointer text-[#0B1C39] font-semibold text-sm px-4 py-2 rounded hover:bg-[#0B1C39] hover:text-white transition flex items-center gap-1">
          {buttonText} <span>→</span>
        </button>
        </Link>
      </div>
    </div>

  )
}

export default InfoCard1
