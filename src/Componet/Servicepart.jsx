import React from 'react';
import SecurityCard from './ServiceCard';

const Servicepart = () => {
  return (
    <div className="py-16 px-4 md:px-12 bg-gray-50">
      {/* Section Header */}
      <div className="text-center mb-12 max-w-2xl mx-auto">
        <p className="text-blue-600 font-semibold uppercase tracking-wide">
          A Trusted Partner For Security Around The Globe
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mt-4 leading-tight">
          Protect Your Business With <br className="hidden md:block" />
          Our Unique Solutions
        </h1>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 ">
        <SecurityCard />
        <SecurityCard />
        <SecurityCard />
        <SecurityCard />
        <SecurityCard />
        <SecurityCard />
      </div>
    </div>
  );
};

export default Servicepart;
