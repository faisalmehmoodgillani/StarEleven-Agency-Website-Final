import Script from "next/script";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import ChatWidgetClient from "@/components/sections/ChatWidgetClient";
import { getMasterJsonLd } from "@/lib/seo-schemas";

const heading = Space_Grotesk({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-heading",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const SITE_URL = "https://starelevenai.com";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "StarEleven AI — AI Automation Agency & AI Agent Platform",
    template: "%s | StarEleven AI",
  },
  description:
    "StarEleven helps businesses in the USA & Pakistan automate operations and scale with custom AI agents, WhatsApp chatbots, RAG knowledge bases, and our AI SaaS OS.",
  keywords: [
    "AI Automation Agency",
    "Custom AI Agents",
    "AI Agent SaaS Platform",
    "Workflow Automation n8n",
    "WhatsApp AI Chatbot",
    "RAG Knowledge Base",
    "AI Automation Agency USA",
    "AI Automation Agency Pakistan",
    "StarEleven AI",
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      "en-US": `${SITE_URL}/`,
      "en-PK": `${SITE_URL}/`,
      "x-default": `${SITE_URL}/`,
    },
  },
  verification: {
    google: "Pwdp_gZJlxS8sGE03Vj8Wn0QrkXI-hexCdrpcAmAYbs",
  },
  openGraph: {
    title: "StarEleven AI — AI Automation Agency & AI Agent Platform",
    description:
      "AI agents, workflow automation, AI chatbots, RAG knowledge bases, and multi-tenant AI Workforce SaaS — built for businesses in the USA & Pakistan.",
    url: `${SITE_URL}/`,
    siteName: "StarEleven",
    images: [
      {
        url: "/images/cover-photo.png",
        width: 960,
        height: 384,
        alt: "StarEleven AI — AI Automation Agency & AI Workforce Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StarEleven AI — AI Automation Agency & AI Agent Platform",
    description:
      "AI agents, workflow automation, AI chatbots, RAG knowledge bases, and multi-tenant AI Workforce SaaS — built for businesses in the USA & Pakistan.",
    images: ["/images/cover-photo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

// GTM container is live (starelevenai.com) — GA4, Meta Pixel, and
// Microsoft Clarity tags are already configured inside the container.
const GTM_ID = "GTM-5P6DJM86";
const isProduction = process.env.NODE_ENV === "production";

export default function RootLayout({ children }) {
  const jsonLd = getMasterJsonLd(SITE_URL);

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${heading.variable} ${body.variable} font-body bg-bg-primary text-text-primary antialiased`}
      >
        {isProduction && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}

        {children}

        <ChatWidgetClient />

        {isProduction && (
          <Script id="gtm-script" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
      </body>
    </html>
  );
}