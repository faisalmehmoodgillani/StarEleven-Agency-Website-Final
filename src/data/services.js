/**
 * StarEleven services — single source of truth.
 *
 * To add a new service later: add one object here. ServicesOverview.js
 * maps over this array, so a new entry automatically gets a card, its
 * position in the zig-zag grid, and its scroll-in stagger delay — no
 * component code needs to change.
 *
 * icon: a string key from the ICON_MAP in ServicesOverview.js (kept as a
 * string here, not a component reference, so this file stays plain data
 * and can be safely imported by both client and server code, or later
 * swapped for a CMS/JSON source without touching any React imports).
 * tag: optional short badge label ("New", "Popular", etc.) or null.
 * slug: reserved for individual service detail pages (/services/[slug]).
 * useCases / benefits / ctaText: used by the detailed Services page
 * (src/app/services/page.js) — the Home page card only needs the fields
 * above, this page reads the rest.
 */
export const services = [
  {
    id: "ai-agents",
    icon: "Bot",
    title: "AI Agents",
    description:
      "Autonomous AI agents that handle research, outreach, and data tasks end-to-end without manual supervision.",
    tag: null,
    slug: "ai-agents",
    useCases: [
      "Automated lead research & qualification",
      "Autonomous data entry & reporting",
      "24/7 task execution without supervision",
    ],
    benefits: ["Works around the clock", "Reduces manual workload", "Scales without hiring"],
    ctaText: "Get an AI Agent Built",
  },
  {
    id: "workflow-automation",
    icon: "Workflow",
    title: "Workflow Automation",
    description:
      "Connect your tools and automate business processes — CRM updates, lead routing, reporting — using n8n, Make, and custom AI logic.",
    tag: null,
    slug: "workflow-automation",
    useCases: [
      "CRM auto-updates from any source",
      "Smart lead routing to the right team",
      "Automated reporting & alerts",
    ],
    benefits: [
      "Eliminates repetitive tasks",
      "Connects your existing tools",
      "Fewer errors, faster operations",
    ],
    ctaText: "Automate My Workflow",
  },
  {
    id: "ai-chatbots",
    icon: "MessageSquare",
    title: "AI Chatbots",
    description:
      "Intelligent chatbots for WhatsApp, your website, and Instagram that respond to customers 24/7.",
    tag: null,
    slug: "ai-chatbots",
    useCases: [
      "WhatsApp customer support",
      "Website lead capture",
      "Instagram DM automation",
    ],
    benefits: ["Instant 24/7 responses", "Never misses a lead", "Feels human, not robotic"],
    ctaText: "Build My Chatbot",
  },
  {
    id: "rag-systems",
    icon: "Database",
    title: "RAG Systems & AI Knowledge Bases",
    description:
      "Custom AI assistants trained on your company data that give accurate, context-aware answers instantly.",
    tag: "New",
    slug: "rag-systems-knowledge-bases",
    useCases: [
      "Internal team knowledge assistant",
      "Customer support trained on your docs",
      "Instant answers from company data",
    ],
    benefits: [
      "Accurate, source-grounded answers",
      "Reduces repetitive support questions",
      "Keeps knowledge up to date",
    ],
    ctaText: "Build My Knowledge Base",
  },
];
