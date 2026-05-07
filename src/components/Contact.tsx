"use client";

import Image from "next/image";
import { useState } from "react";

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const mailtoLink = `mailto:info@m-swasth.in?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;
      window.open(mailtoLink, "_blank");
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative w-full">
      {/* Background image */}
      <Image
        src="/contact.png"
        alt="Contact Us — M-Swastha"
        width={1920}
        height={1080}
        className="w-full h-auto object-cover"
      />

      {/* Form overlaid on the image — positioned right side */}
      <div className="absolute inset-0 flex items-center justify-start px-8 sm:px-12 lg:px-24">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-sm">
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            placeholder="Your Name"
            className="w-full px-5 py-3.5 rounded-full border border-gray-200 bg-white text-text-dark placeholder:text-text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm shadow-sm"
          />
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            placeholder="Your Email"
            className="w-full px-5 py-3.5 rounded-full border border-gray-200 bg-white text-text-dark placeholder:text-text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm shadow-sm"
          />
          <input
            type="text"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            required
            placeholder="Subject"
            className="w-full px-5 py-3.5 rounded-full border border-gray-200 bg-white text-text-dark placeholder:text-text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm shadow-sm"
          />
          <textarea
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            required
            rows={4}
            placeholder="Message"
            className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-white text-text-dark placeholder:text-text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm resize-none shadow-sm"
          />
          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full py-3.5 rounded-lg bg-primary text-white font-bold text-sm uppercase tracking-wider hover:bg-primary-dark transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === "submitting" ? "Sending..." : "Send"}
          </button>
          {status === "success" && (
            <p className="text-green-600 text-xs font-medium text-center mt-2">
              Your message has been prepared. Please send it from your email client.
            </p>
          )}
          {status === "error" && (
            <p className="text-red-600 text-xs font-medium text-center mt-2">
              Something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
