import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Grievance Redressal Policy | M-Swasth",
  description: "M-Swasth's grievance redressal mechanism for addressing user complaints and concerns.",
};

export default function GrievanceRedressalPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-text-dark mb-8">
            Grievance Redressal Policy
          </h1>

          <div className="prose prose-sm max-w-none text-text-dark/80 leading-relaxed space-y-6">
            <p>
              <strong>1.</strong> This grievance redressal policy (the &ldquo;Policy&rdquo;) sets out M-Swasth Solutions Private Limited (the &ldquo;Company&rdquo; or &ldquo;M-Swasth&rdquo; or &ldquo;We&rdquo; or &ldquo;Us&rdquo;) policy towards redressing grievances raised by users availing services and purchasing goods from the Company&apos;s website (&ldquo;User/s&rdquo; or &ldquo;You&rdquo;) from time to time.
            </p>

            {/* 2. Purpose */}
            <h2 className="text-xl font-bold text-text-dark mt-10">2. Purpose of the Policy</h2>
            <p>
              The purpose of this Policy is to establish a clear and structured mechanism for addressing user grievances and concerns in a timely and effective manner. The Policy functions attempt to ensure that:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>All users will be treated fairly and with respect at all times; and</li>
              <li>The Company will make every effort to resolve user grievances promptly, efficiently, and courteously.</li>
            </ul>

            {/* 3. Details */}
            <h2 className="text-xl font-bold text-text-dark mt-10">3. Details of the Company</h2>
            <p>
              The Company&apos;s details, including information about the Website and relevant contact details, are provided below. You may reach out to us using the details mentioned, and we will be happy to assist you.
            </p>
            <p>
              <strong>Legal Entity Name:</strong> M-Swasth Solutions Private Limited
            </p>
            <p>
              <strong>Registered Office &amp; Corporate Office:</strong> 6th Floor, Tower A, VATIKA BUSINESS PARK, Badshahpur Sohna Rd, near Open Tap, Vatika City, Block W, Sector 49, Gurugram, Haryana 122018.
            </p>
            <p>
              <strong>3.1. Name of the website &amp; application:</strong>{" "}
              <a href="https://m-swasth.in/" className="text-primary hover:underline">https://m-swasth.in/</a> &amp; m-swasth
            </p>
            <p>
              <strong>3.2. Nature of Service:</strong> Digital Healthcare Provider
            </p>

            {/* 4. Grievance Redressal Mechanism */}
            <h2 className="text-xl font-bold text-text-dark mt-10">4. Grievance Redressal Mechanism</h2>
            <p>
              For the purpose of this Policy, a &ldquo;grievance&rdquo; or &ldquo;complaint&rdquo; includes any communication from a User expressing dissatisfaction with the products or services offered through the Website. However, the following shall not be considered as grievances:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>complaints that are incomplete or not specific in nature;</li>
              <li>communications from Users in the form of suggestions;</li>
              <li>requests seeking guidance or explanations; or</li>
              <li>issues arising where a User has shared their details with unauthorized individuals, leading to financial loss.</li>
            </ul>

            <h3 className="text-lg font-bold text-text-dark mt-8">Level 1: Customer Support</h3>
            <p>Users may raise grievance through the following channel:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Phone:</strong> +91 8147914590</li>
              <li><strong>Email:</strong>{" "}<a href="mailto:info@m-swasth.in" className="text-primary hover:underline">info@m-swasth.in</a></li>
              <li><strong>Website/App Chat Support</strong></li>
            </ul>
            <p>
              The team shall respond to your query within 48 (Forty-eight) hours to 72 (Seventy-two) hours from the receipt of Your query.
            </p>

            <h3 className="text-lg font-bold text-text-dark mt-8">Level 2: Grievance Officer</h3>
            <p>
              If your query remains unresolved for 7 days after receipt of such a query at Level 1, You can contact the designated grievance officer (&ldquo;Grievance Officer&rdquo;). The Grievance Officer shall be responsible for Consumer grievance redressal in accordance with the grievance redressal mechanism provided in this Policy. You can contact our Grievance Officer through the below-mentioned details.
            </p>
            <div className="bg-white/80 rounded-xl p-6 border border-gray-200">
              <p><strong>Name:</strong> Jatin Arora</p>
              <p><strong>Email:</strong>{" "}<a href="mailto:grievance@m-swasth.in" className="text-primary hover:underline">grievance@m-swasth.in</a></p>
              <p><strong>Phone:</strong> 9217374686</p>
            </div>

            <ol className="list-[lower-alpha] pl-6 space-y-3 mt-4">
              <li>
                Once a User files a complaint or a grievance via email or telephonic communication on the channels specified above, the User will receive an acknowledgement of the grievance from the Grievance Officer, within 48 (forty-eight) hours.
              </li>
              <li>
                Each User who has filed a complaint with the Grievance Officer shall receive a Ticket ID for tracking the status of their grievance.
              </li>
              <li>
                The Grievance Officer will undertake best endeavors to redress the grievances of the Users expeditiously but in any case, grievances will be addressed within 1 (one) month from the date of receipt of the grievance.
              </li>
            </ol>

            {/* 5. Closure */}
            <h2 className="text-xl font-bold text-text-dark mt-10">5. Closure of Grievance</h2>
            <p>
              A grievance will be considered as disposed off and closed in any of the following instances, namely:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>where the complainant has communicated its acceptance of the response of the Grievance Officer / any other person associated with the Company; or</li>
              <li>where the complainant has not responded within thirty days of the receipt of the written response and has not raised any grievance or complaint in respect of the same subject.</li>
            </ul>
            <p className="text-xs text-text-muted italic mt-4">
              * The contact numbers displayed above shall be operational on Monday to Saturday from 10:00 AM to 06:30 PM only (excluding public holidays). You are requested to follow the IVR options.
            </p>

            {/* 6. Healthcare Disclaimer */}
            <h2 className="text-xl font-bold text-text-dark mt-10">6. Healthcare Disclaimer</h2>
            <p>
              The Company provides digital healthcare services based on information shared by Users. Such services do not substitute physical medical consultation where required.
            </p>
            <p>
              Any dissatisfaction relating to medical outcomes shall be addressed in accordance with applicable medical standards and regulations.
            </p>

            {/* 7. Data Privacy */}
            <h2 className="text-xl font-bold text-text-dark mt-10">7. Data Privacy and Confidentiality</h2>
            <p>
              All grievances involving personal or health-related data shall be handled in accordance with the Company&apos;s Privacy Policy and applicable data protection laws.
            </p>

            {/* 8. Governing Law */}
            <h2 className="text-xl font-bold text-text-dark mt-10">8. Governing Law and Jurisdiction</h2>
            <p>
              This Policy shall be governed by the laws of India and subject to the jurisdiction of courts in Gurugram, Haryana.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
