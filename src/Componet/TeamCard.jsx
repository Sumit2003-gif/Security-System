import React from 'react';

const TeamCard = ({ name, title, image }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden text-center max-w-xs mx-auto">
      <img src={image} alt={name} className="w-full h-auto object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-bold text-blue-900">{name}</h3>
        <p className="text-gray-500">{title}</p>
      </div>
    </div>
  );
};

export default TeamCard;
