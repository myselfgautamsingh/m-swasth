import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Refund Policy | M-Swasth",
  description: "Understand M-Swasth's policy cancellation and premium refund process.",
};

export default function RefundPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-text-dark mb-8">
            REFUND POLICY
          </h1>

          <div className="prose prose-sm max-w-none text-text-dark/80 leading-relaxed space-y-6">
            <p>
              Policy Cancellation will be initiated upon mail confirmation from the authorised person/policy holder.
            </p>
            <p>
              Policy cancellation will be processed in T+3 days on receipt of the mail and the refund will be initiated on the same day.
            </p>
            <p>
              Overall cancellation and premium refund will be processed in T+7 days from the date of request to the source account.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
