import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Shipping Policy | M-Swasth",
  description: "M-Swasth's shipping policy — we offer services, not physical products.",
};

export default function ShippingPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-text-dark mb-8">
            SHIPPING POLICY
          </h1>

          <div className="prose prose-sm max-w-none text-text-dark/80 leading-relaxed space-y-6">
            <p>
              We value our customers and are committed to providing a seamless and satisfactory experience.
            </p>
            <p>
              To ensure transparency and clear communication, we have outlined our policies regarding shipping for the services we offer.
            </p>
            <p>
              <strong>Shipping Terms:</strong> As we exclusively offer services and not physical products, traditional shipping methods do not apply.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
