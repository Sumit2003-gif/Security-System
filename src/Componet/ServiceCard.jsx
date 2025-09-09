import React from 'react';

const SecurityCard = () => {
  return (
    <div className="max-w-md bg-white shadow-lg rounded-lg overflow-hidden">
      <div className="p-6 text-start">
        {/* Icon */}
        <div className="flex justify-start mb-4">
          {/* Replace with your SVG or icon component */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-12 h-12 text-blue-600"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4.5c2.485 0 4.5 2.015 4.5 4.5v6a4.5 4.5 0 11-9 0v-6c0-2.485 2.015-4.5 4.5-4.5z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.75 9.75L9.75 12M14.25 9.75L14.25 12"
            />
          </svg>
        </div>

        {/* Heading */}
        <h2 className="text-xl font-bold text-gray-800 mb-2">Smarter Business Security</h2>

        {/* Description */}
        <p className="text-gray-600 text-sm">
          Clever security system connects security, CCTV, lights, locks and more,
          for seamless automation and control offer more enhanced features, better
          security, and increased.
        </p>
      </div>

      {/* Image */}
      <img
        src="https://demo.farost.net/wiseguard/wp-content/uploads/slider-5-small.webp" // Replace with actual image path
        alt="Security Cameras"
        className="w-full h-48 object-cover"
      />
    </div>
  );
};

export default SecurityCard;
