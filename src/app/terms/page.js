import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LegalDocument from "@/components/sections/LegalDocument";
import { termsSections } from "@/data/legal";

export const metadata = {
  title: "Terms of Service | StarEleven",
  description:
    "Clear Terms of Service for using starelevenai.com, hiring StarEleven for custom AI automation, and accessing private StarEleven AI workspaces.",
  alternates: {
    canonical: "https://starelevenai.com/terms",
  },
  openGraph: {
    title: "Terms of Service | StarEleven",
    description:
      "Plain-English terms covering ownership, responsible use, human review, and plans on StarEleven.",
    url: "https://starelevenai.com/terms",
    siteName: "StarEleven",
    type: "website",
  },
};

export default function TermsPage() {
  const canonicalUrl = "https://starelevenai.com/terms";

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
        name: "Terms of Service",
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
        type="terms"
        badge="Terms of Service"
        title="Terms of"
        highlight="Service"
        intro="Clear, straightforward terms for working with StarEleven—covering custom AI automation builds, private platform workspaces, data ownership, and responsible use."
        sections={termsSections}
        crossLinkHref="/privacy"
        crossLinkLabel="Read Privacy Policy"
      />
      <Footer />
    </>
  );
}