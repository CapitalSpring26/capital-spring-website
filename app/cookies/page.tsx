import type { Metadata } from "next";
import PolicyLayout from "@/components/PolicyLayout";

export const metadata: Metadata = {
  title: "Cookie Policy – Capital Spring",
  description: "How Capital Spring Ltd uses cookies and similar technologies on its website.",
};

const sections = [
  {
    heading: "1. What Are Cookies?",
    body: "Cookies are small text files stored on your device when you visit a website. They help websites function efficiently, improve user experience, analyse traffic, and remember preferences.",
  },
  {
    heading: "2. How We Use Cookies",
    body: "Capital Spring uses cookies to support website functionality, improve performance, understand how visitors use our website, and enhance the overall user experience.",
  },
  {
    heading: "3. Types of Cookies We May Use",
    body: "Essential Cookies – Required for core website functionality and cannot be disabled.\n\nPerformance & Analytics Cookies – Help us understand website traffic and user behaviour so we can improve our services.\n\nFunctionality Cookies – Remember user preferences and settings to provide a more personalised experience.\n\nThird-Party Cookies – May be used by embedded services, analytics providers, or integrations in accordance with their own policies.",
  },
  {
    heading: "4. Third-Party Services",
    body: "We may use trusted third-party providers such as analytics or communication platforms that place cookies on our website. These third parties may process information in accordance with their own privacy policies.",
  },
  {
    heading: "5. Managing Cookies",
    body: "Most web browsers allow you to manage, block, or delete cookies through browser settings. Please note that disabling certain cookies may affect website functionality or performance. You can typically find cookie controls in your browser's Privacy or Security settings.",
  },
  {
    heading: "6. Updates to This Policy",
    body: "We may update this Cookie Policy from time to time to reflect changes in technology, legal requirements, or website functionality. Updated versions will be published on our website.",
  },
  {
    heading: "7. Contact Us",
    body: "If you have any questions regarding this Cookie Policy, please contact:\n\nCapital Spring Ltd\nEmail: hello@capitalspring.co.uk\nPhone: 0203 627 0430",
  },
];

export default function CookiePolicyPage() {
  return (
    <PolicyLayout
      label="Legal"
      title="Cookie Policy"
      lastUpdated="May 2026"
      intro={'This Cookie Policy explains how Capital Spring Ltd ("Capital Spring", "we", "our", or "us") uses cookies and similar technologies on our website. By continuing to use our website, you agree to the use of cookies in accordance with this policy.'}
      sections={sections}
    />
  );
}
