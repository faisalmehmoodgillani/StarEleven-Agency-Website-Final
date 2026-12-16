/**
 * StarEleven services — single source of truth for:
 * 1. Home page ServicesOverview cards
 * 2. /services hub page (ServiceDetailSection + FaqService)
 * 3. /services/[slug] individual AEO/GEO service pages + FaqSlugService
 */
export const services = [
  {
    id: "ai-agents",
    icon: "Bot",
    title: "AI Agents",
    badge: "Autonomous Execution",
    metric: "24/7 Multi-Step Task Execution",
    deploymentTime: "7–14 Days",
    bestFor: "B2B Agencies, Real Estate, SaaS Sales & Operations Teams",
    stack: ["LangGraph", "LangChain", "Tool Calling", "HITL Guardrails"],
    description:
      "Autonomous AI agents that handle lead research, personalized outreach, CRM updates, and operational tasks end-to-end with human approval checkpoints.",
    answerFirstSummary:
      "StarEleven builds custom autonomous AI agents powered by LangGraph that research prospects, enrich company profiles, draft personalized outreach, qualify leads, and update your CRM 24/7—pausing for human approval before executing sensitive external actions.",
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
    architectureSteps: [
      {
        step: "01",
        title: "Event or Schedule Trigger",
        detail:
          "A new inbound form, CRM lead, or daily prospecting schedule wakes up the agent inside your isolated workspace.",
      },
      {
        step: "02",
        title: "Multi-Source Research & Reasoning",
        detail:
          "The LangGraph agent searches live company data, checks your ICP rules, and extracts verified decision-maker context.",
      },
      {
        step: "03",
        title: "Human-in-the-Loop (HITL) Checkpoint",
        detail:
          "Before sending outbound emails or modifying live deal stages, the agent pauses and surfaces a 1-click Approve/Edit card.",
      },
      {
        step: "04",
        title: "CRM Sync & Audit Log",
        detail:
          "Approved actions execute across Gmail, Calendar, and your CRM with full execution logs and token tracking.",
      },
    ],
    comparisonRows: [
      {
        criteria: "Daily Research & Outreach Capacity",
        manual: "15–25 leads/day per rep",
        stareleven: "200+ qualified leads/day continuously",
      },
      {
        criteria: "After-Hours Lead Response",
        manual: "Delayed until next business morning",
        stareleven: "Under 60 seconds, 24/7/365",
      },
      {
        criteria: "Outbound Safety & Brand Control",
        manual: "Manual copy-paste errors",
        stareleven: "Built-in HITL approval guardrails before sending",
      },
      {
        criteria: "Data Isolation & Ownership",
        manual: "Scattered across tabs & spreadsheets",
        stareleven: "Isolated workspace with full prompt & workflow ownership",
      },
    ],
    saasModule: {
      moduleName: "StarEleven Agent Studio & Command Center",
      status: "SaaS Module Ready",
      headline: "Run Custom Agents Inside Your Own Multi-Tenant AI Workspace",
      summary:
        "Want your team to run and manage these agents directly? Attach your workspace to StarEleven's Agent Studio with 1-click Google OAuth, AES-256 key vault, and live HITL approvals.",
      capabilities: [
        "LangGraph Meta-Router",
        "1-Click Google Workspace Sync",
        "Live HITL Approval Cards",
      ],
      productHref: "/product",
    },
    faqs: [
      {
        id: "agent-faq-1",
        question: "What is a custom AI agent and how is it different from a basic chatbot?",
        answer:
          "Unlike a basic chatbot that only answers single text prompts, a StarEleven AI agent executes multi-step workflows: it searches live web data, reads your CRM, qualifies leads against your scoring rules, drafts personalized outreach, and updates records automatically.",
      },
      {
        id: "agent-faq-2",
        question: "How do Human-in-the-Loop (HITL) approvals keep AI agents safe?",
        answer:
          "We configure LangGraph interrupt checkpoints before high-impact actions like sending external emails, booking client meetings, or updating deal stages. Your team reviews and approves the proposed action in one click before anything goes out.",
      },
      {
        id: "agent-faq-3",
        question: "Which AI models power StarEleven's custom AI agents?",
        answer:
          "Our agents support multi-model routing across Google Gemini, OpenAI GPT, Anthropic Claude, Groq, and OpenRouter—allowing fast models to handle classification while reasoning models handle complex research and drafting.",
      },
      {
        id: "agent-faq-4",
        question: "How long does it take to build and deploy a custom AI agent?",
        answer:
          "Most single-purpose sales, research, or operations agents move from workflow audit to live production in 7 to 14 days, starting with an interactive sandbox prototype in week one.",
      },
      {
        id: "agent-faq-5",
        question: "Can we connect our custom AI agents to StarEleven's SaaS workspace later?",
        answer:
          "Yes. Every custom agent architecture we design is compatible with StarEleven's multi-tenant Agent Studio so you can manage prompts, team permissions, and token quotas from a unified dashboard.",
      },
    ],
  },
  {
    id: "workflow-automation",
    icon: "Workflow",
    title: "Workflow Automation",
    badge: "API & Event Pipelines",
    metric: "< 5s Real-Time Trigger Sync",
    deploymentTime: "5–10 Days",
    bestFor: "Agencies, E-Commerce Brands, Service Businesses & Ops Teams",
    stack: ["n8n", "Webhooks", "REST APIs", "CRM Sync"],
    description:
      "Connect your existing software stack and automate end-to-end business processes—CRM updates, lead routing, invoicing alerts, and reporting—using n8n and custom AI logic.",
    answerFirstSummary:
      "StarEleven designs fault-tolerant workflow automation pipelines using n8n, webhooks, and custom AI classifiers to sync leads, route deals, trigger invoices, and deliver real-time Slack or email alerts across your CRM and internal apps in under 5 seconds.",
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
    architectureSteps: [
      {
        step: "01",
        title: "Real-Time Webhook & App Capture",
        detail:
          "Every form submission, payment event, WhatsApp inquiry, or email is captured instantaneously without polling delays.",
      },
      {
        step: "02",
        title: "AI Enrichment & Deduplication",
        detail:
          "Incoming records are cleaned, deduplicated against your CRM, and scored by intent and budget using structured AI logic.",
      },
      {
        step: "03",
        title: "Conditional Routing & Multi-App Sync",
        detail:
          "High-intent leads route immediately to the right owner in HubSpot, Pipedrive, Zoho, or GoHighLevel with instant Slack notifications.",
      },
      {
        step: "04",
        title: "Error Retry & Daily Ops Digest",
        detail:
          "Built-in retry queues prevent data loss during API rate limits, while automated daily summaries keep leadership informed.",
      },
    ],
    comparisonRows: [
      {
        criteria: "Lead Routing & CRM Entry Speed",
        manual: "30 minutes to 6 hours manual entry",
        stareleven: "Under 5 seconds real-time webhook sync",
      },
      {
        criteria: "Cross-App Data Accuracy",
        manual: "Frequent duplicate rows & missed fields",
        stareleven: "Automated validation, deduplication & formatting",
      },
      {
        criteria: "Execution Cost at Scale",
        manual: "High Zapier task markups or staff overtime",
        stareleven: "Self-hosted or optimized n8n pipelines you own",
      },
      {
        criteria: "Failure Recovery",
        manual: "Silent failures discovered days later",
        stareleven: "Dead-letter error alerts & automatic retry logic",
      },
    ],
    saasModule: {
      moduleName: "StarEleven MCP & Workflow Connector Hub",
      status: "SaaS Module Ready",
      headline: "Trigger Automated Workflows Straight From Your AI Chat",
      summary:
        "Bridge your n8n pipelines and REST webhooks directly into StarEleven's Command Center using Model Context Protocol (MCP) connectors with encrypted credential storage.",
      capabilities: [
        "MCP Connector Bridge",
        "Encrypted Webhook Vault",
        "CRM Lead Pipeline Sync",
      ],
      productHref: "/product",
    },
    faqs: [
      {
        id: "wf-faq-1",
        question: "Why does StarEleven use n8n and custom APIs instead of expensive Zapier chains?",
        answer:
          "n8n and custom webhook pipelines handle complex branching, AI classification, loops, and high-volume executions without per-step markup fees—and you retain full ownership of your workflow infrastructure.",
      },
      {
        id: "wf-faq-2",
        question: "Which CRMs and business tools can StarEleven connect?",
        answer:
          "We integrate HubSpot, GoHighLevel, Pipedrive, Zoho CRM, Salesforce, Airtable, Google Sheets, Slack, WhatsApp Business API, Stripe, Shopify, and any platform with a REST API or webhook.",
      },
      {
        id: "wf-faq-3",
        question: "What happens if an external API goes down mid-workflow?",
        answer:
          "Every production workflow includes exponential backoff retries, fallback branches, and instant Slack or email error alerts so zero customer leads or payment events are ever lost.",
      },
      {
        id: "wf-faq-4",
        question: "Can AI be embedded inside our existing operational workflows?",
        answer:
          "Yes. We embed structured LLM nodes inside workflows to classify support tickets, summarize discovery calls, extract invoice fields from PDFs, and draft tailored follow-up replies.",
      },
      {
        id: "wf-faq-5",
        question: "How fast can we automate our first core business workflow?",
        answer:
          "Most core lead-to-CRM, onboarding, or reporting pipelines are designed, tested, and launched in 5 to 10 business days.",
      },
    ],
  },
  {
    id: "ai-chatbots",
    icon: "MessageSquare",
    title: "AI Chatbots",
    badge: "Omnichannel Capture",
    metric: "Instant Sub-3s Customer Replies",
    deploymentTime: "5–10 Days",
    bestFor: "Real Estate, Healthcare Clinics, E-Commerce, Education & Agencies",
    stack: ["WhatsApp Business API", "Web Widget", "Calendar Sync", "CRM"],
    description:
      "Intelligent conversational AI assistants for WhatsApp, your website, and social DMs that answer product questions, qualify buyers, and book calendar appointments 24/7.",
    answerFirstSummary:
      "StarEleven builds 24/7 conversational AI chatbots for WhatsApp Business API, websites, and Instagram DMs that respond in under 3 seconds, qualify buyer intent, sync directly to your CRM, and book confirmed calendar appointments without human intervention.",
    tag: null,
    slug: "ai-chatbots",
    useCases: [
      "WhatsApp customer support & automated lead qualification",
      "Website visitor capture & instant calendar booking",
      "Instagram DM inquiry automation & catalog guidance",
    ],
    benefits: [
      "Instant 24/7 multi-language responses",
      "Never misses an after-hours lead",
      "Context-aware, natural conversations",
    ],
    ctaText: "Build My Chatbot",
    architectureSteps: [
      {
        step: "01",
        title: "Omnichannel Message Ingestion",
        detail:
          "Incoming WhatsApp messages, website chat prompts, and Instagram DMs route into a single stateful conversation engine.",
      },
      {
        step: "02",
        title: "Catalog & Policy Grounded Replies",
        detail:
          "The assistant answers pricing, service, and availability questions accurately in English, Urdu, or Roman Urdu using your verified data.",
      },
      {
        step: "03",
        title: "Lead Qualification & Calendar Booking",
        detail:
          "Qualified prospects are guided naturally to share contact details and pick an open Google Calendar or Calendly slot.",
      },
      {
        step: "04",
        title: "Instant Human Handoff & CRM Log",
        detail:
          "Complex or VIP inquiries escalate smoothly to your human team with full conversation context already logged in your CRM.",
      },
    ],
    comparisonRows: [
      {
        criteria: "First Response Time",
        manual: "15 minutes to several hours",
        stareleven: "Under 3 seconds, 24/7 including weekends",
      },
      {
        criteria: "Conversation Quality",
        manual: "Rigid button trees that frustrate buyers",
        stareleven: "Natural, context-aware AI tailored to your brand",
      },
      {
        criteria: "Appointment & Lead Capture",
        manual: "Back-and-forth manual scheduling",
        stareleven: "Automated qualification + direct calendar booking",
      },
      {
        criteria: "Multi-Language Support",
        manual: "Limited to agent shift availability",
        stareleven: "Fluent English, Urdu, Roman Urdu & global languages",
      },
    ],
    saasModule: {
      moduleName: "StarEleven Omnichannel Inbox & Lead Engine",
      status: "SaaS Module Ready",
      headline: "Manage AI Conversations & Qualified Leads in One Place",
      summary:
        "Pair your WhatsApp and web chatbots with StarEleven's multi-tenant workspace so your operators can monitor live transcripts, override replies, and track qualified pipeline leads.",
      capabilities: [
        "Industry AI Brain Presets",
        "Operator Live Takeover",
        "Automatic Lead Scoring",
      ],
      productHref: "/product",
    },
    faqs: [
      {
        id: "bot-faq-1",
        question: "Can StarEleven deploy an AI chatbot on official WhatsApp Business API?",
        answer:
          "Yes. We integrate directly with the official WhatsApp Business Cloud API so your business number handles unlimited concurrent chats, sends rich templates, and syncs leads without risking number bans.",
      },
      {
        id: "bot-faq-2",
        question: "Can the chatbot book appointments directly onto our team's calendar?",
        answer:
          "Yes. Once a visitor meets your qualification criteria, the assistant checks live availability on Google Calendar or Cal.com, reserves the slot, and sends confirmation details automatically.",
      },
      {
        id: "bot-faq-3",
        question: "Does the chatbot support Urdu, Roman Urdu, and English?",
        answer:
          "Yes. Our conversational agents detect the customer's language automatically and respond naturally in English, Urdu, Roman Urdu, Arabic, or Spanish while keeping product facts accurate.",
      },
      {
        id: "bot-faq-4",
        question: "How does human handoff work when a customer needs a real person?",
        answer:
          "Whenever a user asks for a human agent or triggers a high-value escalation rule, the bot notifies your team on Slack, email, or your CRM inbox with a complete summary of the chat.",
      },
      {
        id: "bot-faq-5",
        question: "How long does it take to launch a custom WhatsApp or website AI chatbot?",
        answer:
          "Most custom chatbots—including knowledge ingestion, qualification flow design, and CRM/calendar wiring—are tested and launched in 5 to 10 days.",
      },
    ],
  },
  {
    id: "rag-systems",
    icon: "Database",
    title: "RAG Systems & AI Knowledge Bases",
    badge: "Private Enterprise Brain",
    metric: "Source-Cited Grounded Answers",
    deploymentTime: "7–14 Days",
    bestFor: "Enterprises, Healthcare, Legal, Education, SaaS & Multi-Branch Teams",
    stack: ["Vector Search", "Supabase pgvector", "Hybrid Retrieval", "Citations"],
    description:
      "Private AI assistants trained on your company SOPs, PDFs, catalogs, and policies that deliver accurate, context-aware answers instantly.",
    answerFirstSummary:
      "StarEleven builds private Retrieval-Augmented Generation (RAG) knowledge bases backed by Supabase pgvector and hybrid semantic search that turn your company PDFs, SOPs, manuals, and product catalogs into an instant, source-cited AI assistant with zero public model training.",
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
    architectureSteps: [
      {
        step: "01",
        title: "Document Ingestion & Smart Chunking",
        detail:
          "PDFs, DOCX files, SOPs, Notion exports, and product tables are parsed, cleaned, and split into context-preserving semantic chunks.",
      },
      {
        step: "02",
        title: "Isolated Vector Indexing (pgvector)",
        detail:
          "Embeddings are stored inside tenant-scoped PostgreSQL pgvector tables with strict Row-Level Security so data never leaks across workspaces.",
      },
      {
        step: "03",
        title: "Hybrid Semantic + Keyword Retrieval",
        detail:
          "Each query runs both vector similarity and exact keyword matching to surface the most relevant passages, SKUs, or policy clauses.",
      },
      {
        step: "04",
        title: "Citation-Backed Synthesis",
        detail:
          "The AI generates a clear answer citing the exact source document and page—or explicitly states when information is missing rather than guessing.",
      },
    ],
    comparisonRows: [
      {
        criteria: "Finding Answers in Company Docs",
        manual: "15–30 minutes digging through folders & PDFs",
        stareleven: "Instant 2-second answer with exact document citation",
      },
      {
        criteria: "Hallucination & Accuracy Control",
        manual: "Generic ChatGPT guesses when unsure",
        stareleven: "Strict source-grounded retrieval with refusal guardrails",
      },
      {
        criteria: "Data Privacy & Confidentiality",
        manual: "Risk of employees pasting sensitive files into public AI",
        stareleven: "Private tenant-isolated database; never trains public models",
      },
      {
        criteria: "Employee Onboarding Speed",
        manual: "Repeated manager interruptions for basic SOPs",
        stareleven: "Self-serve 24/7 internal AI mentor trained on your SOPs",
      },
    ],
    saasModule: {
      moduleName: "StarEleven Private Knowledge & Document Vault",
      status: "SaaS Module Ready",
      headline: "Query Your Company Documents Inside Any Agent Session",
      summary:
        "Connect your private RAG index directly to StarEleven's multi-agent workspace so support, sales, and internal ops agents answer every question from verified company sources.",
      capabilities: [
        "Tenant-Scoped pgvector Index",
        "Source Document Citations",
        "Role-Based Access Control",
      ],
      productHref: "/product",
    },
    faqs: [
      {
        id: "rag-faq-1",
        question: "What is a RAG system and why is it better than pasting docs into ChatGPT?",
        answer:
          "Retrieval-Augmented Generation (RAG) indexes thousands of pages of your private company documents in a vector database and retrieves only the exact relevant paragraphs for each question—delivering higher accuracy, source citations, and persistent team access.",
      },
      {
        id: "rag-faq-2",
        question: "Is our company data used to train public AI models?",
        answer:
          "No. Your documents and embeddings stay inside your isolated Supabase PostgreSQL database with Row-Level Security, and API calls are configured with zero data-retention/training policies.",
      },
      {
        id: "rag-faq-3",
        question: "How do you prevent the AI from hallucinating answers not in our documents?",
        answer:
          "We enforce strict grounding prompts, relevance score thresholds, and source citations—so if an answer is not present in your uploaded SOPs or catalogs, the assistant explicitly says so instead of inventing facts.",
      },
      {
        id: "rag-faq-4",
        question: "What file formats can be indexed into our StarEleven RAG knowledge base?",
        answer:
          "We support PDFs, Word documents (DOCX), Markdown, CSV/Excel product catalogs, Notion/Confluence exports, and website sitemaps—with simple re-sync workflows whenever policies update.",
      },
      {
        id: "rag-faq-5",
        question: "Can both internal staff and external customers use the knowledge base?",
        answer:
          "Yes. We can partition indexes by access level so customers only query public product/support docs while internal employees query private SOPs, pricing sheets, and onboarding manuals.",
      },
    ],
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