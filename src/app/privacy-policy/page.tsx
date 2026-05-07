import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | M-Swasth",
  description: "Learn how M-Swasth collects, uses, and protects your personal information and sensitive health data.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-text-dark mb-8">
            PRIVACY POLICY
          </h1>

          <div className="prose prose-sm max-w-none text-text-dark/80 leading-relaxed space-y-6">
            <p>
              M-SWASTH Solutions Private Limited (&ldquo;us&rdquo;, &ldquo;we&rdquo;, or &ldquo;M-SWASTH&rdquo;, which also includes its affiliates) is the author and publisher of the internet resource www.m-swasth.in (&ldquo;Website&rdquo;) on the world wide web as well as the software and applications provided by M-SWASTH, including but not limited to the mobile application &lsquo;M-SWASTH&rsquo; (together with the Website, referred to as the &ldquo;Services&rdquo;).
            </p>

            <p>
              This privacy policy (&ldquo;Privacy Policy&rdquo;) explains how we collect, use, share, disclose and protect Personal information about the Users of the Services, including the Practitioners (as defined in the Terms of Use, which may be accessed via the following weblink https://M-SWASTH.com/privacy (the &ldquo;Terms of Use&rdquo;)), the End-Users (as defined in the Terms of Use), and the visitors of Website (jointly and severally referred to as &ldquo;you&rdquo; or &ldquo;Users&rdquo; in this Privacy Policy). We created this Privacy Policy to demonstrate our commitment to the protection of your privacy and your personal information. Your use of and access to the Services is subject to this Privacy Policy and our Terms of Use. Any capitalized term used but not defined in this Privacy Policy shall have the meaning attributed to it in our Terms of Use.
            </p>

            <p className="font-semibold text-text-dark uppercase text-sm">
              BY USING THE SERVICES OR BY OTHERWISE GIVING US YOUR INFORMATION, YOU WILL BE DEEMED TO HAVE READ, UNDERSTOOD AND AGREED TO THE PRACTICES AND POLICIES OUTLINED IN THIS PRIVACY POLICY AND AGREE TO BE BOUND BY THE PRIVACY POLICY. YOU HEREBY CONSENT TO OUR COLLECTION, USE AND SHARING, DISCLOSURE OF YOUR INFORMATION AS DESCRIBED IN THIS PRIVACY POLICY. WE RESERVE THE RIGHT TO CHANGE, MODIFY, ADD OR DELETE PORTIONS OF THE TERMS OF THIS PRIVACY POLICY, AT OUR SOLE DISCRETION, AT ANY TIME. IF YOU DO NOT AGREE WITH THIS PRIVACY POLICY AT ANY TIME, DO NOT USE ANY OF THE SERVICES OR GIVE US ANY OF YOUR INFORMATION. IF YOU USE THE SERVICES ON BEHALF OF SOMEONE ELSE (SUCH AS YOUR CHILD) OR AN ENTITY (SUCH AS YOUR EMPLOYER), YOU REPRESENT THAT YOU ARE AUTHORISED BY SUCH INDIVIDUAL OR ENTITY TO (I) ACCEPT THIS PRIVACY POLICY ON SUCH INDIVIDUAL&apos;S OR ENTITY&apos;S BEHALF, AND (II) CONSENT ON BEHALF OF SUCH INDIVIDUAL OR ENTITY TO OUR COLLECTION, USE AND DISCLOSURE OF SUCH INDIVIDUAL&apos;S OR ENTITY&apos;S INFORMATION AS DESCRIBED IN THIS PRIVACY POLICY.
            </p>

            {/* WHY THIS PRIVACY POLICY */}
            <h2 className="text-xl font-bold text-text-dark mt-10">WHY THIS PRIVACY POLICY?</h2>
            <p>This Privacy Policy is published in compliance with, inter alia:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Section 43A of the Information Technology Act, 2000;</li>
              <li>Regulation 4 of the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Information) Rules, 2011 (the &ldquo;SPI Rules&rdquo;);</li>
              <li>Regulation 3(1) of the Information Technology (Intermediaries Guidelines) Rules, 2011.</li>
            </ul>
            <p>This Privacy Policy states the following:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>The type of information collected from the Users, including Personal Information (as defined in paragraph 2 below) and Sensitive Personal Data or Information (as defined in paragraph 2 below) relating to an individual;</li>
              <li>The purpose, means and modes of collection, usage, processing, retention and destruction of such information; and</li>
              <li>How and to whom M-SWASTH will disclose such information.</li>
            </ul>

            {/* COLLECTION OF PERSONAL INFORMATION */}
            <h2 className="text-xl font-bold text-text-dark mt-10">COLLECTION OF PERSONAL INFORMATION</h2>
            <p>
              Generally some of the Services require us to know who you are so that we can best meet your needs. When you access the Services, or through any interaction with us via emails, telephone calls or other correspondence, we may ask you to voluntarily provide us with certain information that personally identifies you or could be used to personally identify you. You hereby consent to the collection of such information by M-SWASTH. Without prejudice to the generality of the above, information collected by us from you may include (but is not limited to) the following:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>contact data (such as your email address and phone number);</li>
              <li>demographic data (such as your gender, your date of birth and your pin code);</li>
              <li>data regarding your usage of the services and history of the appointments made by or with you through the use of Services;</li>
              <li>insurance data (such as your insurance carrier and insurance plan);</li>
              <li>other information that you voluntarily choose to provide to us (such as information shared by you with us through emails or letters).</li>
            </ul>
            <p>
              The information collected from you by M-SWASTH may constitute &lsquo;personal information&rsquo; or &lsquo;sensitive personal data or information&rsquo; under the SPI Rules.
            </p>
            <p>
              &ldquo;Personal Information&rdquo; is defined under the SPI Rules to mean any information that relates to a natural person, which, either directly or indirectly, in combination with other information available or likely to be available to a body corporate, is capable of identifying such person.
            </p>
            <p>
              The SPI Rules further define &ldquo;Sensitive Personal Data or Information&rdquo; of a person to mean personal information about that person relating to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>passwords;</li>
              <li>financial information such as bank accounts, credit and debit card details or other payment instrument details;</li>
              <li>physical, physiological and mental health condition;</li>
              <li>sexual orientation;</li>
              <li>medical records and history;</li>
              <li>biometric information;</li>
              <li>information received by body corporate under lawful contract or otherwise;</li>
              <li>visitor details as provided at the time of registration or thereafter; and</li>
              <li>call data records.</li>
            </ul>
            <p>
              M-SWASTH will be free to use, collect and disclose information that is freely available in the public domain without your consent.
            </p>

            {/* PRIVACY STATEMENTS */}
            <h2 className="text-xl font-bold text-text-dark mt-10">PRIVACY STATEMENTS</h2>

            <h3 className="text-lg font-bold text-text-dark mt-8">1. ALL USERS NOTE:</h3>
            <p>This section applies to all users.</p>

            <p><strong>1.1</strong> Accordingly, a condition of each User&apos;s use of and access to the Services is their acceptance of the Terms of Use, which also involves acceptance of the terms of this Privacy Policy. Any User that does not agree with any provisions of the same has the option to discontinue the Services provided by M-SWASTH immediately.</p>

            <p><strong>1.2</strong> An indicative list of information that M-SWASTH may require you to provide to enable your use of the Services is provided in the Schedule annexed to this Privacy Policy.</p>

            <p><strong>1.3</strong> All the information provided to M-SWASTH by a User, including Personal Information or any Sensitive Personal Data or Information, is voluntary. You understand that M-SWASTH may use certain information of yours, which has been designated as Personal Information or &lsquo;Sensitive Personal Data or Information&rsquo; under the SPI Rules, (a) for the purpose of providing you the Services, (b) for commercial purposes and in an aggregated or non-personally identifiable form for research, statistical analysis and business intelligence purposes, (c) for sale or transfer of such research, statistical or intelligence data in an aggregated or non-personally identifiable form to third parties and affiliates (d) for communication purpose so as to provide You a better way of booking appointments and for obtaining feedback in relation to the Practitioners and their practice, (e) debugging customer support related issues, (f) for the purpose of contacting you to complete any transaction if you do not complete a transaction after having provided us with your contact information in the course of completing such steps that are designed for completion of the transaction. M-SWASTH also reserves the right to use information provided by or about the End-User for the following purposes:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Publishing such information on the Website.</li>
              <li>Contacting End-Users for offering new products or services.</li>
              <li>Contacting End-Users for taking product and Service feedback.</li>
              <li>Analyzing software usage patterns for improving product design and utility.</li>
              <li>Analyzing anonymized practice information for commercial use.</li>
              <li>Processing payment instructions including those through independent third party service providers such as payment gateways, banking and financial institutions, pre-paid instrument and wallet providers for processing of payment transaction or deferral of payment facilities.</li>
            </ul>
            <p>
              If you have voluntarily provided your Personal Information to M-SWASTH for any of the purposes stated above, you hereby consent to such collection and use of such information by M-SWASTH. However, M-SWASTH shall not contact You on Your telephone number(s) for any purpose including those mentioned in this sub-section 4.1(iii), if such telephone number is registered with the Do Not Call registry (&ldquo;DNC Registry&rdquo;) under the PDPA without your express, clear and un-ambiguous written consent.
            </p>

            <p><strong>1.4</strong> Collection, use and disclosure of information which has been designated as Personal Information or &lsquo;Sensitive Personal Data or Information&rsquo; under the SPI Rules requires your express consent. By affirming your assent to this Privacy Policy, you provide your consent to such use, collection and disclosure as required under applicable law.</p>

            <p><strong>1.5</strong> M-SWASTH does not control or endorse the content, messages or information found in any Services and, therefore, M-SWASTH specifically disclaims any liability with regard to the Services and any actions resulting from your participation in any Services, and you agree that you waive any claims against M-SWASTH relating to same, and to the extent such waiver may be ineffective, you agree to release any claims against M-SWASTH relating to the same.</p>

            <p><strong>1.6</strong> You are responsible for maintaining the accuracy of the information you submit to us, such as your contact information provided as part of account registration. If your personal information changes, you may correct, delete inaccuracies, or amend information by making the change on our member information page or by contacting us through privacy@M-SWASTH.in. We will make good faith efforts to make requested changes in our then active databases as soon as reasonably practicable. If you provide any information that is untrue, inaccurate, out of date or incomplete (or becomes untrue, inaccurate, out of date or incomplete), or M-SWASTH has reasonable grounds to suspect that the information provided by you is untrue, inaccurate, out of date or incomplete, M-SWASTH may, at its sole discretion, discontinue the provision of the Services to you. There may be circumstances where M-SWASTH will not correct, delete or update your Personal Data, including (a) where the Personal Data is opinion data that is kept solely for evaluative purpose; and (b) the Personal Data is in documents related to a prosecution if all proceedings relating to the prosecution have not been completed.</p>

            <p><strong>1.7</strong> If you wish to cancel your account or request that we no longer use your information to provide you Services, contact us through info@M-SWASTH.in. We will retain your information for as long as your account with the Services is active and as needed to provide you the Services. We shall not retain such information for longer than is required for the purposes for which the information may lawfully be used or is otherwise required under any other law for the time being in force. After a period of time, your data may be anonymized and aggregated, and then may be held by us as long as necessary for us to provide our Services effectively, but our use of the anonymized data will be solely for analytic purposes. Please note that your withdrawal of consent, or cancellation of account may result in M-SWASTH being unable to provide you with its Services or to terminate any existing relationship M-SWASTH may have with you.</p>

            <p><strong>1.8</strong> If you wish to opt-out of receiving non-essential communications such as promotional and marketing-related information regarding the Services, please send us an email at info@M-SWASTH.in.</p>

            <p><strong>1.9</strong> Due to the communications standards on the Internet, when a User or the End-User or anyone who visits the Website, M-SWASTH automatically receives the URL of the site from which anyone visits. M-SWASTH also receives the Internet Protocol (IP) address of each User&apos;s computer (or the proxy server a User used to access the World Wide Web), User&apos;s computer operating system and type of web browser the User is using, email patterns, as well as the name of User&apos;s ISP. This information is used to analyze overall trends to help M-SWASTH improve its Service. The linkage between User&apos;s IP address and User&apos;s personally identifiable information is not shared with or disclosed to third parties. Notwithstanding the above, M-SWASTH may share and/or disclose some of the aggregate findings (not the specific data) in anonymized form (i.e., non-personally identifiable) with advertisers, sponsors, investors, strategic partners, and others in order to help grow its business.</p>

            <p><strong>1.10</strong> The Website uses temporary cookies to store certain (that is not sensitive personal data or information) that is used by M-SWASTH and its service providers for the technical administration of the Website, research and development, and for User administration. In the course of serving advertisements or optimizing services to its Users, M-SWASTH may allow authorized third parties to place or recognize a unique cookie on the User&apos;s browser. The cookies however, do not store any Personal Information of the User. You may adjust your internet browser to disable cookies. If cookies are disabled you may still use the Website, but the Website may be limited in the use of some of the features.</p>

            <p><strong>1.13</strong> This Privacy Policy applies to Services that are owned and operated by M-SWASTH. M-SWASTH does not exercise control over the sites displayed as search results or links from within its Services. These other sites may place their own cookies or other files on the Users&apos; computer, collect data or solicit personal information from the Users, for which M-SWASTH is not responsible or liable. Accordingly, M-SWASTH does not make any representations concerning the privacy practices or policies of such third parties or terms of use of such websites, nor does M-SWASTH guarantee the accuracy, integrity, or quality of the information, data, text, software, sound, photographs, graphics, videos, messages or other materials available on such websites. The inclusion or exclusion does not imply any endorsement by M-SWASTH of the website, the website&apos;s provider, or the information on the website. If you decide to visit a third party website linked to the Website, you do this entirely at your own risk. M-SWASTH encourages the User to read the privacy policies of that website.</p>

            <p><strong>1.14</strong> The Website may enable User to communicate with other Users or to post information to be accessed by others, whereupon other Users may collect such data. Such Users, including any moderators or administrators, are not authorized M-SWASTH representatives or agents, and their opinions or statements do not necessarily reflect those of M-SWASTH, and they are not authorized to bind M-SWASTH to any contract. M-SWASTH hereby expressly disclaims any liability for any reliance or misuse of such information that is made available by Users or visitors in such a manner.</p>

            <p><strong>1.15</strong> M-SWASTH does not collect information about the visitors of the Website from other sources, such as public records or bodies, or private organisations, save and except for the purposes of registration of the Users (the collection, use, storage and disclosure of which each End User must agree to under the Terms of Use in order for M-SWASTH to effectively render the Services).</p>

            <p><strong>1.16</strong> M-SWASTH maintains a strict &ldquo;No-Spam&rdquo; policy, which means that M-SWASTH does not intend to sell, rent or otherwise give your e-mail address to a third party without your consent.</p>

            <p><strong>1.17</strong> M-SWASTH has implemented best international market practices and security policies, rules and technical measures to protect the personal data that it has under its control from unauthorised access, improper use or disclosure, unauthorised modification and unlawful destruction or accidental loss. However, for any data loss or theft due to unauthorized access to the User&apos;s electronic devices through which the User avails the Services, M-SWASTH shall not be held liable for any loss whatsoever incurred by the User.</p>

            <p><strong>1.18</strong> M-SWASTH implements reasonable security practices and procedures and has a comprehensive documented information security programme and information security policies that contain managerial, technical, operational and physical security control measures that are commensurate with respect to the information being collected and the nature of M-SWASTH&apos;s business.</p>

            <p><strong>1.19</strong> M-SWASTH takes your right to privacy very seriously and other than as specifically stated in this Privacy Policy, will only disclose your Personal Information in the event it is required to do so by law, rule, regulation, law enforcement agency, governmental official, legal authority or similar requirements or when M-SWASTH, in its sole discretion, deems it necessary in order to protect its rights or the rights of others, to prevent harm to persons or property, to fight fraud and credit risk, or to enforce or apply the Terms of Use.</p>

            {/* PRACTITIONERS NOTE */}
            <h3 className="text-lg font-bold text-text-dark mt-8">2. PRACTITIONERS NOTE:</h3>
            <p>This section applies to all Practitioners.</p>

            <p><strong>2.1</strong> As part of the registration as well as the application creation and submission process that is available to Practitioners on M-SWASTH, certain information, including Personal Information or Sensitive Personal Data or Information is collected from the Practitioners.</p>

            <p><strong>2.2</strong> All the statements in this Privacy Policy apply to all Practitioners, and all Practitioners are therefore required to read and understand the privacy statements set out herein prior to submitting any Personal Information or Sensitive Personal Data or Information to M-SWASTH, failing which they are required to leave the Services, including the Website immediately.</p>

            <p><strong>2.3</strong> Practitioners&apos; personally identifiable information, which they choose to provide to M-SWASTH, is used to help the Practitioners describe and identify themselves. This information is exclusively owned by M-SWASTH. You will be the owner of your information and you consent to M-SWASTH collecting, using, processing and/or disclosing this information for the purposes hereinafter stated. M-SWASTH may use such information for commercial purposes and in an aggregated or non-personally identifiable form for research, statistical analysis and business intelligence purposes, and may sell or otherwise transfer such research, statistical or intelligence data in an aggregated or non-personally identifiable form to third parties and affiliates. M-SWASTH also reserves the right to use information provided by or about the Practitioner for the following purposes:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Publishing such information on the Website.</li>
              <li>Contacting Practitioners for offering new products or services subject to the telephone number registered with the DNC Registry.</li>
              <li>Contacting Practitioners for taking product feedback.</li>
              <li>Analyzing software usage patterns for improving product design and utility.</li>
              <li>Analyzing anonymized practice information including financial, and inventory information for commercial use.</li>
            </ul>

            <p><strong>2.4</strong> M-SWASTH automatically enables the listing of Practitioners&apos; information on its Website for every &lsquo;Doctor&rsquo; or &lsquo;Clinic&rsquo; added to a Practice using its software. The Practitioner information listed on Website is displayed when End-Users search for doctors on Website, and the Practitioner information listed on Website is used by End-Users to request for doctor appointments. Any personally identifiable information of the Practitioners listed on the Website is not generated by M-SWASTH and is provided to M-SWASTH by Practitioners who wish to enlist themselves on the Website, or is collected by M-SWASTH from the public domain. M-SWASTH displays such information on its Website on an as-is basis making no representation or warranty on the accuracy or completeness of the information. As such, we strongly encourage Practitioners to check the accuracy and completeness of their information from time to time, and inform us immediately of any discrepancies, changes or updates to such information. M-SWASTH will, however, take reasonable steps to ensure the accuracy and completeness of this information.</p>

            <p><strong>2.5</strong> M-SWASTH may also display information for Practitioners who have not signed up or registered for the Services, provided that the Practitioners have consented to M-SWASTH collecting, processing and/or disclosing their information on the Website. Such Practitioners are verified by M-SWASTH or its associates, and M-SWASTH makes every effort to capture accurate information for such Practitioners. However, M-SWASTH does not undertake any liability for any incorrect or incomplete information appearing on the Website for such Practitioners.</p>

            {/* END-USERS NOTE */}
            <h3 className="text-lg font-bold text-text-dark mt-8">3. END-USERS NOTE:</h3>
            <p>This section applies to all End-Users.</p>

            <p><strong>3.1</strong> As part of the registration/application creation and submission process that is available to End-Users on this Website, certain information, including Personal Information or Sensitive Personal Data or Information is collected from the End-Users.</p>

            <p><strong>3.2</strong> All the statements in this Privacy Policy apply to all End-Users, and all End-Users are therefore required to read and understand the privacy statements set out herein prior to submitting any Personal Information or Sensitive Personal Data or Information to M-SWASTH, failing which they are required to leave the M-SWASTH immediately.</p>

            <p><strong>3.3</strong> If you have inadvertently submitted any such information to M-SWASTH prior to reading the privacy statements set out herein, and you do not agree with the manner in which such information is collected, processed, stored, used or disclosed, then you may access, modify and delete such information by using options provided on the Website. In addition, you can, by sending an email to privacy@M-SWASTH.com, inquire whether M-SWASTH is in possession of your personal data, and you may also require M-SWASTH to delete and destroy all such information.</p>

            <p><strong>3.4</strong> End-Users&apos; personally identifiable information, which they choose to provide on the Website is used to help the End-Users describe/identify themselves. Other information that does not personally identify the End-Users as an individual, is collected by M-SWASTH from End-Users (such as, patterns of utilization described above) and is exclusively owned by M-SWASTH. M-SWASTH may also use such information in an aggregated or non-personally identifiable form for research, statistical analysis and business intelligence purposes, and may sell or otherwise transfer such research, statistical or intelligence data in an aggregated or non-personally identifiable form to third parties and affiliates. In particular, M-SWASTH reserves with it the right to use anonymized End-User demographics information and anonymized End-User health information for the following purposes:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Analyzing software usage patterns for improving product design and utility.</li>
              <li>Analyzing such information for research and development of new technologies.</li>
              <li>Using analysis of such information in other commercial product offerings of M-SWASTH.</li>
              <li>Sharing analysis of such information with third parties for commercial use.</li>
            </ul>

            <p><strong>3.5</strong> M-SWASTH will communicate with the End-Users through email, phone and notices posted on the Website or through other means available through the service, including text and other forms of messaging. The End-Users can change their e-mail and contact preferences at any time by logging into their &ldquo;Account&rdquo; at www.M-SWASTH.com and changing the account settings.</p>

            <p><strong>3.6</strong> At times, M-SWASTH conducts a User survey to collect information about End-Users&apos; preferences. These surveys are optional and if End-Users choose to respond, their responses will be kept anonymous. Similarly, M-SWASTH may offer contests to qualifying End-Users in which we ask for contact and demographic information such as name, email address and mailing address. The demographic information that M-SWASTH collects in the registration process and through surveys is used to help M-SWASTH improve its Services to meet the needs and preferences of End-Users.</p>

            <p><strong>3.7</strong> M-SWASTH may keep records of electronic communications and telephone calls received and made for making appointments or other purposes for the purpose of administration of Services, customer support, research and development and for better listing of Practitioners.</p>

            <p><strong>3.8</strong> All M-SWASTH employees and data processors, who have access to, and are associated with the processing of sensitive personal data or information, are obliged to respect the confidentiality of every End-Users&apos; Personal Information or Sensitive Personal Data and Information. M-SWASTH has put in place procedures and technologies as per good industry practices and in accordance with the applicable laws, to maintain security of all personal data from the point of collection to the point of destruction. Any third-party data processor to which M-SWASTH transfers Personal Data shall have to agree to comply with those procedures and policies, or put in place adequate measures on their own.</p>

            <p><strong>3.9</strong> M-SWASTH may also disclose or transfer End-Users&apos; personal and other information provided by a User, to a third party as part of reorganization or a sale of the assets of a M-SWASTH corporation division or company. Any third party to which M-SWASTH transfers or sells its assets to will have the right to continue to use the personal and other information that End-Users provide to us, in accordance with the Terms of Use.</p>

            <p><strong>3.10</strong> To the extent necessary to provide End-Users with the Services, M-SWASTH may provide their Personal Information to third party contractors who work on behalf of or with M-SWASTH to provide End-Users with such Services, to help M-SWASTH communicate with End-Users or to maintain the Website or independent third party service providers to process payment instructions including providing a payment deferral facility to End-Users in relation to the Services. These third-party service providers have access to information needed to process payments, but may not use it for other purposes. Generally these contractors do not have any independent right to share this information, however certain contractors who provide services on the Website, including the providers of online communications services, may use and disclose the personal information collected in connection with the provision of these Services in accordance with their own privacy policies. In such circumstances, you consent to us disclosing your Personal Information to contractors, solely for the intended purposes only.</p>

            {/* CASUAL VISITORS NOTE */}
            <h3 className="text-lg font-bold text-text-dark mt-8">4. CASUAL VISITORS NOTE:</h3>

            <p><strong>4.1</strong> No sensitive personal data or information is automatically collected by M-SWASTH from any casual visitors of this website, who are merely perusing the Website.</p>

            <p><strong>4.2</strong> Nevertheless, certain provisions of this Privacy Policy are applicable to even such casual visitors, and such casual visitors are also required to read and understand the privacy statements set out herein, failing which they are required to leave this Website immediately.</p>

            <p><strong>4.3</strong> If you, as a casual visitor, have inadvertently browsed any other page of this Website prior to reading the privacy statements set out herein, and you do not agree with the manner in which such information is obtained, collected, processed, stored, used, disclosed or retained, merely quitting this browser application should ordinarily clear all temporary cookies installed by M-SWASTH. All visitors, however, are encouraged to use the &ldquo;clear cookies&rdquo; functionality of their browsers to ensure such clearing / deletion, as M-SWASTH cannot guarantee, predict or provide for the behaviour of the equipment of all the visitors of the Website.</p>

            <p><strong>4.4</strong> You are not a casual visitor if you have willingly submitted any personal data or information to M-SWASTH through any means, including email, post or through the registration process on the Website. All such visitors will be deemed to be, and will be treated as, Users for the purposes of this Privacy Policy, and in which case, all the statements in this Privacy Policy apply to such persons.</p>

            {/* CONFIDENTIALITY AND SECURITY */}
            <h2 className="text-xl font-bold text-text-dark mt-10">CONFIDENTIALITY AND SECURITY</h2>

            <p><strong>1.</strong> Your Personal Information is maintained by M-SWASTH in electronic form on its equipment, and on the equipment of its employees. Such information may also be converted to physical form from time to time. M-SWASTH takes all necessary precautions to protect your personal information both online and off-line, and implements reasonable security practices and measures including certain managerial, technical, operational and physical security control measures that are commensurate with respect to the information being collected and the nature of M-SWASTH&apos;s business.</p>

            <p><strong>2.</strong> No administrator at M-SWASTH will have knowledge of your password. It is important for you to protect against unauthorized access to your password, your computer and your mobile phone. Be sure to log off from the Website when finished. M-SWASTH does not undertake any liability for any unauthorised use of your account and password. If you suspect any unauthorized use of your account, you must immediately notify M-SWASTH by sending an email to support@M-SWASTH.com. You shall be liable to indemnify M-SWASTH due to any loss suffered by it due to such unauthorized use of your account and password.</p>

            <p><strong>3.</strong> M-SWASTH makes all User information accessible to its employees, agents or partners and third parties only on a need-to-know basis, and binds only its employees to strict confidentiality obligations.</p>

            <p><strong>4.</strong> Part of the functionality of M-SWASTH is assisting the doctors to maintain and organise such information. M-SWASTH may, therefore, retain and submit all such records to the appropriate authorities, or to doctors who request access to such information.</p>

            <p><strong>5.</strong> Part of the functionality of the M-SWASTH is assisting the patients to access information relating to them. M-SWASTH may, therefore, retain and submit all such records to the relevant patients, or to their doctors.</p>

            <p><strong>6.</strong> Notwithstanding the above, M-SWASTH is not responsible for the confidentiality, security or distribution of your Personal Information by our partners and third parties outside the scope of our agreement with such partners and third parties. Further, M-SWASTH shall not be responsible for any breach of security or for any actions of any third parties or events that are beyond the reasonable control of M-SWASTH including but not limited to, acts of government, computer hacking, unauthorised access to computer data and storage device, computer crashes, breach of security and encryption, poor quality of Internet service or telephone service of the User etc.</p>

            {/* CHANGE TO PRIVACY POLICY */}
            <h2 className="text-xl font-bold text-text-dark mt-10">CHANGE TO PRIVACY POLICY</h2>
            <p>
              M-SWASTH may update this Privacy Policy at any time, with or without advance notice. In the event there are significant changes in the way M-SWASTH treats User&apos;s personally identifiable information, or in the Privacy Policy itself, M-SWASTH will display a notice on the Website or send Users an email, as provided for above, so that you may review the changed terms prior to continuing to use the Services. As always, if you object to any of the changes to our terms, and you no longer wish to use the Services, you may contact info@M-SWASTH.in to deactivate your account. Unless stated otherwise, M-SWASTH&apos;s current Privacy Policy applies to all information that M-SWASTH has about you and your account.
            </p>
            <p>
              If a User uses the Services or accesses the Website after a notice of changes has been sent to such User or published on the Website, such User hereby provides his/her/its consent to the changed terms.
            </p>

            {/* CHILDREN'S AND MINOR'S PRIVACY */}
            <h2 className="text-xl font-bold text-text-dark mt-10">CHILDREN&apos;S AND MINOR&apos;S PRIVACY</h2>
            <p>
              M-SWASTH strongly encourages parents and guardians to supervise the online activities of their minor children and consider using parental control tools available from online services and software manufacturers to help provide a child-friendly online environment. These tools also can prevent minors from disclosing their name, address, and other personally identifiable information online without parental permission. Although the M-SWASTH Website and Services are not intended for use by minors, M-SWASTH respects the privacy of minors who may inadvertently use the internet or the mobile application.
            </p>

            {/* CONSENT TO THIS POLICY */}
            <h2 className="text-xl font-bold text-text-dark mt-10">CONSENT TO THIS POLICY</h2>
            <p>
              You acknowledge that this Privacy Policy is a part of the Terms of Use of the Website and the other Services, and you unconditionally agree that becoming a User of the Website and its Services signifies your (i) assent to this Privacy Policy, and (ii) consent to M-SWASTH using, collecting, processing and/or disclosing your Personal Information in the manner and for the purposes set out in this Privacy Policy. Your visit to the Website and use of the Services is subject to this Privacy Policy and the Terms of Use.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
