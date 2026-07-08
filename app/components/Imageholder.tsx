"use client";
import { useState } from "react";
import Image from "next/image";
import EnquiryModal from "./EnquiryModal";

const stats = [
  { value: "5000+", label: "Happy Customers" },
  { value: "10+", label: "Years of Service" },
  { value: "2000+", label: "Frames Collection" },
  { value: "50+", label: "Top Brands" },
  { value: "100%", label: "Quality Assurance" },
];

const Imageholder = () => {
  const phoneNumber = "9197454048088"; 
  const [open, setOpen] = useState(false); 
  const [formData, setFormData] = useState({ name: "", place: "", service: "", }); 
  const message = `Hi, I would like to enquire about your services. Name: ${formData.name} Place: ${formData.place} Service: ${formData.service}`; 
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent( message )}`; 
  const isFormValid = formData.name && formData.place && formData.service;
  return (
    <section className="relative w-full h-screen flex items-center justify-center text-white">
      
      {/* Background Image */}
      <Image
        src="/images/hero.webp"
        alt="Optical Shop"
        fill
        className="object-cover"
        priority
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-black via-black/80 to-purple-900/70" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        
        <h1 className="text-4xl md:text-6xl font-light mb-6">
          Clear Vision, Stylish You
        </h1>

        <p className="text-lg md:text-2xl text-gray-300 mb-10">
          Premium Eyewear • Free Eye Testing • Trusted Care
        </p>

        {/* Stats Row */}
        <div className="hidden md:flex justify-center items-center gap-6 text-gray-300 text-sm mb-10">
          {stats.map((item, index) => (
            <div key={index} className="flex items-center gap-6">
              
              <div className="text-center">
                <p className="text-2xl text-white font-semibold">
                  {item.value}
                </p>
                <p>{item.label}</p>
              </div>

              {index !== stats.length - 1 && (
                <div className="h-10 w-px bg-gray-500" />
              )}
            </div>
          ))}
        </div>

        {/* Mobile Stats */}
        <div className="md:hidden grid grid-cols-1 gap-4 mb-10 text-center">
          {stats.map((item, index) => (
            <div key={index} className="text-center">
              <p className="text-xl font-semibold">{item.value}</p>
              <p className="text-xs text-gray-400">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Button */}
        <button className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-md text-sm font-medium transition"
        onClick={() => setOpen(true)}
        >
          BOOK EYE TEST
        </button>
        <EnquiryModal
         open={open} onClose={() => setOpen(false)} 
         formData={formData} 
         setFormData={setFormData}
          whatsappUrl={whatsappUrl} 
          isFormValid={isFormValid}
           />
      </div>
    </section>
  );
};

export default Imageholder;