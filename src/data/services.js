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
  },
  {
    id: "workflow-automation",
    icon: "Workflow",
    title: "Workflow Automation",
    description:
      "Connect your tools and automate business processes — CRM updates, lead routing, reporting — using n8n, Make, and custom AI logic.",
    tag: null,
    slug: "workflow-automation",
  },
  {
    id: "ai-chatbots",
    icon: "MessageSquare",
    title: "AI Chatbots",
    description:
      "Intelligent chatbots for WhatsApp, your website, and Instagram that respond to customers 24/7.",
    tag: null,
    slug: "ai-chatbots",
  },
  {
    id: "rag-systems",
    icon: "Database",
    title: "RAG Systems & AI Knowledge Bases",
    description:
      "Custom AI assistants trained on your company data that give accurate, context-aware answers instantly.",
    tag: "New",
    slug: "rag-systems-knowledge-bases",
  },
];
