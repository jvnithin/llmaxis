import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How LLM Axis Private Limited collects, uses, stores, and protects personal information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 pt-36 pb-16 text-gray-800 text-sm leading-relaxed">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>

      <p className="text-gray-600 mb-6 font-medium">
        <strong>Last Updated:</strong> 1 November 2026
      </p>

      <div className="space-y-6">
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">1. Introduction</h2>
          <p className="mb-3">
            LLM Axis Private Limited (&quot;LLM Axis&quot;, &quot;Company&quot;, &quot;we&quot;,
            &quot;our&quot; or &quot;us&quot;) respects your privacy and is committed to protecting
            the personal information of individuals who visit our website, register for our
            programs, participate in our communities or use our services.
          </p>
          <p className="mb-3">
            This Privacy Policy explains how we collect, use, store, process, disclose and
            protect personal information.
          </p>
          <p>
            This policy applies to users accessing{" "}
            <a
              href="https://www.llmaxis.in"
              className="text-blue-600 hover:underline font-medium"
            >
              https://www.llmaxis.in
            </a>{" "}
            and all associated services, programs, learning platforms and digital resources
            operated by LLM Axis.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            2. Information We Collect
          </h2>
          <p className="mb-3">
            Depending on how you interact with our services, we may collect the following
            categories of information.
          </p>

          <h3 className="font-semibold text-gray-900 mb-2">A. Personal Information</h3>
          <ul className="list-disc pl-5 space-y-1 mb-4">
            <li>Full name.</li>
            <li>Email address.</li>
            <li>Mobile number.</li>
            <li>Country and city of residence.</li>
            <li>Educational background.</li>
            <li>College or university details.</li>
            <li>Professional information.</li>
            <li>Employment and experience details.</li>
          </ul>

          <h3 className="font-semibold text-gray-900 mb-2">
            B. Program and Learning Information
          </h3>
          <ul className="list-disc pl-5 space-y-1 mb-4">
            <li>Program enrollment details.</li>
            <li>Attendance and participation records.</li>
            <li>Assignment and project submissions.</li>
            <li>Assessment results.</li>
            <li>Learning progress.</li>
            <li>Certificates and completion records.</li>
          </ul>

          <h3 className="font-semibold text-gray-900 mb-2">C. Payment Information</h3>
          <p className="mb-2">We may collect or receive:</p>
          <ul className="list-disc pl-5 space-y-1 mb-3">
            <li>Payment transaction references.</li>
            <li>Payment status.</li>
            <li>Invoice and billing details.</li>
            <li>Enrollment and purchase history.</li>
          </ul>
          <p className="mb-4">
            Payments may be processed through authorized third-party payment gateways. We do
            not intend to store complete card numbers, CVV codes or sensitive banking
            credentials on our own systems.
          </p>

          <h3 className="font-semibold text-gray-900 mb-2">
            D. Career and Employment Information
          </h3>
          <p className="mb-2">
            Where individuals voluntarily participate in our career support, recruitment or
            placement assistance initiatives, we may collect:
          </p>
          <ul className="list-disc pl-5 space-y-1 mb-4">
            <li>Resume and CV.</li>
            <li>Technical skills.</li>
            <li>Educational qualifications.</li>
            <li>Work experience.</li>
            <li>Employment preferences.</li>
            <li>Portfolio and project details.</li>
            <li>Career interests.</li>
            <li>Location and work authorization information, where relevant and voluntarily provided.</li>
          </ul>

          <h3 className="font-semibold text-gray-900 mb-2">E. Technical Information</h3>
          <p className="mb-2">
            When users access our website and digital platforms, we may collect:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>IP address.</li>
            <li>Browser and device information.</li>
            <li>Website usage information.</li>
            <li>Cookies and similar technologies.</li>
            <li>Login and session information.</li>
            <li>Platform activity and diagnostic information.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            3. How We Use Your Information
          </h2>
          <p className="mb-2">
            LLM Axis may use collected information for the following purposes:
          </p>
          <ul className="list-disc pl-5 space-y-1 mb-3">
            <li>Processing registrations and program enrollments.</li>
            <li>Providing learning services and educational resources.</li>
            <li>Managing live sessions and LMS access.</li>
            <li>Communicating program updates and announcements.</li>
            <li>Processing payments and issuing invoices.</li>
            <li>Providing mentorship and career support.</li>
            <li>Improving our programs, website and services.</li>
            <li>Conducting assessments and maintaining learner records.</li>
            <li>Responding to queries and support requests.</li>
            <li>Communicating relevant events, workshops and opportunities.</li>
            <li>Preventing fraud, unauthorized access and misuse.</li>
            <li>Meeting legal, regulatory and compliance requirements.</li>
          </ul>
          <p>
            Marketing communications will be handled in accordance with applicable consent and
            opt-out requirements.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            4. Sharing Information with Third Parties
          </h2>
          <p className="mb-3">
            LLM Axis may share relevant information with trusted third parties when necessary
            to deliver our services.
          </p>
          <p className="mb-3">These may include:</p>

          <h3 className="font-semibold text-gray-900 mb-2">
            A. Technology and Service Providers
          </h3>
          <ul className="list-disc pl-5 space-y-1 mb-4">
            <li>Payment gateways.</li>
            <li>Learning Management System providers.</li>
            <li>Cloud hosting providers.</li>
            <li>Website infrastructure providers.</li>
            <li>Email and communication platforms.</li>
            <li>Video conferencing platforms.</li>
          </ul>

          <h3 className="font-semibold text-gray-900 mb-2">
            B. Staffing and Recruitment Partners
          </h3>
          <p className="mb-3">
            LLM Axis may collaborate with staffing companies, recruitment organizations,
            employers and hiring partners to facilitate career opportunities for learners.
          </p>
          <p className="mb-3">
            Where a learner voluntarily opts into career or recruitment support, relevant
            profile information, such as resumes, technical skills, qualifications and
            experience, may be shared with appropriate hiring partners for recruitment-related
            purposes.
          </p>
          <p className="mb-3">
            We will seek the necessary consent or other lawful basis before sharing personal
            information for these purposes.
          </p>
          <p className="mb-4">
            Submission of a general course enrollment form does not automatically authorize the
            sharing of a learner&apos;s profile with employers.
          </p>

          <h3 className="font-semibold text-gray-900 mb-2">
            C. Legal and Regulatory Authorities
          </h3>
          <p className="mb-3">
            Information may be disclosed where required by law, court orders, regulatory
            authorities or other lawful requests.
          </p>
          <p>
            LLM Axis does not sell personal information to third parties as a commercial data
            product.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            5. International Data Transfers
          </h2>
          <p className="mb-3">
            LLM Axis serves learners and customers in India, the United States and other
            locations.
          </p>
          <p className="mb-3">
            Depending on the services used, personal information may be processed or stored in
            different countries through our technology and service providers.
          </p>
          <p>
            Where personal information is transferred internationally, LLM Axis will take
            appropriate steps to comply with applicable data protection requirements and
            restrictions.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            6. Cookies and Tracking Technologies
          </h2>
          <p className="mb-2">Our website may use cookies and similar technologies to:</p>
          <ul className="list-disc pl-5 space-y-1 mb-3">
            <li>Improve website functionality.</li>
            <li>Understand website traffic and usage.</li>
            <li>Remember user preferences.</li>
            <li>Analyze marketing and advertising performance.</li>
            <li>Improve user experience.</li>
          </ul>
          <p className="mb-3">
            Users may manage or disable cookies through their browser settings. Some website
            functionalities may not operate correctly if certain cookies are disabled.
          </p>
          <p className="mb-3">
            Where legally required, consent will be obtained before using non-essential cookies
            or tracking technologies.
          </p>
          <p>
            You can review or update your cookie preferences anytime using{" "}
            <strong>Cookie Settings</strong> in the website footer.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">7. Data Security</h2>
          <p className="mb-2">
            LLM Axis takes reasonable technical and organizational measures to protect personal
            information against:
          </p>
          <ul className="list-disc pl-5 space-y-1 mb-3">
            <li>Unauthorized access.</li>
            <li>Accidental loss.</li>
            <li>Misuse.</li>
            <li>Alteration.</li>
            <li>Disclosure.</li>
            <li>Destruction.</li>
          </ul>
          <p className="mb-3">
            However, no internet transmission or electronic storage system can be guaranteed to
            be completely secure.
          </p>
          <p>
            Users are encouraged to protect their login credentials and avoid sharing
            confidential information through unsecured channels.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">8. Data Retention</h2>
          <p className="mb-2">
            LLM Axis retains personal information only for as long as reasonably necessary for
            the purposes described in this policy, including:
          </p>
          <ul className="list-disc pl-5 space-y-1 mb-3">
            <li>Delivering programs and services.</li>
            <li>Maintaining learner and transaction records.</li>
            <li>Providing career support where requested.</li>
            <li>Resolving disputes.</li>
            <li>Meeting applicable legal and regulatory obligations.</li>
          </ul>
          <p>
            Information may be deleted, anonymized or securely disposed of when it is no longer
            required, subject to applicable retention requirements.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">9. Your Privacy Rights</h2>
          <p className="mb-2">Subject to applicable laws, users may have the right to:</p>
          <ul className="list-disc pl-5 space-y-1 mb-3">
            <li>Request access to their personal information.</li>
            <li>Request correction of inaccurate information.</li>
            <li>Request deletion of personal information.</li>
            <li>Withdraw consent for processing based on consent.</li>
            <li>Opt out of marketing communications.</li>
            <li>Raise concerns regarding the processing of personal information.</li>
            <li>Submit privacy-related grievances.</li>
          </ul>
          <p className="mb-3">
            Requests may be submitted using the contact information provided below.
          </p>
          <p>
            Certain information may need to be retained where legally required or necessary for
            legitimate and lawful purposes.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">10. Children&apos;s Privacy</h2>
          <p className="mb-3">
            Our services are primarily intended for adults, university students and working
            professionals.
          </p>
          <p className="mb-3">
            We do not knowingly collect personal information from children in circumstances
            where parental or guardian consent is legally required without obtaining the
            appropriate consent.
          </p>
          <p>
            If we become aware that personal information has been collected in violation of
            applicable requirements, we will take appropriate steps.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">11. Third-Party Websites</h2>
          <p className="mb-3">
            Our website may contain links to third-party websites, platforms and services.
          </p>
          <p className="mb-3">
            LLM Axis is not responsible for the privacy practices, content or security of
            external websites.
          </p>
          <p>
            Users are encouraged to review the privacy policies of third-party platforms before
            sharing their information.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            12. Changes to This Privacy Policy
          </h2>
          <p className="mb-3">
            LLM Axis may periodically update this Privacy Policy to reflect changes in our
            services, technology, business operations or applicable laws.
          </p>
          <p>Revised versions will be published on our website with the updated date.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            13. Grievance and Privacy Contact
          </h2>
          <p className="mb-3">
            For privacy-related questions, requests, corrections or complaints, please contact:
          </p>
          <p className="mb-3 font-medium text-gray-900">LLM Axis Private Limited</p>
          <p className="mb-1">
            Email:{" "}
            <a
              href="mailto:team@llmaxis.in?subject=Privacy%20Request"
              className="text-blue-600 hover:underline font-medium"
            >
              team@llmaxis.in
            </a>
          </p>
          <p className="mb-3">
            Website:{" "}
            <a
              href="https://www.llmaxis.in"
              className="text-blue-600 hover:underline font-medium"
            >
              https://www.llmaxis.in
            </a>
          </p>
          <p className="mb-3">
            Please include &quot;Privacy Request&quot; or &quot;Privacy Grievance&quot; in the
            subject line.
          </p>
          <p>
            We will review and respond to requests within the timeframes prescribed by
            applicable law.
          </p>
        </section>
      </div>
    </main>
  );
}
