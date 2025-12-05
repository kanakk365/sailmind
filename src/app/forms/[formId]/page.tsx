"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, Check } from "lucide-react";

// --- Modals ---

function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  confirmText,
  cancelText,
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  confirmText: string;
  cancelText: string;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] h-screen w-screen flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg transform transition-all scale-100 opacity-100 flex flex-col items-center">
        <h3 className="text-lg font-medium text-gray-900 text-center mb-8">
          {title}
        </h3>
        <div className="flex gap-4 w-full justify-center">
          <button
            onClick={onClose}
            className="px-8 py-2.5 rounded-lg bg-[#d70000] text-white font-medium hover:bg-[#b00000] transition-colors shadow-sm cursor-pointer"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className="px-12 py-2.5 rounded-lg bg-[#207191] text-white font-medium hover:bg-[#1a5b75] transition-colors shadow-sm cursor-pointer"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

function SuccessModal({
  isOpen,
  onClose,
  message,
}: {
  isOpen: boolean;
  onClose: () => void;
  message: string;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] h-screen w-screen flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl shadow-xl p-12 w-full max-w-lg transform transition-all scale-100 opacity-100 flex flex-col items-center">
        <div className="w-16 h-16 rounded-full bg-[#207191] flex items-center justify-center mb-6">
          <Check className="w-8 h-8 text-white stroke-[3]" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 text-center">
          {message}
        </h3>
      </div>
    </div>
  );
}

export default function FormDetailsPage({
  params,
}: {
  params: { formId: string };
}) {
  const [showCloseModal, setShowCloseModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleCloseForm = () => {
    setShowCloseModal(true);
  };

  const confirmClose = () => {
    setShowCloseModal(false);
    setShowSuccessModal(true);
    setTimeout(() => setShowSuccessModal(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      <ConfirmationModal
        isOpen={showCloseModal}
        onClose={() => setShowCloseModal(false)}
        onConfirm={confirmClose}
        title="Are you sure you want to Close this Form?"
        confirmText="Yes"
        cancelText="Cancel"
      />

      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        message="Form Closed Successfully!!"
      />

      {/* Header */}
      <div>
        <Link
          href="/forms"
          className="flex items-center gap-2 text-black font-medium hover:underline w-fit cursor-pointer mb-2"
        >
          <ChevronLeft className="w-5 h-5" />
          Engine Room Safety Audi
        </Link>
        <p className="text-gray-500 text-sm ml-7">
          View all details about the form here
        </p>
      </div>

      {/* Form Information Block */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
        <h3 className="text-base font-semibold text-gray-900 mb-6">
          Form Information Block:
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-y-8 gap-x-4">
          <div>
            <p className="text-xs text-gray-400 mb-1">Type:</p>
            <p className="text-sm font-medium text-gray-900">Inspection</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Category:</p>
            <p className="text-sm font-medium text-gray-900">None</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Version:</p>
            <p className="text-sm font-medium text-gray-900">v1.0</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Category:</p>
            <p className="text-sm font-medium text-gray-900">Machinery</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Created By:</p>
            <p className="text-sm font-medium text-gray-900">John</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Last Updated:</p>
            <p className="text-sm font-medium text-gray-900">20 Nov 2025</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Status:</p>
            <p className="text-sm font-medium text-gray-900">In progress</p>
          </div>
        </div>
      </div>

      {/* Section Overview */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
        <h3 className="text-base font-semibold text-gray-900 mb-6">
          Section Overview:
        </h3>

        <div className="space-y-6">
          <div className="bg-[#F8F9FA] p-6 rounded-lg space-y-4">
            <p className="text-sm font-medium text-gray-900">
              1.Are safety life jackets available for all crew members?
              (Multiple choice)
            </p>
            <div className="space-y-3">
              <div className="w-full px-4 py-3 bg-white rounded-lg border border-gray-200 text-sm text-gray-700">
                Yes
              </div>
              <div className="w-full px-4 py-3 bg-white rounded-lg border border-gray-200 text-sm text-gray-700">
                No
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="flex justify-end gap-3 mt-8">
        <button
          onClick={handleCloseForm}
          className="px-8 py-2.5 rounded-lg bg-[#d70000] text-white text-sm font-medium hover:bg-[#b00000] cursor-pointer"
        >
          Close Form
        </button>
        <Link href="/forms/create">
          <button
            className="px-8 py-2.5 rounded-lg text-white text-sm font-medium hover:opacity-90 cursor-pointer"
            style={{
              background: "linear-gradient(90deg, #1B6486 0%, #1F9EBD 100%)",
            }}
          >
            Edit Form
          </button>
        </Link>
      </div>
    </div>
  );
}
