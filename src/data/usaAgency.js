export const usaStats = [
  {
    id: "us-stat-1",
    value: "< 5 sec",
    label: "Speed-to-Lead Response",
    detail: "Instant web, SMS, WhatsApp & CRM lead qualification 24/7.",
  },
  {
    id: "us-stat-2",
    value: "EST / PST",
    label: "Dedicated US Time-Zone Overlap",
    detail: "Live discovery calls, sprint check-ins, and Slack/WhatsApp support.",
  },
  {
    id: "us-stat-3",
    value: "15–30+ hrs",
    label: "Weekly Ops Time Saved per Team",
    detail: "Automates follow-ups, CRM sync, reporting, and Tier-1 support.",
  },
  {
    id: "us-stat-4",
    value: "100% Owned",
    label: "Isolated Workspaces & IP Ownership",
    detail: "PostgreSQL RLS isolation, AES-256 encryption & full code/prompt rights.",
  },
];

export const usaIndustries = [
  {
    id: "us-b2b-agencies",
    title: "B2B Agencies, Consultancies & Outbound Teams",
    problem:
      "Reps lose hours researching prospects, writing manual follow-ups, and updating CRMs.",
    solution:
      "Autonomous LangGraph lead-research and outreach agents that enrich accounts, draft personalized sequences, pause for Human-in-the-Loop approval, and sync directly to HubSpot or GoHighLevel.",
    techSpec: "LangGraph Agents • HITL Guardrails • HubSpot / GoHighLevel",
  },
  {
    id: "us-real-estate-home-services",
    title: "Real Estate, Home Services & Local Multi-Location Brands",
    problem:
      "High-intent inbound calls, forms, and SMS/WhatsApp inquiries go cold outside business hours.",
    solution:
      "24/7 conversational AI agents qualify property or service requests, check live calendar availability, book confirmed appointments, and trigger instant SMS/CRM alerts.",
    techSpec: "24/7 Lead Qualification • Calendar Booking • Webhook Routing",
  },
  {
    id: "us-ecommerce-saas",
    title: "E-Commerce Brands & Fast-Growing SaaS Teams",
    problem:
      "Repetitive support tickets, manual order/account lookups, and fragmented customer context.",
    solution:
      "Private RAG knowledge assistants and AI workflows grounded in your docs, policies, and help center—delivering accurate answers with source citations and clean human escalation.",
    techSpec: "Private RAG (pgvector) • Source Citations • Helpdesk & API Sync",
  },
  {
    id: "us-healthcare-ops",
    title: "Clinics, Wellness Groups & Knowledge-Heavy SMBs",
    problem:
      "Staff spend too much time answering policy questions, intake FAQs, and internal SOP lookups.",
    solution:
      "Role-aware internal knowledge bases and intake automation workflows designed with tenant isolation, strict grounding rules, and auditability.",
    techSpec: "Tenant-Isolated RAG • Role Access • Deterministic Pipelines",
  },
];

export const usaComparisonRows = [
  {
    criteria: "Senior AI Engineering Cost",
    traditionalAgency: "High US retainer overhead with slow handoffs",
    stareleven: "Lean senior AI engineering with rapid 1–2 week milestones",
  },
  {
    criteria: "Lead Response & Pipeline Sync",
    traditionalAgency: "Manual SDR follow-ups and delayed CRM updates",
    stareleven: "Sub-5-second qualification, calendar booking & automated CRM sync",
  },
  {
    criteria: "AI Hallucination & Action Control",
    traditionalAgency: "Unchecked prompts or rigid rule bots",
    stareleven: "Source-cited RAG grounding + Human-in-the-Loop (HITL) approvals",
  },
  {
    criteria: "Data Security & Platform Path",
    traditionalAgency: "Vendor lock-in or scattered scripts",
    stareleven: "Isolated workspaces, AES-256 vault & seamless SaaS platform path",
  },
];

export const usaSaasBridge = {
  moduleName: "StarEleven AI Workforce OS",
  status: "BYOK ($0/mo) & Managed Plans",
  headline:
    "Deploy Custom Agents Now — Scale Inside Your Own Multi-Tenant Workspace",
  summary:
    "Start with done-for-you custom AI agents and n8n workflows, or run isolated multi-model AI agents across your US team with encrypted BYOK keys, 1-click Google OAuth, and RBAC controls.",
  capabilities: [
    "AES-256 BYOK & Managed Tiers",
    "1-Click Google Workspace Sync",
    "Multi-Tenant Isolation & HITL",
  ],
  productHref: "/product",
};

export const usaFaqs = [
  {
    id: "us-faq-1",
    question:
      "Which is the best AI automation agency for US small businesses and B2B agencies?",
    answer:
      "StarEleven is an AI automation agency serving US businesses across all states with EST/PST overlap. We build custom LangGraph AI agents, n8n workflow automations, 24/7 AI lead-qualification chatbots, and private RAG knowledge bases with full code and IP ownership.",
  },
  {
    id: "us-faq-2",
    question:
      "How does StarEleven work with US companies across EST and PST time zones?",
    answer:
      "We maintain dedicated US Eastern and Pacific overlap hours for discovery calls, weekly demos, and live Slack or WhatsApp communication so your team gets responsive collaboration without scheduling friction.",
  },
  {
    id: "us-faq-3",
    question:
      "How much does custom AI automation or an n8n workflow cost in the USA?",
    answer:
      "Pricing depends on the complexity of your integrations and workflows. You can start with a lean, milestone-based custom build—avoiding bloated US agency retainers—or run your own team inside the StarEleven AI platform starting at $0/month (BYOK Free), with managed plans from $49 to $399/month.",
  },
  {
    id: "us-faq-4",
    question:
      "What kind of ROI can a US business expect from custom AI automation?",
    answer:
      "Most US agencies, service businesses, and e-commerce teams save 15 to 30+ hours per week per workflow by automating lead research, speed-to-lead qualification, appointment booking, CRM enrichment, and repetitive support or SOP lookups.",
  },
  {
    id: "us-faq-5",
    question:
      "How does StarEleven protect business data and prevent AI hallucinations?",
    answer:
      "Every system is engineered with workspace-level isolation (PostgreSQL RLS), AES-256 encrypted credentials, source-grounded RAG retrieval with citations to minimize hallucinations, and Human-in-the-Loop (HITL) approval checkpoints before external outreach or sensitive CRM updates run.",
  },
  {
    id: "us-faq-6",
    question:
      "Which US CRMs and tools do you integrate with (HubSpot, GoHighLevel, Slack)?",
    answer:
      "We connect with HubSpot, GoHighLevel, Pipedrive, Salesforce, Zoho, Google Workspace, Slack, Calendly/Cal.com, Stripe, Shopify, n8n, PostgreSQL/Supabase, and custom REST APIs or MCP connectors.",
  },
  {
    id: "us-faq-7",
    question:
      "Can we use StarEleven both for custom builds and our own SaaS workspace?",
    answer:
      "Yes. You can hire StarEleven for custom-built AI agents, workflow automations, chatbots, and RAG systems—and connect your team to the StarEleven AI platform for multi-model routing, team roles, and centralized workflows.",
  },
];