"use client";

import React from "react";
import Link from "next/link";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";

const vesselsData = [
  { name: "ARKA 1", defects: 13, audits: 60, updated: "21 Oct 2025" },
  { name: "ARKA 2", defects: 34, audits: 70, updated: "12 Oct 2025" },
  { name: "ARKA 3", defects: 14, audits: 23, updated: "10 Oct 2025" },
  { name: "ARKA 4", defects: 45, audits: 34, updated: "12 Nov 2025" },
  { name: "ARKA 5", defects: 23, audits: 12, updated: "09 Aug 2025" },
  { name: "ARKA 6", defects: 16, audits: 78, updated: "10 Jul 2025" },
  { name: "ARKA 7", defects: 45, audits: 67, updated: "11 Oct 2025" },
];

export default function VesselsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Vessels</h1>
          <p className="text-gray-500 mt-1">
            Overview of vessels, defects, audits , and ongoing classes.
          </p>
        </div>
        <Link href="/vessels/create">
          <button
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-medium shadow-md transition-shadow hover:shadow-lg cursor-pointer"
            style={{
              background: "linear-gradient(90deg, #1B6486 0%, #1F9EBD 100%)",
            }}
          >
            <Plus className="w-5 h-5" />
            Create Vessel
          </button>
        </Link>
      </div>

      {/* Content Card */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Vessels</h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="px-8 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider rounded-l-lg">
                  Vessel
                </th>
                <th className="px-8 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Defects
                </th>
                <th className="px-8 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Audits
                </th>
                <th className="px-8 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Last Updated
                </th>
                <th className="px-8 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider rounded-r-lg text-center">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {vesselsData.map((vessel) => (
                <tr
                  key={vessel.name}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-8 py-6 text-sm font-medium text-gray-900">
                    {vessel.name}
                  </td>
                  <td className="px-8 py-6 text-sm text-gray-600">
                    {vessel.defects}
                  </td>
                  <td className="px-8 py-6 text-sm text-gray-600">
                    {vessel.audits}
                  </td>
                  <td className="px-8 py-6 text-sm text-gray-600">
                    {vessel.updated}
                  </td>
                  <td className="px-8 py-6 text-center">
                    <Link
                      href={`/vessels/${vessel.name
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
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

        {/* Pagination Footer */}
        <div className="flex items-center justify-between mt-8 pt-4">
          <span className="text-sm text-gray-500 font-medium">
            Showing 01 of 10
          </span>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg bg-[#1B6486] text-white hover:opacity-90 transition-opacity cursor-pointer">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-lg bg-[#1B6486] text-white hover:opacity-90 transition-opacity cursor-pointer">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
