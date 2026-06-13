"use client";

import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 px-6 py-10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-xl font-semibold text-white">JVJ OPTICALS</h2>
          <p className="mt-3 text-sm">
            Jvj Opticals in Rajapalayam, Virudhunagar provides high-quality eye care services for patients of all ages, supported by a team of skilled professionals focused on patient-centered care.Their services include comprehensive eye exams, contact lens fittings, eyewear prescriptions, and surgical procedures to support overall eye health.Patients can choose from various packages based on their needs. Located near Thraupathi Amman Kovil, the clinic is easily accessible and accepts most major insurance plans along with flexible payment options.Jvj Opticals is a reliable choice for high-quality eye care services.
          </p>
        </div>

        {/* Links Section */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/services" className="hover:text-white">Services</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <p className="text-sm">Email: support@yourbrand.com</p>
          <p className="text-sm mt-1">Phone: +91 98765 43210</p>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-8 pt-5 text-center text-sm">
        © {new Date().getFullYear()} JVJ OPTICALS. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;