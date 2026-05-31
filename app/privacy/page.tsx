import type { Metadata } from "next";
import PolicyLayout from "@/components/PolicyLayout";

export const metadata: Metadata = {
  title: "Privacy Policy – Capital Spring",
  description: "How Capital Spring Ltd collects, uses, stores, and protects your personal information.",
};

const sections = [
  {
    heading: "1. Who We Are",
    body: "Capital Spring Ltd is a UK-based business funding and partnership consultancy focused on supporting accounting firms and SMEs through funding identification, application management, and strategic growth support.",
  },
  {
    heading: "2. Information We Collect",
    body: "We may collect personal information including your name, email address, phone number, company information, business details, funding requirements, correspondence records, and information submitted through our website forms or communication channels.",
  },
  {
    heading: "3. How We Use Your Information",
    body: "We use your information to respond to enquiries, provide our services, assess funding opportunities, manage partnerships, improve our website and services, comply with legal obligations, and communicate relevant business updates where appropriate.",
  },
  {
    heading: "4. Legal Basis for Processing",
    body: "We process personal information where necessary for legitimate business interests, performance of a contract, compliance with legal obligations, or where consent has been provided.",
  },
  {
    heading: "5. Data Sharing",
    body: "We do not sell personal data. Information may be shared with trusted service providers, professional advisers, technology providers, or funding-related partners where necessary to deliver services or meet legal and regulatory requirements.",
  },
  {
    heading: "6. Data Security",
    body: "We implement appropriate technical and organisational security measures designed to protect personal information against unauthorised access, loss, misuse, disclosure, or alteration.",
  },
  {
    heading: "7. Data Retention",
    body: "We retain personal information only for as long as necessary to fulfil the purposes outlined in this policy, comply with legal obligations, resolve disputes, and enforce our agreements.",
  },
  {
    heading: "8. Your Rights",
    body: "Under applicable data protection laws, you may have rights including access to your personal data, correction of inaccurate information, deletion requests, restriction of processing, objection to processing, and data portability.",
  },
  {
    heading: "9. Cookies",
    body: "Our website may use cookies and similar technologies to improve user experience, analyse website traffic, and support website functionality. Further information is available within our Cookie Policy.",
  },
  {
    heading: "10. Third-Party Links",
    body: "Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of external websites.",
  },
  {
    heading: "11. Contact Us",
    body: "If you have any questions regarding this Privacy Policy or how your data is handled, please contact us:\n\nCapital Spring Ltd\nEmail: hello@capitalspring.co.uk\nPhone: 0203 627 0430",
  },
  {
    heading: "12. Updates to This Policy",
    body: "We may update this Privacy Policy from time to time to reflect changes to our services, legal obligations, or operational practices. Updated versions will be published on our website.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      label="Legal"
      title="Privacy Policy"
      lastUpdated="May 2026"
      intro={'Capital Spring Ltd (“Capital Spring”, “we”, “our”, or “us”) is committed to protecting and respecting your privacy. This Privacy Policy explains how we collect, use, store, and protect personal information when you use our website, engage with our services, or contact us.'}
      sections={sections}
    />
  );
}
