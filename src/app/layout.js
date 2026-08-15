import Script from "next/script";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import ChatWidget from "@/components/sections/ChatWidget";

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

export const metadata = {
  metadataBase: new URL("https://starelevenai.com"),
  title: "StarEleven — AI Automation Agency",
  description:
    "StarEleven helps businesses transform, automate, and scale with AI agents, workflow automation, AI chatbots, and RAG knowledge bases.",
  openGraph: {
    title: "StarEleven — AI Automation Agency",
    description:
      "We help businesses transform, automate, and scale with intelligent AI solutions and smart workflow automation.",
    url: "https://starelevenai.com",
    siteName: "StarEleven",
    images: [{ url: "/images/cover-photo.png", width: 960, height: 384 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StarEleven — AI Automation Agency",
    description:
      "We help businesses transform, automate, and scale with intelligent AI solutions and smart workflow automation.",
    images: ["/images/cover-photo.png"],
  },
};

// Organization structured data — helps Google understand who StarEleven
// is (name, contact info, social profiles) for richer search results.
// No physical address is included since none is public; don't invent one.
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "StarEleven",
  alternateName: "StarEleven AI Automation",
  url: "https://starelevenai.com",
  logo: "https://starelevenai.com/images/icon.png",
  description:
    "StarEleven is an AI automation agency building custom AI agents, workflow automation, AI chatbots, and RAG-based AI knowledge bases for growing businesses.",
  email: "hello@starelevenai.com",
  sameAs: [
    "https://facebook.com/starelevenai",
    "https://instagram.com/starelevenai",
    "https://linkedin.com/company/starelevenai",
    "https://tiktok.com/starelevenai",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+92-343-4379809",
    contactType: "customer service",
    email: "hello@starelevenai.com",
    areaServed: "PK",
    availableLanguage: ["English", "Urdu"],
  },
};

// GTM container is live (starelevenai.com) — GA4, Meta Pixel, and
// Microsoft Clarity tags are already configured inside the container
// itself, all firing on "All Pages". Nothing else needed here.
const GTM_ID = "GTM-5P6DJM86";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${heading.variable} ${body.variable} font-body bg-bg-primary text-text-primary antialiased`}
      >
        {/* GTM noscript fallback — must be the first thing in <body> */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="gtm"
          />
        </noscript>

        {children}

        <ChatWidget />

        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      </body>
    </html>
  );
}
