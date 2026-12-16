/**
 * StarEleven services — single source of truth.
 */
export const services = [
  {
    id: "ai-agents",
    icon: "Bot",
    title: "AI Agents",
    badge: "Autonomous Execution",
    metric: "24/7 Multi-Step Task Execution",
    stack: ["LangGraph", "LangChain", "Tool Calling", "HITL Guardrails"],
    description:
      "Autonomous AI agents that handle lead research, personalized outreach, CRM updates, and operational tasks end-to-end with human approval checkpoints.",
    tag: null,
    slug: "ai-agents",
    useCases: [
      "Automated lead research, enrichment & qualification",
      "Autonomous CRM data entry, follow-ups & reporting",
      "24/7 multi-step task execution with approval guardrails",
    ],
    benefits: [
      "Works 24/7 without supervision",
      "Cuts repetitive manual workload",
      "Scales output without adding headcount",
    ],
    ctaText: "Get an AI Agent Built",
  },
  {
    id: "workflow-automation",
    icon: "Workflow",
    title: "Workflow Automation",
    badge: "API & Event Pipelines",
    metric: "< 5s Real-Time Trigger Sync",
    stack: ["n8n", "Webhooks", "REST APIs", "CRM Sync"],
    description:
      "Connect your existing software stack and automate end-to-end business pipelines—CRM updates, lead routing, invoicing alerts, and reporting—using n8n and custom AI logic.",
    tag: null,
    slug: "workflow-automation",
    useCases: [
      "Instant CRM auto-updates from forms, email & WhatsApp",
      "Smart lead scoring and routing to the right sales rep",
      "Automated daily executive reporting & Slack/email alerts",
    ],
    benefits: [
      "Eliminates manual copy-paste tasks",
      "Connects your existing SaaS tools",
      "Zero dropped leads & fewer human errors",
    ],
    ctaText: "Automate My Workflow",
  },
  {
    id: "ai-chatbots",
    icon: "MessageSquare",
    title: "AI Chatbots",
    badge: "Omnichannel Capture",
    metric: "Instant Sub-3s Customer Replies",
    stack: ["WhatsApp Business API", "Web Widget", "Calendar Sync", "CRM"],
    description:
      "Intelligent conversational AI assistants for WhatsApp, your website, and social DMs that answer product questions, qualify buyers, and book calendar appointments 24/7.",
    tag: null,
    slug: "ai-chatbots",
    useCases: [
      "24/7 WhatsApp sales & customer support automation",
      "Website visitor qualification & instant meeting booking",
      "Instagram DM inquiry capture & automated follow-ups",
    ],
    benefits: [
      "Instant 24/7 multi-language responses",
      "Never misses an after-hours lead",
      "Context-aware, natural conversations",
    ],
    ctaText: "Build My Chatbot",
  },
  {
    id: "rag-systems",
    icon: "Database",
    title: "RAG Systems & AI Knowledge Bases",
    badge: "Private Enterprise Brain",
    metric: "Source-Cited Grounded Answers",
    stack: ["Vector Search", "Supabase pgvector", "Hybrid Retrieval", "Citations"],
    description:
      "Private AI assistants trained on your company SOPs, PDFs, catalogs, and policies that deliver accurate, source-grounded answers without hallucination.",
    tag: "New",
    slug: "rag-systems-knowledge-bases",
    useCases: [
      "Internal team SOP & policy instant Q&A assistant",
      "Customer support grounded strictly in your documentation",
      "Fast search across thousands of PDFs, proposals & catalogs",
    ],
    benefits: [
      "Source-cited, hallucination-guarded answers",
      "Cuts repetitive internal & support tickets",
      "Isolated workspace data security",
    ],
    ctaText: "Build My Knowledge Base",
  },
];

export const serviceFaqs = [
  {
    id: "svc-faq-1",
    question: "What AI automation services does StarEleven build for businesses?",
    answer:
      "StarEleven builds four core production systems: autonomous AI Agents (using LangGraph and LangChain), end-to-end Workflow Automation (using n8n, webhooks, and CRM APIs), 24/7 AI Chatbots for WhatsApp and websites, and private RAG Knowledge Bases trained on your company documents.",
  },
  {
    id: "svc-faq-2",
    question: "How long does it take to deploy a custom AI agent or workflow?",
    answer:
      "Most focused workflows—such as a 24/7 WhatsApp lead-capture bot, CRM auto-sync pipeline, or internal RAG knowledge assistant—go from discovery audit to live production within 7 to 14 days, with working milestones shown in week one.",
  },
  {
    id: "svc-faq-3",
    question: "Can StarEleven integrate with our existing CRM, WhatsApp, and internal tools?",
    answer:
      "Yes. We connect directly with HubSpot, Pipedrive, Zoho, GoHighLevel, Google Workspace, Slack, WhatsApp Business API, Supabase, PostgreSQL, and custom REST APIs so your team keeps using the software it already relies on.",
  },
  {
    id: "svc-faq-4",
    question: "How do you prevent AI agents from sending wrong messages or leaking data?",
    answer:
      "Every deployment includes strict workspace isolation, role-based access rules, source-grounded RAG retrieval to prevent hallucinations, and Human-in-the-Loop (HITL) approval checkpoints before sensitive external emails, bookings, or database updates execute.",
  },
  {
    id: "svc-faq-5",
    question: "Do we own the workflows, prompts, and automation infrastructure after launch?",
    answer:
      "Yes. All custom workflows, system prompts, API integrations, and isolated workspaces built for your business belong to you, with clean documentation and optional ongoing optimization support.",
  },
];