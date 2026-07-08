
"use client";

import { useState } from "react";
import type { ChangeEvent } from "react";

const EnquiryForm = () => {
  const phoneNumber = "917034131207"; // 🔁 your number

  const [formData, setFormData] = useState({
    name: "",
    place: "",
    service: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const message = `Hi, I would like to enquire about your services.

Name: ${formData.name}
Place: ${formData.place}
Service: ${formData.service}`;

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
        <div className="min-h-screen flex items-center justify-center ">
    <div className="max-w-md mx-auto  p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold mb-4 text-center">
        Service Enquiry
      </h2>

      <div className="space-y-4">
        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          value={formData.name}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded-lg"
        />

        {/* Place */}
        <input
          type="text"
          name="place"
          placeholder="Your Place"
          required
          value={formData.place}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded-lg"
        />

        {/* Service */}
        <select
          name="service"
          required
          value={formData.service}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded-lg 
             bg-white text-black 
             dark:bg-black dark:text-white dark:border-gray-600"
        >
          <option value="">Select Service</option>
          <option value="Eye Checkup">Eye Checkup</option>
          <option value="Lens Replacement">Lens Replacement</option>
          <option value="Buy New Eyewear">Buy New Eyewear</option>
          <option value="Repair Eyewear">Repair Eyewear</option>
          <option value="Book Eye Specialist Session">
            Book Eye Specialist Session
          </option>
        </select>

        {/* ✅ REAL LINK BUTTON (THIS FIXES MOBILE ISSUE) */}
        <a
          href={whatsappUrl}
          className="block text-center bg-green-500 text-white py-2 rounded-lg"
        >
          Send Enquiry via WhatsApp
        </a>
      </div>
    </div>
    </div>
  );
};

export default EnquiryForm;
