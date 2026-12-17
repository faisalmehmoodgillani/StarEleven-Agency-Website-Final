export const productHighlights = [
  {
    id: "prod-hl-1",
    value: "24/7",
    label: "Always-On AI Assistants",
    detail: "Replies to customers, qualifies leads, and prepares tasks around the clock.",
  },
  {
    id: "prod-hl-2",
    value: "1 Workspace",
    label: "Everything Under One Roof",
    detail: "Keep your team, AI assistants, company docs, and messages in one private hub.",
  },
  {
    id: "prod-hl-3",
    value: "You Approve",
    label: "Full Human Control",
    detail: "Review and approve important emails or actions in one click before they go out.",
  },
  {
    id: "prod-hl-4",
    value: "$0 to Start",
    label: "Flexible Pricing",
    detail: "Start free by connecting your own AI account, or choose a ready-to-use plan.",
  },
];

export const productFeatures = [
  {
    id: "feat-workspace",
    title: "Private Team Workspaces",
    summary:
      "Every business or client gets its own separate, private workspace. Your chats, customer records, and company files stay completely separate from everyone else.",
  },
  {
    id: "feat-assistants",
    title: "Ready-Made Industry Assistants",
    summary:
      "Pick a ready assistant for Real Estate, E-Commerce, Healthcare, Education, or Agencies—then teach it your prices, policies, and tone in minutes.",
  },
  {
    id: "feat-approval",
    title: "One-Click Human Approval",
    summary:
      "Your AI does the heavy lifting—researching, drafting replies, and preparing updates—then pauses so you can approve or edit before anything is sent.",
  },
  {
    id: "feat-models",
    title: "Freedom to Choose Your AI",
    summary:
      "Switch smoothly between top AI assistants without being locked into one expensive subscription. Use the fastest option for simple tasks and the smartest for complex work.",
  },
  {
    id: "feat-google",
    title: "Connect Gmail & Calendar in Seconds",
    summary:
      "Link your email and calendar in one click so your assistant can check open time slots, book meetings, and draft follow-ups right where you already work.",
  },
  {
    id: "feat-team",
    title: "Simple Team Roles",
    summary:
      "Invite managers and team members with clear permissions. Owners stay in full control of billing, settings, and connected accounts.",
  },
];

export const productComparisonRows = [
  {
    criteria: "Privacy for Business & Client Files",
    oldWay: "Mixed inside one personal chat account",
    stareleven: "Separate, private workspace for every business",
  },
  {
    criteria: "Getting Real Work Done",
    oldWay: "Only gives you text to copy and paste",
    stareleven: "Qualifies leads, drafts emails, and books meetings",
  },
  {
    criteria: "Safety Before Sending",
    oldWay: "Easy to send mistakes by copying wrong text",
    stareleven: "Built-in one-click approval before anything goes out",
  },
  {
    criteria: "Pricing Flexibility",
    oldWay: "Locked into one monthly plan with strict limits",
    stareleven: "Start free with your own key or pick a managed plan",
  },
];

export const productPlans = [
  {
    id: "byok_free",
    name: "BYOK Free",
    price: "$0",
    period: "/month",
    badge: "Start Free",
    description:
      "Best if you already have your own AI account key and want a private workspace to organize your assistants.",
    features: [
      "Private business workspace",
      "Connect your own AI key safely",
      "Ready-made industry assistant templates",
      "One-click approval before sending actions",
    ],
    cta: "Start Free",
    highlighted: false,
  },
  {
    id: "managed_starter",
    name: "Managed Starter",
    price: "$49",
    period: "/month",
    badge: null,
    description:
      "Everything set up and ready to use—no need to manage your own AI keys or extra accounts.",
    features: [
      "AI usage included every month",
      "Connect Gmail & Google Calendar",
      "Lead capture & follow-up assistants",
      "Email & chat support",
    ],
    cta: "Choose Starter",
    highlighted: false,
  },
  {
    id: "managed_growth",
    name: "Managed Growth",
    price: "$149",
    period: "/month",
    badge: "Most Popular",
    description:
      "Built for growing teams that want multiple AI assistants handling sales, support, and daily operations.",
    features: [
      "Higher monthly AI usage limit",
      "Multiple team seats with clear roles",
      "Train assistants on your company docs",
      "Priority onboarding & support",
    ],
    cta: "Choose Growth",
    highlighted: true,
  },
  {
    id: "managed_agency",
    name: "Managed Agency",
    price: "$399",
    period: "/month",
    badge: "For Agencies",
    description:
      "Run separate, private AI workspaces for multiple clients from one clean dashboard.",
    features: [
      "Multiple isolated client workspaces",
      "Highest monthly usage capacity",
      "Dedicated setup guidance",
      "Priority live support",
    ],
    cta: "Choose Agency",
    highlighted: false,
  },
];

export const productFaqs = [
  {
    id: "prod-faq-1",
    question: "Do I need any technical skills to use StarEleven AI?",
    answer:
      "No. StarEleven is built for business owners and teams—not developers. You choose an assistant for your industry, add your business details, and start getting help right away from a clean dashboard.",
  },
  {
    id: "prod-faq-2",
    question: "How is this different from a regular chat tool like ChatGPT?",
    answer:
      "A regular chat tool only replies with text that you still have to copy and paste. StarEleven gives your business a private workspace, connects to your email and calendar, keeps each client separate, and lets you approve actions in one click.",
  },
  {
    id: "prod-faq-3",
    question: "Can I stay in control of what the AI sends to my customers?",
    answer:
      "Yes. Your assistant prepares the reply, email, or booking first and pauses for your review. Nothing important goes out until you click Approve.",
  },
  {
    id: "prod-faq-4",
    question: "What is the difference between the Free plan and Managed plans?",
    answer:
      "On the Free plan ($0/month), you plug in your own AI account key and pay your provider directly. On Managed plans ($49, $149, or $399/month), everything is included in one simple monthly bill.",
  },
  {
    id: "prod-faq-5",
    question: "Are my company files and customer details kept private?",
    answer:
      "Yes. Every business gets its own separate workspace so your documents, messages, and customer details stay private and are never shared with other businesses.",
  },
];