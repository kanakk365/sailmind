"use client";

import React from "react";
import { Search, Bell } from "lucide-react";

export function Navbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center">
        <button className="p-2 rounded-full hover:bg-gray-100 text-gray-500 bg-white border border-gray-200 shadow-sm ml-[-46px] z-20">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            className="w-full h-10 pl-10 pr-4 bg-gray-50 rounded-full text-sm border-none focus:ring-1 focus:ring-gray-200 outline-none"
          />
        </div>

        <button className="relative p-2 text-gray-500 hover:bg-gray-50 rounded-full">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
            3
          </span>
        </button>

        <div className="w-8 h-8 rounded-full bg-[#1F9EBD] flex items-center justify-center text-white text-xs font-bold">
          J
        </div>
      </div>
    </header>
  );
}
