"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Anchor,
  AlertCircle,
  FileText,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Dummy Data
const taskData = [
  {
    name: "Safety Deck Checklist",
    assignees: "Ravi, John",
    date: "12 Oct 2025",
    recurrence: "Every 7 days",
  },
  {
    name: "Safety Deck Checklist",
    assignees: "Ravi, John",
    date: "12 Oct 2025",
    recurrence: "Every 7 days",
  },
  {
    name: "Safety Deck Checklist",
    assignees: "Ravi, John",
    date: "12 Oct 2025",
    recurrence: "Every 7 days",
  },
];

const defectData = [
  {
    name: "Engine Room Overheat",
    summary: "Temperature exc...",
    reporter: "Inspector John",
    assignee: "Crew Team 1",
    date: "14 Oct 2025",
  },
  {
    name: "Engine Room Overheat",
    summary: "Temperature exc...",
    reporter: "Inspector John",
    assignee: "Crew Team 1",
    date: "14 Oct 2025",
  },
  {
    name: "Engine Room Overheat",
    summary: "Temperature exc...",
    reporter: "Inspector John",
    assignee: "Crew Team 1",
    date: "14 Oct 2025",
  },
];

const formsData = [
  {
    name: "Engine Safety Audit v2",
    assignedTo: "Inspector Ravi",
    date: "10 Oct 2025",
  },
  {
    name: "Engine Safety Audit v2",
    assignedTo: "Inspector Ravi",
    date: "10 Oct 2025",
  },
  {
    name: "Engine Safety Audit v2",
    assignedTo: "Inspector Ravi",
    date: "10 Oct 2025",
  },
];

export default function VesselDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const [activeTab, setActiveTab] = useState<"tasks" | "defects" | "forms">(
    "tasks"
  );

  return (
    <div className="space-y-8">
      {/* Header / Back Link */}
      <div className="flex items-center gap-2">
        <Link
          href="/vessels"
          className="text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-lg font-medium text-gray-900">
          ARKA 1 — Vessel Overview
        </h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl ">
        <div className="bg-white p-6 rounded-xl border border-neutral-200 ">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-2 uppercase tracking-wide">
            <Anchor className="w-3 h-3" />
            Vessel Name
          </div>
          <div className="text-3xl text-gray-900">ARKA 1</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-neutral-200">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-2 uppercase tracking-wide">
            <AlertCircle className="w-3 h-3" />
            Total Defects
          </div>
          <div className="text-3xl text-gray-900">14</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-neutral-200">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-2 uppercase tracking-wide">
            <FileText className="w-3 h-3" />
            Total Audits
          </div>
          <div className="text-3xl text-gray-900">40</div>
        </div>
      </div>

      <div className="border-b border-neutral-200 mt-8">
        <div className="flex w-full">
          <button
            onClick={() => setActiveTab("tasks")}
            className={cn(
              "flex-1 pb-4 text-base font-medium text-center transition-colors relative cursor-pointer",
              activeTab === "tasks"
                ? "text-gray-900 border-b-4 border-[#1F9EBD]"
                : "text-gray-500 hover:text-gray-700"
            )}
          >
            Task Dashboard
          </button>
          <button
            onClick={() => setActiveTab("defects")}
            className={cn(
              "flex-1 pb-4 text-base font-medium text-center transition-colors relative cursor-pointer",
              activeTab === "defects"
                ? "text-gray-900 border-b-4 border-[#1F9EBD]"
                : "text-gray-500 hover:text-gray-700"
            )}
          >
            Defect Dashboard
          </button>
          <button
            onClick={() => setActiveTab("forms")}
            className={cn(
              "flex-1 pb-4 text-base font-medium text-center transition-colors relative cursor-pointer",
              activeTab === "forms"
                ? "text-gray-900 border-b-4 border-[#1F9EBD]"
                : "text-gray-500 hover:text-gray-700"
            )}
          >
            Forms Assigned
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          {activeTab === "tasks" && "Task Dashboard"}
          {activeTab === "defects" && "Defect Dashboard"}
          {activeTab === "forms" && "Forms Assigned"}
        </h2>

        <div className="overflow-x-auto min-h-[300px]">
          {activeTab === "tasks" && (
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600 rounded-l-lg">
                    Task Name
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600">
                    Assigned Inspectors
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600">
                    Assigned Date
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600">
                    Recurrence
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600 rounded-r-lg text-center">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {taskData.map((task, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-6 py-6 text-sm text-gray-900">
                      {task.name}
                    </td>
                    <td className="px-6 py-6 text-sm text-gray-600">
                      {task.assignees}
                    </td>
                    <td className="px-6 py-6 text-sm text-gray-600">
                      {task.date}
                    </td>
                    <td className="px-6 py-6 text-sm text-gray-600">
                      {task.recurrence}
                    </td>
                    <td className="px-6 py-6 text-center">
                      <Link href={`/vessels/${params.id}/tasks/tsk-10254`}>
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
          )}

          {activeTab === "defects" && (
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600 rounded-l-lg">
                    Defect Name
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600">
                    Summary
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600">
                    Reporter
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600">
                    Assignee
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600">
                    Reported Date
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600 rounded-r-lg text-center">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {defectData.map((defect, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-6 py-6 text-sm text-gray-900">
                      {defect.name}
                    </td>
                    <td className="px-6 py-6 text-sm text-gray-600">
                      {defect.summary}
                    </td>
                    <td className="px-6 py-6 text-sm text-gray-600">
                      {defect.reporter}
                    </td>
                    <td className="px-6 py-6 text-sm text-gray-600">
                      {defect.assignee}
                    </td>
                    <td className="px-6 py-6 text-sm text-gray-600">
                      {defect.date}
                    </td>
                    <td className="px-6 py-6 text-center">
                      <Link href={`/vessels/${params.id}/defects/def-0086`}>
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
          )}

          {activeTab === "forms" && (
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600 rounded-l-lg">
                    Form Name
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600">
                    Assigned To
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600">
                    Assigned Date
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600 rounded-r-lg text-center">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {formsData.map((form, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-6 py-6 text-sm text-gray-900">
                      {form.name}
                    </td>
                    <td className="px-6 py-6 text-sm text-gray-600">
                      {form.assignedTo}
                    </td>
                    <td className="px-6 py-6 text-sm text-gray-600">
                      {form.date}
                    </td>
                    <td className="px-6 py-6 text-center">
                      <Link href={`/vessels/${params.id}/forms/frm-0123`}>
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
          )}
        </div>

        <div className="flex items-center justify-between mt-8 pt-4">
          <span className="text-sm text-gray-500 font-medium">
            Showing 01 of 10
          </span>
          <div className="flex ">
            <button className="px-4 py-2 rounded-l-lg bg-[#1B6486] text-white hover:opacity-90 transition-opacity cursor-pointer">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="px-4 py-2 rounded-r-lg bg-[#1B6486] text-white hover:opacity-90 transition-opacity cursor-pointer">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
