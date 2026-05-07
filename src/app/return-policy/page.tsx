import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Return Policy | M-Swasth",
  description: "M-Swasth's return policy for services provided.",
};

export default function ReturnPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-text-dark mb-8">
            RETURN POLICY
          </h1>

          <div className="prose prose-sm max-w-none text-text-dark/80 leading-relaxed space-y-6">
            <p>
              We value our customers and are committed to providing a seamless and satisfactory experience. To ensure transparency and clear communication, we have outlined our policies regarding returns for the services we offer.
            </p>
            <p>
              <strong>No-Return Policy:</strong> We regret to inform our customers that, due to the nature of the services we provide, return policy doesn&apos;t apply.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
