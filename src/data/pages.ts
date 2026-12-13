import { CHECKOUT_URL } from "./site";

export interface ProductPageContent {
  slug: string;
  badge: string;
  title: string;
  subtitle: string;
  icon: string;
  screenshot: string;
  screenshotAlt: string;
  highlights: { title: string; description: string }[];
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  featured?: boolean;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface BlogPostItem {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
}

export const productPagesData: Record<string, ProductPageContent> = {
  "crm-product-page": {
    slug: "crm-product-page",
    badge: "CRM",
    title: "Build stronger client relationships without the clutter",
    subtitle:
      "Track leads, organize contacts, and keep every conversation and deal stage visible in one friendly workspace.",
    icon: "/svg/icon-crm.svg",
    screenshot: "/images/ozpIAGYa4ZFp2vouM0eslh9FsHU.png",
    screenshotAlt: "Sunbeam CRM project details interface",
    highlights: [
      {
        title: "Visual Deal Pipelines",
        description:
          "Move prospects smoothly from first inquiry through discovery, proposal, and signed agreement.",
      },
      {
        title: "Centralized Contact Profiles",
        description:
          "Keep primary contacts, final approvers, company metadata, and activity timelines side by side.",
      },
      {
        title: "Instant Project Handoff",
        description:
          "Convert closed opportunities into live delivery projects with zero duplicate data entry.",
      },
    ],
  },
  "invoicing-product-page": {
    slug: "invoicing-product-page",
    badge: "Invoicing",
    title: "Get paid faster with clean, automated invoicing",
    subtitle:
      "Create itemized invoices in seconds, monitor payment status, and keep business revenue predictable.",
    icon: "/svg/icon-invoicing.svg",
    screenshot: "/images/7nJ4mHqyaZdeQzxj9x2d1WW6Sc.png",
    screenshotAlt: "Sunbeam invoicing interface",
    highlights: [
      {
        title: "One-Click Billing",
        description:
          "Turn approved proposals and completed project milestones directly into ready-to-send invoices.",
      },
      {
        title: "Live Revenue Insights",
        description:
          "See paid, pending, and overdue balances at a glance without digging through spreadsheets.",
      },
      {
        title: "Gentle Automated Reminders",
        description:
          "Reduce late payments with friendly, scheduled follow-ups sent automatically.",
      },
    ],
  },
  "scheduling-product-page": {
    slug: "scheduling-product-page",
    badge: "Scheduling",
    title: "Keep every timeline and milestone on schedule",
    subtitle:
      "Coordinate team availability, client kickoffs, and delivery dates in one shared calendar.",
    icon: "/svg/icon-scheduling.svg",
    screenshot: "/images/UAUhtDXVqelk2HvtOWkqeN0m8.png",
    screenshotAlt: "Sunbeam scheduling interface",
    highlights: [
      {
        title: "Clear Capacity Planning",
        description:
          "Spot overlapping deadlines early and balance workloads calmly across your team.",
      },
      {
        title: "Connected Calendar Sync",
        description:
          "Keep client calls and internal project milestones aligned with your existing calendar tools.",
      },
      {
        title: "Milestone Visibility",
        description:
          "Share realistic delivery dates with clients so everyone stays on the same page.",
      },
    ],
  },
  "proposals-product-page": {
    slug: "proposals-product-page",
    badge: "Proposals",
    title: "Send crisp proposals that win clients faster",
    subtitle:
      "Craft transparent estimates and scope breakdowns that make saying yes effortless.",
    icon: "/svg/icon-proposals.svg",
    screenshot: "/images/M0XUwAYEasF4CIHMYD2kfk750I.png",
    screenshotAlt: "Sunbeam proposals interface",
    highlights: [
      {
        title: "Reusable Scope Templates",
        description:
          "Launch consistent service proposals in minutes instead of rewriting documents from scratch.",
      },
      {
        title: "Clear Pricing Breakdowns",
        description:
          "Present line items, optional add-ons, and payment terms in a layout clients love reading.",
      },
      {
        title: "Seamless Approval Flow",
        description:
          "Track when proposals are viewed and trigger tasks and invoicing as soon as they are signed.",
      },
    ],
  },
  "tasks-product-page": {
    slug: "tasks-product-page",
    badge: "Tasks",
    title: "Deliver every project without the chaos",
    subtitle:
      "Organize backlog items, daily priorities, and team assignments in a calm, visual board.",
    icon: "/svg/icon-tasks.svg",
    screenshot: "/images/xEW1o4LazXMVXULdDGgNUGf5du8.png",
    screenshotAlt: "Sunbeam tasks board interface",
    highlights: [
      {
        title: "Board & List Views",
        description:
          "Switch effortlessly between Kanban workflows and structured task lists as projects evolve.",
      },
      {
        title: "Context Right on Every Card",
        description:
          "Keep attachments, comments, due dates, and assignees attached to the exact deliverable.",
      },
      {
        title: "Built for Service Teams",
        description:
          "Connect every task directly to a client account, timeline, and billing milestone.",
      },
    ],
  },
};

export const pricingPageData = {
  title: "Simple, transparent pricing for growing teams",
  subtitle:
    "Start free and upgrade when your service business is ready for unlimited projects, invoicing, and team collaboration.",
  tiers: [
    {
      id: "starter",
      name: "Starter",
      price: "$49",
      period: "/month",
      description:
        "Everything solo operators and small studios need to manage clients, proposals, and billing.",
      features: [
        "Up to 15 active client projects",
        "CRM pipeline & contact directory",
        "Proposals & automated invoicing",
        "Standard email support",
      ],
      ctaLabel: "Try for free",
      ctaHref: CHECKOUT_URL,
    },
    {
      id: "pro",
      name: "Professional",
      price: "$99",
      period: "/month",
      featured: true,
      description:
        "Full operational clarity for established service businesses scaling delivery and revenue.",
      features: [
        "Unlimited projects, clients, and proposals",
        "Team scheduling & task boards",
        "Revenue & financial insights dashboard",
        "Priority onboarding & integrations",
      ],
      ctaLabel: "Let’s get started",
      ctaHref: CHECKOUT_URL,
    },
  ] as PricingTier[],
  faqs: [
    {
      q: "Can I try Sunbeam before committing to a plan?",
      a: "Yes — you can start with a free trial and explore CRM, proposals, scheduling, tasks, and invoicing with your team.",
    },
    {
      q: "Can I switch plans or cancel anytime?",
      a: "Yes. Upgrade, downgrade, or cancel directly from your workspace billing settings with no hidden fees.",
    },
    {
      q: "What tools integrate with Sunbeam?",
      a: "Sunbeam connects smoothly with Slack, Notion, Google Drive, Figma, Asana, Linear, Loom, Dropbox, Zoom, and your calendar.",
    },
  ],
};

export const blogPageData = {
  title: "Stories & guides for modern service teams",
  subtitle:
    "Practical playbooks on client retention, clean project handoffs, and stress-free billing.",
  posts: [
    {
      id: "client-onboarding",
      category: "Operations",
      date: "Oct 18, 2026",
      title: "How structured workflows cut client onboarding time by 40%",
      excerpt:
        "Replace scattered intake emails with a repeatable proposal-to-kickoff pipeline your clients immediately trust.",
      image: "/images/y7ButnPqoHClAUMwzF6HrUNKk.jpg",
    },
    {
      id: "pricing-proposals",
      category: "Growth",
      date: "Oct 09, 2026",
      title: "Designing proposals that close faster without discounting",
      excerpt:
        "Clear scope milestones and transparent payment schedules remove friction before the kickoff call even begins.",
      image: "/images/e2Jp8RyhebvUfizfkcC3LdY1Sw0.jpg",
    },
    {
      id: "finance-clarity",
      category: "Finance",
      date: "Sep 27, 2026",
      title: "Staying on top of recurring service revenue in 10 minutes a week",
      excerpt:
        "Connect project completion directly to automated invoices so nothing slips through the cracks.",
      image: "/images/0d3S2AESGnOcvHcfd3slO6tlK80.jpg",
    },
  ] as BlogPostItem[],
};

export const aboutPageData = {
  title: "Built to make running a service business feel light again",
  subtitle:
    "We believe software for agencies, studios, and modern service teams should be warm, clear, and joyful to use every single day.",
  values: [
    {
      title: "Clarity over bloat",
      description:
        "Only the workflows you actually use every week—CRM, proposals, scheduling, tasks, and invoicing—working together cleanly.",
    },
    {
      title: "Built for real teams",
      description:
        "Designed around how client work actually flows from first conversation to final invoice.",
    },
    {
      title: "Friendly by design",
      description:
        "Warm typography, calm surfaces, and approachable visuals that take the heaviness out of daily operations.",
    },
  ],
};

export const contactPageData = {
  title: "Let’s talk about your workflow",
  subtitle:
    "Have questions about migrating your team, pricing, or custom integrations? Send us a message and we will get right back to you.",
  email: "hello@sunbeam.framer.media",
};
