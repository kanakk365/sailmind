"use client";

import React from "react";
import Link from "next/link";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";

const formsData = [
  {
    name: "Engine Room Safety Audi",
    type: "Inspection Form",
    assignedTo: "Raj",
    version: "v1.0 (Published)",
    status: "In Progress",
  },
  {
    name: "Engine Room Safety Audi",
    type: "Inspection Form",
    assignedTo: "Raj",
    version: "v1.0 (Published)",
    status: "In Progress",
  },
  {
    name: "Engine Room Safety Audi",
    type: "Inspection Form",
    assignedTo: "Raj",
    version: "v1.0 (Published)",
    status: "In Progress",
  },
  {
    name: "Engine Room Safety Audi",
    type: "Inspection Form",
    assignedTo: "Raj",
    version: "v1.0 (Published)",
    status: "In Progress",
  },
  {
    name: "Engine Room Safety Audi",
    type: "Inspection Form",
    assignedTo: "Raj",
    version: "v1.0 (Published)",
    status: "In Progress",
  },
  {
    name: "Engine Room Safety Audi",
    type: "Inspection Form",
    assignedTo: "Raj",
    version: "v1.0 (Published)",
    status: "In Progress",
  },
  {
    name: "Engine Room Safety Audi",
    type: "Inspection Form",
    assignedTo: "Raj",
    version: "v1.0 (Published)",
    status: "In Progress",
  },
];

export default function FormsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Forms</h1>
          <p className="text-gray-500 mt-1">
            View all forms and manage assignments for vessels and inspectors.
          </p>
        </div>
        <Link href="/forms/create">
          <button
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-medium shadow-md transition-shadow hover:shadow-lg cursor-pointer"
            style={{
              background: "linear-gradient(90deg, #1B6486 0%, #1F9EBD 100%)",
            }}
          >
            <Plus className="w-5 h-5" />
            Create Form
          </button>
        </Link>
      </div>

      {/* Content Card */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Forms</h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="px-6 py-4 text-xs font-semibold text-gray-600 rounded-l-lg">
                  Form Name
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-600">
                  Type
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-600">
                  Assigned To
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-600">
                  Version
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-600">
                  Status
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-600 rounded-r-lg text-center">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {formsData.map((form, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-6 text-sm text-gray-600">
                    {form.name}
                  </td>
                  <td className="px-6 py-6 text-sm text-gray-600">
                    {form.type}
                  </td>
                  <td className="px-6 py-6 text-sm text-gray-600">
                    {form.assignedTo}
                  </td>
                  <td className="px-6 py-6 text-sm text-gray-600">
                    {form.version}
                  </td>
                  <td className="px-6 py-6 text-sm text-gray-600">
                    {form.status}
                  </td>
                  <td className="px-6 py-6 text-center">
                    <Link href="/forms/frm-123">
                      <button
                        className="px-6 py-2 rounded-lg text-white text-xs font-medium transition-shadow hover:shadow-md cursor-pointer"
                        style={{
                          background:
                            "linear-gradient(90deg, #1B6486 0%, #1F9EBD 100%)",
                        }}
                      >
                        View Details
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-8 pt-4">
          <span className="text-sm text-gray-500 font-medium">
            Showing 01 of 10
          </span>
          <div className="flex">
            <button className="px-4 py-2 rounded-l-lg bg-[#1B6486] text-white hover:opacity-90 transition-opacity cursor-pointer">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="px-4 py-2 rounded-r-lg bg-[#1B6486] text-white hover:opacity-90 transition-opacity border-l border-[#2aaacc] cursor-pointer">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
