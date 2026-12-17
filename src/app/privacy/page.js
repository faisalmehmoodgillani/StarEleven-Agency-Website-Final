import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LegalDocument from "@/components/sections/LegalDocument";
import { privacySections } from "@/data/legal";

export const metadata = {
  title: "Privacy Policy | StarEleven",
  description:
    "Read how StarEleven protects your personal contact details, private AI workspaces, connected accounts, and business documents.",
  alternates: {
    canonical: "https://starelevenai.com/privacy",
  },
  openGraph: {
    title: "Privacy Policy | StarEleven",
    description:
      "Clear, plain-English privacy standards for StarEleven AI automation services and private team workspaces.",
    url: "https://starelevenai.com/privacy",
    siteName: "StarEleven",
    type: "website",
  },
};

export default function PrivacyPage() {
  const canonicalUrl = "https://starelevenai.com/privacy";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://starelevenai.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Privacy Policy",
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <LegalDocument
        type="privacy"
        badge="Privacy Policy"
        title="Privacy"
        highlight="Policy"
        intro="Your business data stays private and under your control. Here is a clear, plain-English summary of what information StarEleven collects, how we protect it, and the choices you have."
        sections={privacySections}
        crossLinkHref="/terms"
        crossLinkLabel="Read Terms of Service"
      />
      <Footer />
    </>
  );
}