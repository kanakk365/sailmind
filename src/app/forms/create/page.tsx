"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronDown, Plus, Check, X, Circle } from "lucide-react";

// --- Types ---
type QuestionType = "multiple_choice" | "text_box" | "";

interface Question {
  id: number;
  text: string;
  type: QuestionType;
  options: string[];
}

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

// --- Main Page Component ---

export default function CreateFormPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Details, 2: Builder, 3: Preview
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Step 1 State
  const [formData, setFormData] = useState({
    formTitle: "",
    category: "",
    message: "",
  });

  // Step 2 State
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: 1,
      text: "",
      type: "" as QuestionType,
      options: [""],
    },
  ]);

  // --- Handlers ---

  const handleNextStep = () => {
    setStep((prev) => (prev + 1) as 1 | 2 | 3);
  };

  const handleBackStep = () => {
    if (step > 1) {
      setStep((prev) => (prev - 1) as 1 | 2 | 3);
    }
  };

  // Question Handlers
  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        id: questions.length + 1,
        text: "",
        type: "" as QuestionType,
        options: [""],
      },
    ]);
  };

  const updateQuestionText = (id: number, text: string) => {
    setQuestions(questions.map((q) => (q.id === id ? { ...q, text } : q)));
  };

  const updateQuestionType = (id: number, type: QuestionType) => {
    setQuestions(questions.map((q) => (q.id === id ? { ...q, type } : q)));
  };

  const addOption = (questionId: number) => {
    setQuestions(
      questions.map((q) =>
        q.id === questionId ? { ...q, options: [...q.options, ""] } : q
      )
    );
  };

  const updateOption = (
    questionId: number,
    optionIndex: number,
    text: string
  ) => {
    setQuestions(
      questions.map((q) =>
        q.id === questionId
          ? {
              ...q,
              options: q.options.map((opt, idx) =>
                idx === optionIndex ? text : opt
              ),
            }
          : q
      )
    );
  };

  const removeOption = (questionId: number, optionIndex: number) => {
    setQuestions(
      questions.map((q) =>
        q.id === questionId
          ? {
              ...q,
              options: q.options.filter((_, idx) => idx !== optionIndex),
            }
          : q
      )
    );
  };

  const handlePublishClick = () => {
    setShowConfirmModal(true);
  };

  const confirmPublish = () => {
    setShowConfirmModal(false);
    setShowSuccessModal(true);
    // Hide success modal after delay or keep it open until user navigates away
    // setTimeout(() => setShowSuccessModal(false), 2000);
  };

  // --- Renders ---

  const renderStep1 = () => (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 ">
      <h2 className="text-sm font-medium text-gray-700 mb-6 pb-4 border-b border-gray-100">
        Form details
      </h2>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Form Title
            </label>
            <input
              type="text"
              placeholder="Short heading (max 50 chars)"
              className="w-full px-4 py-3 rounded-lg bg-[#F3F9FA] border-none text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#1F9EBD]"
              value={formData.formTitle}
              onChange={(e) =>
                setFormData({ ...formData, formTitle: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Category
            </label>
            <div className="relative">
              <select
                className="w-full px-4 py-3 rounded-lg bg-[#F3F9FA] border-none text-sm text-black focus:outline-none focus:ring-1 focus:ring-[#1F9EBD] appearance-none cursor-pointer"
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

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Message ( content)
          </label>
          <textarea
            placeholder="Main content 200-250 Characters"
            rows={6}
            className="w-full px-4 py-3 rounded-lg bg-[#F3F9FA] border-none text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#1F9EBD] resize-none"
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
          />
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 ">
      <h2 className="text-sm font-medium text-gray-700 mb-6">Add Questions</h2>
      <div className="pb-4 border-b border-gray-100 mb-6"></div>

      <div className="space-y-8">
        {questions.map((question, index) => (
          <div
            key={question.id}
            className="bg-[#F8F9FA] p-6 rounded-lg space-y-4"
          >
            {/* Question Text */}
            <input
              type="text"
              placeholder={`${index + 1}. Type your question here`}
              className="w-full px-4 py-3 bg-white rounded-lg border border-gray-200 text-sm text-black focus:outline-none focus:ring-1 focus:ring-[#1F9EBD]"
              value={question.text}
              onChange={(e) => updateQuestionText(question.id, e.target.value)}
            />

            {/* Question Type */}
            <div className="w-full md:w-1/3">
              <div className="relative">
                <select
                  className="w-full px-4 py-3 bg-white rounded-lg border border-gray-200 text-sm text-black focus:outline-none focus:ring-1 focus:ring-[#1F9EBD] appearance-none cursor-pointer pr-10"
                  value={question.type}
                  onChange={(e) =>
                    updateQuestionType(
                      question.id,
                      e.target.value as QuestionType
                    )
                  }
                >
                  <option value="" disabled>
                    Choose the Question Type
                  </option>
                  <option value="multiple_choice">
                    Multiple choice question
                  </option>
                  <option value="text_box">Text Box</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>

            {/* Options for Multiple Choice */}
            {question.type === "multiple_choice" && (
              <div className="space-y-3 pl-4">
                {question.options.map((option, optIndex) => (
                  <div key={optIndex} className="flex items-center gap-3">
                    <Circle className="w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder={`Option ${optIndex + 1}`}
                      className="w-full md:w-1/2 px-4 py-2 bg-white rounded-lg border border-gray-200 text-sm text-black focus:outline-none focus:ring-1 focus:ring-[#1F9EBD]"
                      value={option}
                      onChange={(e) =>
                        updateOption(question.id, optIndex, e.target.value)
                      }
                    />
                    {question.options.length > 1 && (
                      <button
                        onClick={() => removeOption(question.id, optIndex)}
                        className="text-gray-400 hover:text-red-500"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}

                <button
                  onClick={() => addOption(question.id)}
                  className="px-4 py-2 rounded-lg bg-[#207191] text-white text-xs font-medium hover:bg-[#1a5b75] transition-colors mt-2"
                >
                  + Add Another Option
                </button>
              </div>
            )}

            {question.type === "text_box" && (
              <div className="pl-4">
                <div className="w-full md:w-1/2 px-4 py-2 bg-gray-100 rounded-lg border border-gray-200 text-sm text-gray-400 flex items-center gap-2">
                  = Text Box
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-end mt-6">
        <button
          onClick={addQuestion}
          className="px-6 py-2.5 rounded-lg bg-[#207191] text-white text-sm font-medium hover:bg-[#1a5b75] transition-colors"
        >
          + Add Another Question
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 ">
      <h2 className="text-sm font-medium text-gray-700 mb-6">
        Check the preview for your questions
      </h2>
      <div className="pb-4 border-b border-gray-100 mb-6"></div>

      <div className="space-y-8">
        {questions.map((question, index) => (
          <div
            key={question.id}
            className="bg-[#F8F9FA] p-6 rounded-lg space-y-4"
          >
            <p className="text-sm font-medium text-gray-900">
              {index + 1}. {question.text || "Untitled Question"} (
              {question.type === "multiple_choice" ? "Multiple choice" : "Text"}
              )
            </p>

            {question.type === "multiple_choice" ? (
              <div className="space-y-3">
                {question.options.map((option, optIndex) => (
                  <div
                    key={optIndex}
                    className="w-full px-4 py-3 bg-white rounded-lg border border-gray-200 text-sm text-gray-700"
                  >
                    {option || `Option ${optIndex + 1}`}
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="w-full px-4 py-3 bg-white rounded-lg border border-gray-200 text-sm text-gray-700">
                  Yes
                </div>
                <div className="w-full px-4 py-3 bg-white rounded-lg border border-gray-200 text-sm text-gray-700">
                  No
                </div>
                {/* NOTE: The design image for text-box preview shows Yes/No fields which implies it might be yes/no or the user typed those. 
                       However usually text box is an input. But in the uploaded image_2, the second question "1.Are safety life jackets available... (Text)" shows Yes / No input fields.
                       This is contradictory to standard "Text Box". 
                       But strictly following the image, I will render what looks like text inputs.
                       Wait, image 2, second question says "(Text)" but shows Yes/No blocks. This might be because the user typed "Yes" and "No" as placeholder? 
                       Actually, for a text box, it should likely be a single input area. 
                       BUT, if I look closely at image 2:
                       Question 1 (Multiple choice): Yes, No boxes.
                       Question 1 (Text): Yes, No boxes. 
                       This looks like the design might be static or I'm misinterpreting "Text". 
                       Let's stick to a generic Text Area for Text Box preview to be logical, or just renders empty white box. 
                       However, per USER INSTRUCTION "make create new form page just like this image", and looking at image 2, both look identical structure-wise.
                       I will render empty white boxes simulating answers.
                   */}
                <div className="w-full px-4 py-3 bg-white rounded-lg border border-gray-200 text-sm text-gray-400 min-h-[46px]">
                  Text Answer...
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      <ConfirmationModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={confirmPublish}
        title="Are you sure you want to Publish the Form?"
        confirmText="Yes"
        cancelText="Cancel"
      />

      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        message="Form Published Successfully!!"
      />

      {/* Header */}
      <div className="flex items-center gap-2">
        <Link
          href="/forms"
          className="flex items-center gap-2 text-black font-medium hover:underline w-fit cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <span className="text-black font-medium">
          {step === 1 && "Create New Form"}
          {step === 2 && "Form Builder"}
          {step === 3 && "Form Preview"}
        </span>
      </div>

      {step === 1 && renderStep1()}
      {step === 2 && renderStep2()}
      {step === 3 && renderStep3()}

      {/* Footer Buttons */}
      <div className="flex justify-end gap-3 mt-8">
        {step === 1 ? (
          <Link href="/forms">
            <button className="px-10 py-2.5 rounded-lg border border-[#1b6486] text-[#1b6486] text-sm font-medium hover:bg-cyan-50 cursor-pointer">
              Cancel
            </button>
          </Link>
        ) : (
          <button
            onClick={handleBackStep}
            className="px-10 py-2.5 rounded-lg border border-[#1b6486] text-[#1b6486] text-sm font-medium hover:bg-cyan-50 cursor-pointer"
          >
            Cancel
          </button>
        )}

        {step === 1 && (
          <button
            onClick={handleNextStep}
            className="px-10 py-2.5 rounded-lg text-white text-sm font-medium hover:opacity-90 cursor-pointer"
            style={{
              background: "linear-gradient(90deg, #1B6486 0%, #1F9EBD 100%)",
            }}
          >
            Next
          </button>
        )}
        {step === 2 && (
          <button
            onClick={handleNextStep}
            className="px-10 py-2.5 rounded-lg text-white text-sm font-medium hover:opacity-90 cursor-pointer"
            style={{
              background: "linear-gradient(90deg, #1B6486 0%, #1F9EBD 100%)",
            }}
          >
            Publish
          </button>
        )}
        {step === 3 && (
          <button
            onClick={handlePublishClick}
            className="px-10 py-2.5 rounded-lg text-white text-sm font-medium hover:opacity-90 cursor-pointer"
            style={{
              background: "linear-gradient(90deg, #1B6486 0%, #1F9EBD 100%)",
            }}
          >
            Publish
          </button>
        )}
      </div>
    </div>
  );
}
