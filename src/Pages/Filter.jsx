"use client";
import React, { useEffect } from "react";
import { MapPin, X } from "lucide-react"
import { usePropertyContext } from "@/contexts/listedProperties/ListedPropertiesContext";
import { useState } from "react";



const FilterSidebar = ({setShowFilter}) => {
    const {setPropertyCategory,setListingType,setMinPrice,setMaxPrice,propertyCategory,listingType,minPrice,maxPrice,handleResetFilters,handleApplyFilters,setLocation,location,propertyType,setPropertyType}=usePropertyContext();

    // useEffect(()=>{
    //   console.log("propertyType",propertyType);
      
    // },[propertyType])
//   
  return (
    <div className="mr-2 p-4 border border-gray-200   ">
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-semibold text-lg">Filters</h2>
         <button
                    onClick={() => setShowFilter(false)}
                    className=" text-gray-500 hover:text-black lg:hidden"
                  >
                    <X />
                  </button>
       
      </div>

      {/* Search */}
     <div className="relative mb-4 hidden lg:block">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                    value={location }
                   onChange={(e) => setLocation(e.target.value)}
                      placeholder="Enter city, area, locality..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />
                  </div>

     {/* Property Type Section */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium mb-2 text-gray-700">Property Type</h4>
                  <div className="grid grid-cols-2 gap-1">
                    <label className="flex items-center gap-2 text-sm cursor-pointer hover:bg-gray-50 p-1 rounded">
                      <input
                        type="radio"
                        value="Residential"
                        checked={propertyCategory === "Residential"}
                        onChange={(e) => {setPropertyCategory(e.target.value)
                          setPropertyType("")
                        }}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      Residential
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer hover:bg-gray-50 p-1 rounded">
                      <input
                        type="radio"
                        value="Commercial"
                        checked={propertyCategory === "Commercial"}
                        onChange={(e) => {setPropertyCategory(e.target.value)
                          setPropertyType("")
                        }}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      Commercial
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer hover:bg-gray-50 p-1 rounded col-span-2">
                      <input
                        type="radio"
                        value="Agriculture"
                        checked={propertyCategory === "Agriculture"}
                        onChange={(e) => {setPropertyCategory(e.target.value)
                          setPropertyType("")
                        }}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      Agriculture
                    </label>
                  </div>
                </div>
                {/* Property Sub-Type Suggestions */}
{propertyCategory!=="all" && (
  
  <div className="mb-4">
    <h4 className="text-sm font-medium mb-2 text-gray-700">Property Type</h4>
    <div className="flex flex-wrap gap-2">
      {(
        propertyCategory === "Residential"
          ? ["Flat", "House","Villa","1BHK", "2BHK", "3BHK","4BHK"]
          : propertyCategory === "Commercial"
          ? ["Office", "Shop", "Showroom", "Plot"]
          : propertyCategory === "Agriculture"
          ? ["Farm House", "Agricultural Land"]
          : []
      ).map((type) => (
        <button
          key={type}
          onClick={() => setPropertyType(type)}
          className={`px-4 py-1 text-sm rounded-full border 
            ${propertyType === type
              ? "bg-blue-600 text-white border-blue-600"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"}
          `}
        >
          {type}
        </button>
      ))}
    </div>
  </div>
)}



      {/* Listing Type */}
       <div className="mb-4">
                  <h4 className="text-sm font-medium mb-2 text-gray-700">Listing Type</h4>
                  <div className="grid grid-cols-2 gap-1">
                    <label className="flex items-center gap-2 text-sm cursor-pointer hover:bg-gray-50 p-1 rounded">
                      <input
                        type="radio"
                        value="sale"
                        checked={listingType === "sale"}
                        onChange={(e) => setListingType(e.target.value)}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      For Sale
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer hover:bg-gray-50 p-1 rounded">
                      <input
                        type="radio"
                        value="rent"
                        checked={listingType === "rent"}
                        onChange={(e) => setListingType(e.target.value)}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      For Rent
                    </label>
                  </div>
                </div>

      {/* Price Range */}
     <div className="mb-4">
                  <h4 className="text-sm font-medium mb-2 text-gray-700">Price Range</h4>
                  <div className="grid grid-cols-2 gap-1">
                    <label className="flex items-center gap-2 text-sm cursor-pointer hover:bg-gray-50 p-1 rounded">
                      <input
                        type="radio"
                        value="upto-50l"
                        checked={minPrice === "0" && maxPrice === "5000000"}
                        onChange={() => {
                          setMinPrice("0")
                          setMaxPrice("5000000")
                        }}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      Upto ₹50L
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer hover:bg-gray-50 p-1 rounded">
                      <input
                        type="radio"
                        value="under-1cr"
                        checked={minPrice === "0" && maxPrice === "10000000"}
                        onChange={() => {
                          setMinPrice("0")
                          setMaxPrice("10000000")
                        }}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      Upto ₹1 Cr
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer hover:bg-gray-50 p-1 rounded">
                      <input
                        type="radio"
                        value="1cr-2cr"
                        checked={minPrice === "10000000" && maxPrice === "20000000"}
                        onChange={() => {
                          setMinPrice("10000000")
                          setMaxPrice("20000000")
                        }}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                       ₹1 Cr-₹2 Cr
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer hover:bg-gray-50 p-1 rounded">
                      <input
                        type="radio"
                        value="2cr-3cr"
                        checked={minPrice === "20000000" && maxPrice === "30000000"}
                        onChange={() => {
                          setMinPrice("20000000")
                          setMaxPrice("30000000")
                        }}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      ₹2 Cr-₹3 Cr
                    </label>
                    <label className="flex items-center gap-2 text-sm  cursor-pointer hover:bg-gray-50 p-1 rounded">
                      <input
                        type="radio"
                        value="3cr-4cr"
                        checked={minPrice === "30000000" && maxPrice === "40000000"}
                        onChange={() => {
                          setMinPrice("30000000")
                          setMaxPrice("40000000")
                        }}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                       ₹3 Cr-₹4 Cr
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer hover:bg-gray-50 p-1 rounded">
                      <input
                        type="radio"
                        value="4cr-5cr"
                        checked={minPrice === "40000000" && maxPrice === "50000000"}
                        onChange={() => {
                          setMinPrice("40000000")
                          setMaxPrice("50000000")
                        }}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      ₹4 Cr-₹5 Cr
                    </label>
                    <label className="flex items-center gap-2 text-sm  cursor-pointer hover:bg-gray-50 p-1 rounded">
                      <input
                        type="radio"
                        value="above-5cr"
                        checked={minPrice === "50000000" && maxPrice === ""}
                        onChange={() => {
                          setMinPrice("50000000")
                          setMaxPrice("")
                        }}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      Above ₹5 Cr
                    </label>
                  </div>
                </div>

                 {/* Apply and Reset buttons */}
                <div className="flex gap-2 mt-6">
                  <button
                    onClick={()=>{handleApplyFilters()
                      setShowFilter(false)
                    }}
                    className="flex-1 bg-blue-600 text-white py-2 px-2 rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Apply Filters
                  </button>
                  <button
                    onClick={()=>{handleResetFilters()
                      setShowFilter(false)
                    }}
                    className="flex-1 border border-gray-300 bg-white text-gray-700 py-2 px-2 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    Reset
                  </button>
                </div>

    </div>
  );
};

export default FilterSidebar;