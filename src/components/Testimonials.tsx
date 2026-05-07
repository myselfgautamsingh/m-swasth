"use client";

const testimonials = [
  {
    name: "Ananya Reddy",
    role: "Working Professional",
    image: "/testimonials/ananya.jpg",
    comment:
      "M-Swastha made preventive healthcare so accessible for my family. The regular checkups and digital platform are a game-changer!",
  },
  {
    name: "Rahul Menon",
    role: "Small Business Owner",
    image: "/testimonials/rahul.jpg",
    comment:
      "The corporate health plan from M-Swastha has significantly improved employee wellness at our company. Highly recommended.",
  },
  {
    name: "Priya Iyer",
    role: "Homemaker",
    image: "/testimonials/priya.jpg",
    comment:
      "I love how easy it is to track my family's health records and book appointments. The support team is incredibly responsive.",
  },
  {
    name: "Dr. Suresh Patel",
    role: "Retired Physician",
    image: "/testimonials/suresh.jpg",
    comment:
      "As a doctor myself, I appreciate M-Swastha's focus on preventive care. Their technology-first approach is exactly what India needs.",
  },
  {
    name: "Kavitha Nair",
    role: "IT Professional",
    image: "/testimonials/kavitha.jpg",
    comment:
      "Claims processing was seamless and fast. I didn't have to worry about paperwork at all. Truly hassle-free experience.",
  },
  {
    name: "Arjun Sharma",
    role: "Freelancer",
    image: "/testimonials/arjun.jpg",
    comment:
      "Affordable plans with great coverage. M-Swastha understands what young professionals need from health insurance.",
  },
];

function TestimonialCard({
  name,
  role,
  comment,
}: {
  name: string;
  role: string;
  image: string;
  comment: string;
}) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <div className="flex-shrink-0 w-[360px] bg-white rounded-2xl p-6 shadow-md border border-border-light">
      <p className="text-text-muted leading-relaxed text-[15px] mb-5">
        &ldquo;{comment}&rdquo;
      </p>
      <div className="flex items-center gap-3 pt-4 border-t border-border-light">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white font-bold text-sm">
          {initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-text-dark">{name}</p>
          <p className="text-xs text-text-muted">{role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const doubled = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="py-20 bg-section-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-text-dark leading-tight">
            What Our <span className="text-primary">Customers</span> Say
          </h2>
          <p className="mt-6 text-lg text-text-muted leading-relaxed">
            Hear from the people whose lives have been transformed by
            M-Swastha&apos;s preventive healthcare solutions.
          </p>
        </div>
      </div>

      {/* Row 1 — scrolls left */}
      <div className="relative mb-6">
        <div className="flex gap-6 animate-scroll-left">
          {doubled.map((t, i) => (
            <TestimonialCard key={`row1-${i}`} {...t} />
          ))}
        </div>
      </div>

      {/* Row 2 — scrolls left slower, offset start */}
      <div className="relative">
        <div className="flex gap-6 animate-scroll-left-slow">
          {[...doubled].reverse().map((t, i) => (
            <TestimonialCard key={`row2-${i}`} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
