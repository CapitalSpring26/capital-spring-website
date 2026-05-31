import type { Metadata } from "next";
import PolicyLayout from "@/components/PolicyLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions – Capital Spring",
  description: "The terms and conditions governing use of the Capital Spring Ltd website and services.",
};

const sections = [
  {
    heading: "1. About Capital Spring",
    body: "Capital Spring Ltd provides business funding support, funding opportunity identification, application assistance, strategic advisory services, and partnership support for accounting firms and businesses.",
  },
  {
    heading: "2. Use of the Website",
    body: "You agree to use this website lawfully and in a manner that does not damage, disrupt, or impair the website or its services. Unauthorised access attempts, misuse, or malicious activity are strictly prohibited.",
  },
  {
    heading: "3. Services",
    body: "All services provided by Capital Spring are subject to separate engagement discussions, commercial agreements, and eligibility assessments where applicable. Submission of an enquiry does not guarantee funding approval or service acceptance.",
  },
  {
    heading: "4. No Guarantee of Funding",
    body: "Capital Spring does not guarantee that any funding application, grant application, or business finance request will be approved. Outcomes depend on eligibility criteria, third-party decisions, availability of funding schemes, and external assessment processes.",
  },
  {
    heading: "5. Client Responsibilities",
    body: "Clients and partners are responsible for ensuring that all information provided to Capital Spring is accurate, complete, and up to date. Delays or inaccuracies may impact application outcomes or service delivery.",
  },
  {
    heading: "6. Intellectual Property",
    body: "All website content, branding, logos, designs, text, graphics, and materials are the intellectual property of Capital Spring Ltd unless otherwise stated. Unauthorised copying, reproduction, or distribution is prohibited.",
  },
  {
    heading: "7. Confidentiality",
    body: "We treat confidential business information with appropriate care and professional standards. However, clients should avoid sending highly sensitive information until a formal engagement or confidentiality arrangement is in place.",
  },
  {
    heading: "8. Limitation of Liability",
    body: "To the fullest extent permitted by law, Capital Spring Ltd shall not be liable for any indirect, incidental, consequential, or business losses arising from the use of our website, services, or reliance on information provided.",
  },
  {
    heading: "9. Third-Party Services",
    body: "Our services may involve third-party providers, funding bodies, software platforms, or external partners. Capital Spring is not responsible for the actions, decisions, or services of third parties.",
  },
  {
    heading: "10. Website Availability",
    body: "We aim to ensure that the website remains available and accurate at all times; however, we do not guarantee uninterrupted access or error-free operation.",
  },
  {
    heading: "11. Data Protection",
    body: "Any personal information processed through our website or services is handled in accordance with our Privacy Policy and applicable data protection laws.",
  },
  {
    heading: "12. Changes to These Terms",
    body: "Capital Spring reserves the right to update or amend these Terms at any time. Updated versions will be published on our website.",
  },
  {
    heading: "13. Governing Law",
    body: "These Terms shall be governed by and interpreted in accordance with the laws of England and Wales. Any disputes arising in connection with these Terms shall be subject to the exclusive jurisdiction of the English courts.",
  },
  {
    heading: "14. Contact Information",
    body: "For any questions regarding these Terms & Conditions, please contact:\n\nCapital Spring Ltd\nEmail: hello@capitalspring.co.uk\nPhone: 0203 627 0430",
  },
];

export default function TermsPage() {
  return (
    <PolicyLayout
      label="Legal"
      title="Terms & Conditions"
      lastUpdated="May 2026"
      intro={'These Terms & Conditions ("Terms") govern the use of the Capital Spring Ltd website and any services provided by Capital Spring Ltd ("Capital Spring", "we", "our", or "us"). By accessing our website or engaging with our services, you agree to these Terms.'}
      sections={sections}
    />
  );
}
