"use client";

import Image from "next/image";

const leaders = [
  {
    name: "Neeraj Maheshwari",
    role: "CEO & Co-Founder",
    image: "/leaders/neeraj.jpg",
    bio: "Neeraj Maheswari, the Co-Founder and CEO of M-Swasth, is a seasoned expert in Affordable Health, Inclusive Insurance, HealthTech, InsureTech, Digital Health, and Micro-Insurance. A distinguished speaker on global platforms, he brings a wealth of knowledge and proficiency to these domains. An alum of the University of Oxford, he envisions leveraging technology to narrow the healthcare delivery gap in India, making services more accessible and cost-effective.",
    education: "University of Oxford",
    experience: "HealthTech & InsureTech Expert",
    speciality: "Affordable Health & Digital Health",
  },
  {
    name: "Anurag Dod",
    role: "COO & Co-Founder",
    image: "/leaders/anurag.jpg",
    bio: "An entrepreneurial-minded leader with a proven track record in business growth, product development, and strategic management. Passionate about driving technological innovation. Founder of AdIQuity (acquired by Flipkart) and Guruji.com, a search engine pioneer. Extensive expertise in mobile advertising, digital marketing, search technologies, distributed systems, and data mining.",
    education: "MS, University of Michigan, Ann Arbor & BTech, IIT Delhi",
    experience: "Serial Entrepreneur & Tech Leader",
    speciality: "Product Development & Strategic Management",
  },
  {
    name: "Prakash Ranjan",
    role: "Co-Founder & Executive Director",
    image: "/leaders/prakash.jpg",
    bio: "Prakash co-founded a skill-based public-private microfinance company in India called PREJHA and scaled another startup, PARFI, to a valuation of approximately $10 million. He has extensive experience in fundraising and transforming startups from the idea phase into process-driven, scalable businesses.",
    education: "B-Tech & M-Tech, IITM | MBA, University of Oxford",
    experience: "Startup Scaling & Fundraising Expert",
    speciality: "Microfinance & Business Strategy",
  },
  {
    name: "Dr. Aswini Ashokan Naidu",
    role: "Medical Director, M-Swasth",
    image: "/leaders/aswini.jpg",
    bio: "A physician and healthcare entrepreneur with a decade of experience across pharmaceuticals, medical devices, healthcare technology, and clinical domains. She specializes in hospital management, P&L management, strategic planning, and co-founding innovative healthcare systems and projects.",
    education: "Physician & Healthcare Entrepreneur",
    experience: "10+ Years across Pharma, MedTech & HealthTech",
    speciality: "Hospital Management & Strategic Planning",
  },
];

export default function Leaders() {
  return (
    <section id="team" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Our Leadership
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-text-dark leading-tight">
            Meet Our <span className="text-primary">Leaders</span>
          </h2>
          <p className="mt-6 text-lg text-text-muted leading-relaxed">
            Visionaries driving M-Swastha&apos;s mission to transform
            preventive healthcare across India.
          </p>
        </div>

        {/* Leaders Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {leaders.map((leader) => (
            <div
              key={leader.name}
              className="group [perspective:1200px] h-[460px] cursor-pointer relative"
            >
              {/* Info page — sits flat behind, always visible when image flips away */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-primary to-primary-dark p-6 flex flex-col justify-between text-white z-0">
                <div>
                  <h3 className="text-xl font-bold">{leader.name}</h3>
                  <p className="text-white/80 text-sm font-semibold mt-1 mb-5">
                    {leader.role}
                  </p>
                  <p className="text-white/90 text-sm leading-relaxed">
                    {leader.bio}
                  </p>
                </div>

                <div className="flex flex-col gap-3 mt-6 pt-4 border-t border-white/20">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-white/60" />
                    <span className="text-xs text-white/80">
                      {leader.education}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-white/60" />
                    <span className="text-xs text-white/80">
                      {leader.experience}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-white/60" />
                    <span className="text-xs text-white/80">
                      {leader.speciality}
                    </span>
                  </div>
                </div>
              </div>

              {/* Image page — flips like a book page from right edge */}
              <div className="absolute inset-0 z-10 origin-left transition-transform duration-700 ease-in-out group-hover:[transform:rotateY(-180deg)] [transform-style:preserve-3d]">
                <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl overflow-hidden shadow-xl">
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-5">
                    <h3 className="text-white font-bold text-lg">
                      {leader.name}
                    </h3>
                    <p className="text-white/80 text-sm font-medium">
                      {leader.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
