import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | M-Swasth",
  description: "Get in touch with M-Swasth. Reach us by phone, email, or visit our corporate office in Gurugram.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16 bg-background">
        {/* Contact Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left - Contact Info */}
            <div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                GET IN TOUCH
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-text-dark mt-2 mb-8">
                Contact Us
              </h1>

              <div className="space-y-6">
                <div>
                  <p className="font-semibold text-text-dark">Phone:</p>
                  <a
                    href="tel:+918147914590"
                    className="text-primary hover:underline"
                  >
                    +91 8147914590
                  </a>
                </div>

                <div>
                  <p className="font-semibold text-text-dark">Email:</p>
                  <a
                    href="mailto:info@m-swasth.in"
                    className="text-primary hover:underline"
                  >
                    info@m-swasth.in
                  </a>
                </div>

                <div>
                  <p className="font-semibold text-text-dark">Address:</p>
                  <p className="text-text-muted leading-relaxed">
                    Corporate Office – 6th Floor, Tower A, VATIKA BUSINESS PARK,
                    Badshahpur Sohna Rd, near Open Tap, Vatika City, Block W,
                    Sector 49, Gurugram, Haryana 122018
                  </p>
                </div>
              </div>
            </div>

            {/* Right - Contact Form */}
            <ContactForm />
          </div>
        </div>

        {/* Corporate Office Map */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <h2 className="text-3xl font-bold text-text-dark mb-6">
            Corporate Office
          </h2>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.5787668498384!2d77.04078!3d28.412!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d229bfcffffff%3A0x2756e35631e3e80!2sVatika%20Business%20Park!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="M-Swasth Corporate Office Location"
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
