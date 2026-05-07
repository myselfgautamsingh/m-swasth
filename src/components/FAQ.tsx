"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "What is M-Swasth E-Clinic?",
    answer:
  "E-Clinics are healthcare kiosks set up in rural and semi-urban areas, operated by qualified nurses (ANM/GNM). Patients visit the E-Clinic where the nurse conducts basic vitals tests (BP, temperature, blood sugar) and connects them with M-Swasth doctors via video consultation. Doctors diagnose, prescribe, and the patient receives treatment — all without traveling to a city hospital.",
  },
  {
    question: "How many specialities does M-Swasth covers?",
    answer:
      "M-Swasth covers 22+ medical specialities at no additional cost, including Paediatrics, General Medicine, Dental, Ortho, ENT, Cardiology, Gynaecology, Pulmonology, and Endocrinology.",
  },
  {
    question: "What are the regulatory compliances for M-Swasth?",
    answer:
      "M-Swasth is registered with the National Health Authority as a Health Facility Provider and with the Tele-Medicine Society of India. We fully comply with Telemedicine Regulation 2020 set by the Government of India.",
  },
  {
    question: "Are the Doctors Empanelled?",
    answer:
      "No — all 300+ M-Swasth doctors (MBBS and MD qualified) are full-time employees on our payroll, not empanelled. This means they work exclusively for M-Swasth, ensuring dedicated attention and thorough consultations for every patient.",
  },
  {
    question: "Is M-Swasth Doctor Consultation available in local vernacular?",
    answer:
      "Yes, M-Swasth consultations are available in 17 Indian languages including Hindi, Telugu, Tamil, Kannada, Malayalam, Bengali, Marathi, Gujarati, and more.",
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-gray-200 bg-gray-50/60">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-100/60 transition-colors cursor-pointer"
      >
        <span className="text-base font-medium text-text-dark pr-4">
          {question}
        </span>
        <ChevronUp
          className={`w-5 h-5 text-text-muted flex-shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-0" : "rotate-180"
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="px-6 pb-5 text-sm text-text-muted leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative w-full overflow-hidden">
      {/* Header image — determines section height */}
      <Image
        src="/faq.png"
        alt="Want to know something from us? — M-Swastha FAQ"
        width={1920}
        height={1080}
        className="w-full h-auto object-cover"
      />

      {/* FAQ accordion — absolutely positioned over the image */}
      <div className="absolute bottom-24 left-0 z-10 px-4 sm:px-6 lg:px-8 w-full max-h-[60%] overflow-y-auto">
        <div className="max-w-2xl rounded-2xl overflow-hidden border border-gray-200 divide-y divide-gray-200">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
