"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import EnquiryModal from "./EnquiryModal";


const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const phoneNumber = "919745408088"; 
  const [open, setOpen] = useState(false); 
  const [formData, setFormData] = useState({ name: "", place: "", service: "", }); 
  const message = `Hi, I would like to enquire about your services. Name: ${formData.name} Place: ${formData.place} Service: ${formData.service}`; 
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent( message )}`; 
  const isFormValid = formData.name && formData.place && formData.service;

  return (
    
    <div>
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-black py-3 shadow-lg" : "bg-black py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-white font-bold text-xl">
          JVJ OPTICALS
        </div>


        {/* Desktop Button */}
        <button className=" border border-white text-white px-5 py-2 text-sm hover:bg-white hover:text-black transition"
        onClick={() => setOpen(true)}
        >
          ENQUIRE
        </button>

        
      </div>

      
    </header>
    <EnquiryModal
         open={open} onClose={() => setOpen(false)} 
         formData={formData} 
         setFormData={setFormData}
          whatsappUrl={whatsappUrl} 
          isFormValid={isFormValid}
           />
    </div>
  );
};

export default Navbar;