import { CHECKOUT_URL } from "./site";

export interface FeatureTag {
  label: string;
  icon: string;
}

export interface FeatureCardItem {
  id: string;
  title: string;
  description: string;
  tags: FeatureTag[];
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  stickyTop: number;
}

export const featuresData = {
  heading: "Manage your business with clarity and control",
  cards: [
    {
      id: "client-management",
      title: "Client Management",
      description:
        "Build stronger relationships and manage every client interaction in one place. Track leads with CRM, create professional proposals, and keep your sales pipeline organized from first contact to signed deal.",
      tags: [
        { label: "CRM", icon: "/svg/icon-crm.svg" },
        { label: "Invoicing", icon: "/svg/icon-invoicing.svg" },
        { label: "Proposals", icon: "/svg/icon-proposals.svg" },
        { label: "Scheduling", icon: "/svg/icon-scheduling.svg" },
      ],
      ctaLabel: "Try for free",
      ctaHref: CHECKOUT_URL,
      image: "/images/y7ButnPqoHClAUMwzF6HrUNKk.jpg",
      imageAlt: "Task board interface",
      stickyTop: 90,
    },
    {
      id: "project-management",
      title: "Project Management",
      description:
        "Plan, schedule, and deliver projects without the chaos. Organize tasks, manage timelines, and keep your team aligned with simple scheduling and clear project visibility.",
      tags: [
        { label: "CRM", icon: "/svg/icon-crm.svg" },
        { label: "Proposals", icon: "/svg/icon-proposals.svg" },
        { label: "Scheduling", icon: "/svg/icon-scheduling.svg" },
      ],
      ctaLabel: "Try for free",
      ctaHref: CHECKOUT_URL,
      image: "/images/e2Jp8RyhebvUfizfkcC3LdY1Sw0.jpg",
      imageAlt: "Project list interface",
      stickyTop: 105,
    },
    {
      id: "finance-management",
      title: "Finance Management",
      description:
        "Stay on top of your business finances with minimal effort. Send invoices, track payments, and monitor revenue so you always know where your business stands.",
      tags: [
        { label: "CRM", icon: "/svg/icon-crm.svg" },
        { label: "Invoicing", icon: "/svg/icon-invoicing.svg" },
      ],
      ctaLabel: "Try for free",
      ctaHref: CHECKOUT_URL,
      image: "/images/0d3S2AESGnOcvHcfd3slO6tlK80.jpg",
      imageAlt: "Analytical dashboard",
      stickyTop: 120,
    },
  ] as FeatureCardItem[],
};
