export function getMasterJsonLd(siteUrl = "https://www.starelevenai.com") {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "StarEleven",
        alternateName: "StarEleven AI",
        url: `${siteUrl}/`,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/images/icon.png`,
        },
        description:
          "AI automation agency and multi-tenant AI workforce SaaS building custom AI agents, workflow automation, AI chatbots, and RAG knowledge bases for businesses in the USA and Pakistan.",
        email: "hello@starelevenai.com",
        telephone: "+92-343-4379809",
        areaServed: [
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "Pakistan" },
        ],
        sameAs: [
          "https://facebook.com/starelevenai",
          "https://instagram.com/starelevenai",
          "https://linkedin.com/company/starelevenai",
          "https://www.tiktok.com/@starelevenai",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          email: "hello@starelevenai.com",
          telephone: "+92-343-4379809",
          availableLanguage: ["English", "Urdu"],
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#localbusiness`,
        name: "StarEleven AI Automation Agency",
        parentOrganization: { "@id": `${siteUrl}/#organization` },
        url: `${siteUrl}/`,
        image: `${siteUrl}/images/cover-photo.png`,
        telephone: "+92-343-4379809",
        email: "hello@starelevenai.com",
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Multan",
          addressRegion: "Punjab",
          addressCountry: "PK",
        },
        areaServed: [
          { "@type": "Country", name: "Pakistan" },
          { "@type": "Country", name: "United States" },
        ],
        knowsAbout: [
          "AI Automation",
          "Custom AI Agents",
          "LangGraph Multi-Agent Orchestration",
          "RAG Knowledge Bases",
          "WhatsApp AI Chatbots",
          "n8n Workflow Automation",
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/product#software`,
        name: "StarEleven AI Workforce OS",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: `${siteUrl}/product`,
        creator: { "@id": `${siteUrl}/#organization` },
        description:
          "Multi-tenant B2B AI Agent SaaS platform with AES-256 BYOK key vault, multi-LLM routing (OpenAI, Gemini, Claude, Groq, OpenRouter), MCP connectors, and Human-in-the-Loop approvals.",
        offers: [
          {
            "@type": "Offer",
            name: "BYOK Free",
            price: "0",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            name: "Managed Starter",
            price: "49",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            name: "Managed Growth",
            price: "149",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            name: "Managed Agency",
            price: "399",
            priceCurrency: "USD",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "What services and products does StarEleven AI offer?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "StarEleven offers both Done-For-You AI automation services (custom AI agents, WhatsApp and website chatbots, RAG knowledge bases, and n8n workflow automation) and the StarEleven AI SaaS platform, a multi-tenant AI workforce operating system for businesses in the USA and Pakistan.",
            },
          },
          {
            "@type": "Question",
            name: "Does StarEleven work with businesses in both the USA and Pakistan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. StarEleven serves local and enterprise businesses across Pakistan (including Multan, Lahore, Karachi, and Islamabad) as well as international B2B clients across the United States.",
            },
          },
          {
            "@type": "Question",
            name: "How much does AI automation or the StarEleven AI platform cost?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The StarEleven AI SaaS platform starts at $0/month on the BYOK (Bring Your Own Key) Free tier, with Managed plans starting at $49/month. Custom done-for-you agency automation projects are scoped based on workflow complexity after a free strategy call.",
            },
          },
        ],
      },
    ],
  };
}