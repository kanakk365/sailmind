"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronDown } from "lucide-react";

export default function CreateFormPage() {
  const [formData, setFormData] = useState({
    formTitle: "",
    category: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission or next step
    console.log("Next step with:", formData);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      {/* Header */}
      <Link
        href="/forms"
        className="flex items-center gap-2 text-black font-medium hover:underline w-fit cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
        Create New Form
      </Link>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 ">
        <h2 className="text-sm font-medium text-gray-700 mb-6 pb-4 border-b border-gray-100">
          Form details
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {/* Form Title */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Form Title
              </label>
              <input
                type="text"
                placeholder="Short heading (max 50 chars)"
                className="w-full px-4 py-3 rounded-lg bg-[#F3F9FA] border-none text-sm placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#1F9EBD]"
                value={formData.formTitle}
                onChange={(e) =>
                  setFormData({ ...formData, formTitle: e.target.value })
                }
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Category
              </label>
              <div className="relative">
                <select
                  className="w-full px-4 py-3 rounded-lg bg-[#F3F9FA] border-none text-sm text-gray-500 focus:outline-none focus:ring-1 focus:ring-[#1F9EBD] appearance-none cursor-pointer"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                >
                  <option value="" disabled>
                    18-24
                  </option>
                  <option value="inspection">Inspection</option>
                  <option value="audit">Audit</option>
                  <option value="survey">Survey</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Message ( content) */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Message ( content)
            </label>
            <textarea
              placeholder="Main content 200-250 Characters"
              rows={6}
              className="w-full px-4 py-3 rounded-lg bg-[#F3F9FA] border-none text-sm placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#1F9EBD] resize-none"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
            />
          </div>
        </form>
      </div>

      {/* Footer Buttons */}
      <div className="flex justify-end gap-3 mt-8">
        <Link href="/forms">
          <button className="px-10 py-2.5 rounded-lg border border-[#1b6486] text-[#1b6486] text-sm font-medium hover:bg-cyan-50 cursor-pointer">
            Cancel
          </button>
        </Link>
        <button
          onClick={handleSubmit}
          className="px-10 py-2.5 rounded-lg text-white text-sm font-medium hover:opacity-90 cursor-pointer"
          style={{
            background: "linear-gradient(90deg, #1B6486 0%, #1F9EBD 100%)",
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
