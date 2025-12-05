"use client";

import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

const data = [
  { name: "Major", value: 65, color: "#1B6486" },
  { name: "Critical", value: 25, color: "#1F9EBD" },
  { name: "Minor", value: 10, color: "#E2E8F0" },
];

const recentActivities = [
  { text: "Form submitted by Inspector Ravi - ARKA 2", date: "12 Nov , 2025" },
  { text: "New defect reported - Engine Room - ARKA 1", date: "12 Nov , 2025" },
  { text: "Task assigned to Inspector John", date: "12 Nov , 2025" },
  { text: "Defect resolved - pending approval", date: "12 Nov , 2025" },
];

const vessels = [
  { name: "ARKA 1", defects: 13, audits: 60, updated: "21 Oct 2025" },
  { name: "ARKA 2", defects: 34, audits: 70, updated: "12 Oct 2025" },
  { name: "ARKA 3", defects: 23, audits: 67, updated: "11 Oct 2025" },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">
          Overview of vessels, defects , audits , and ongoing classes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (Cards + Activities) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Top Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12l2-3 8-1 2 3" />
                  <path d="M2 19h20" />
                  <path d="M12 5l-2 3h4l-2-3z" />
                </svg>
                Total Vessels
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-gray-900">12</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                  <ArrowUpRight className="w-3 h-3 mr-1" />
                  28.4%
                </span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                Open defects
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-gray-900">14</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                  <ArrowDownRight className="w-3 h-3 mr-1" />
                  12.6%
                </span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
                Completed Audits
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-gray-900">119</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                  <ArrowUpRight className="w-3 h-3 mr-1" />
                  3.1%
                </span>
              </div>
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div
              className="px-6 py-4 border-b border-gray-100 text-white"
              style={{
                background: "linear-gradient(90deg, #1B6486 0%, #1F9EBD 100%)",
              }}
            >
              <h3 className="font-semibold text-sm">Recent activities</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {recentActivities.map((activity, i) => (
                <div
                  key={i}
                  className="px-6 py-4 flex items-center justify-between hover:bg-gray-50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#1B6486]"></div>
                    <span className="text-sm font-medium text-gray-700">
                      {activity.text}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400">{activity.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center h-full">
          <h3 className="text-sm font-medium text-gray-700 self-start mb-4">
            Defect Severity
          </h3>
          <div className="flex-1 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={0}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-col justify-center items-center gap-3 w-full mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#1F9EBD]"></div>
              <span className="text-sm text-gray-600">Critical</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#1B6486]"></div>
              <span className="text-sm text-gray-600">Major</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#E2E8F0]"></div>
              <span className="text-sm text-gray-600">Minor</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Vessels Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-gray-900">Vessels</h3>
          <button
            className="px-4 py-2 rounded-lg text-white text-sm font-medium transition-shadow hover:shadow-md cursor-pointer"
            style={{
              background: "linear-gradient(90deg, #1B6486 0%, #1F9EBD 100%)",
            }}
          >
            View all
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 rounded-l-lg">
                  Vessel
                </th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500">
                  Defects
                </th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500">
                  Audits
                </th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 rounded-r-lg text-right">
                  Last Updated
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {vessels.map((vessel) => (
                <tr key={vessel.name} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {vessel.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {vessel.defects}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {vessel.audits}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 text-right">
                    {vessel.updated}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
