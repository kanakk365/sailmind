"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  LayoutDashboard,
  Anchor,
  LayoutGrid,
  AlertCircle,
  Users,
  FileText,
  ChevronRight,
} from "lucide-react";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/" },
  { name: "Vessels", icon: Anchor, href: "/vessels" },
  { name: "Forms", icon: LayoutGrid, href: "/forms" },
  { name: "Defects", icon: AlertCircle, href: "/defects" },
  { name: "Users", icon: Users, href: "/users" },
  { name: "Inspection", icon: FileText, href: "/inspection" },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <div className="flex flex-col h-screen w-64 bg-white border-r border-gray-100 sticky top-0 left-0">
      {/* Logo */}
      <div className="p-6 flex items-center gap-2">
        <Image
          src="/logo.png"
          alt="SailMind"
          width={160}
          height={50}
          priority
        />
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          // Check if current path matches or starts with the item href
          // Special case: Dashboard (/) should only match exact path
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "text-white shadow-md"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              )}
              style={
                isActive
                  ? {
                      background:
                        "linear-gradient(90deg, #1B6486 0%, #1F9EBD 100%)",
                    }
                  : {}
              }
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-[#1F9EBD] flex items-center justify-center text-white font-bold">
            J
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-500">Welcome 👋</p>
            <p className="text-sm font-semibold text-gray-900 truncate">John</p>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </div>
      </div>
    </div>
  );
}
