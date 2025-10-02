import React, { useState, useEffect } from 'react';

const Form = () => {
  const [formData, setFormData] = useState({
    homeOrBusiness: 'For Home',
    industry: 'Commercial Buildings',
    systemSize: 'Small (1-5 locations)',
    ownOrRent: "I'm representing occupant",
    email: '',
    phone: '',
    systemOfInterest: 'System Integration',
  });

  const [errors, setErrors] = useState({ email: false, phone: false });

  useEffect(() => {
    const savedData = localStorage.getItem('formData');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSystemInterestChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      systemOfInterest: e.target.value,
    }));
  };

  const validateForm = () => {
    let valid = true;
    let newErrors = { email: false, phone: false };

    if (!formData.email) {
      newErrors.email = true;
      valid = false;
    }
    if (!formData.phone) {
      newErrors.phone = true;
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Save form data to localStorage
      localStorage.setItem('formData', JSON.stringify(formData));

      alert('Form submitted!');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl p-10  rounded-sm text-[#0B1C39] font-sans">
      <h1 className="text-xl font-bold mb-4">Request A Quote</h1>
      <p className="text-sm mb-6">
        Please complete the form below, to request a quote, and we&apos;ll be in touch. Or you can call us{' '}
        <strong className="text-blue-900 cursor-pointer">010612445741</strong> and our specialists will provide the necessary help!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <label className="flex flex-col">
          Home Or Business?
          <select
            name="homeOrBusiness"
            value={formData.homeOrBusiness}
            onChange={handleChange}
            className="border cursor-pointer border-gray-300 rounded p-2 mt-1"
          >
            <option>For Home</option>
            <option>For Business</option>
          </select>
        </label>

        <label className="flex flex-col">
          Industry:
          <select
            name="industry"
            value={formData.industry}
            onChange={handleChange}
            className="border cursor-pointer border-gray-300 rounded p-2 mt-1"
          >
            <option>Commercial Buildings</option>
            <option>Industrial</option>
            <option>Residential</option>
          </select>
        </label>

        <label className="flex flex-col">
          System Size:
          <select
            name="systemSize"
            value={formData.systemSize}
            onChange={handleChange}
            className="border border-gray-300 cursor-pointer rounded p-2 mt-1"
          >
            <option>Small (1-5 locations)</option>
            <option>Medium (6-20 locations)</option>
            <option>Large (20+ locations)</option>
          </select>
        </label>

        <label className="flex flex-col">
          Own Or Rent?
          <select
            name="ownOrRent"
            value={formData.ownOrRent}
            onChange={handleChange}
            className="border cursor-pointer border-gray-300 rounded p-2 mt-1"
          >
            <option>I'm representing occupant</option>
            <option>I'm representing owner</option>
          </select>
        </label>

        <label className="flex flex-col col-span-1 md:col-span-1">
          Email Address
          <input
            type="email"
            name="email"
            placeholder="wiseguard@farost.net"
            value={formData.email}
            onChange={handleChange}
            className={`border rounded p-2 mt-1 ${
              errors.email ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.email && <span className="text-red-500 text-xs mt-1">Please fill out this field.</span>}
        </label>

        <label className="flex flex-col col-span-1 md:col-span-1">
          Phone Number
          <input
            type="tel"
            name="phone"
            placeholder="+55 654 541 17"
            value={formData.phone}
            onChange={handleChange}
            className={`border rounded p-2 mt-1 ${
              errors.phone ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.phone && <span className="text-red-500 text-xs mt-1">Please fill out this field.</span>}
        </label>
      </div>

      <fieldset className="mb-6">
        <legend className="mb-2 font-semibold">System Of Interest:</legend>
        <div className="flex flex-wrap gap-4">
          {[
            'Intrusion Detection',
            'Video Surveillance',
            'System Integration',
            'Monitoring',
            'Fire Detection',
            'Access Control',
            'Other',
          ].map((option) => (
            <label key={option} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="systemOfInterest"
                value={option}
                checked={formData.systemOfInterest === option}
                onChange={handleSystemInterestChange}
                className="cursor-pointer"
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="submit"
        className="bg-[#0B1C39] cursor-pointer text-white font-bold px-6 py-3 rounded hover:bg-blue-900 transition"
      >
        Submit Request →
      </button>
    </form>
  );
};

export default Form;
