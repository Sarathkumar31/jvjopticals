
"use client";

import type { ChangeEvent } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  formData: {
    name: string;
    place: string;
    service: string;
  };
  setFormData: any;
  whatsappUrl: string;
  isFormValid: string;
};

const EnquiryModal = ({
  open,
  onClose,
  formData,
  setFormData,
  whatsappUrl,
  isFormValid,
}: Props) => {
  if (!open) return null;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev: any) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay (click to close) */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="relative bg-white dark:bg-gray-900 p-6 rounded-xl w-[90%] max-w-md z-10"
        onClick={(e) => e.stopPropagation()} // 🚨 prevents closing when clicking inside
      >
        <h2 className="text-xl font-semibold mb-4 text-center dark:text-white">
          Service Enquiry
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-lg dark:bg-gray-800 dark:text-white"
          />

          <input
            type="text"
            name="place"
            placeholder="Your Place"
            value={formData.place}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-lg dark:bg-gray-800 dark:text-white"
          />

          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-lg dark:bg-gray-800 dark:text-white"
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

          <a
            href={isFormValid ? whatsappUrl : "#"}
            className={`block text-center py-2 rounded-lg text-white ${
              isFormValid
                ? "bg-green-500"
                : "bg-gray-400 pointer-events-none"
            }`}
          >
            Send via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default EnquiryModal;