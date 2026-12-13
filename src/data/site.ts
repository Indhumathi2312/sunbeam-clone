export interface NavProductItem {
  label: string;
  href: string;
  icon: "crm" | "invoicing" | "scheduling" | "proposals" | "tasks";
  description: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export const CHECKOUT_URL =
  "https://buy.polar.sh/polar_cl_W1eJc149XD8aDBcd9NYt41qBjPNYlUmk19dcb0WyZvt?product_id=31ff61a4-894d-44a2-b5f5-7abb5bc903bc";

export const siteConfig = {
  brandName: "Sunbeam",
  title: "Sunbeam | Run your service business, minus the heavy",
  description:
    "All-in-one software for modern service businesses: projects, clients, and billing in one friendly place.",
  favicon: "/images/cBIV5qqRcloMnbfSKH4iGjPGrqw.png",
  appleTouchIcon: "/images/MTfnFDkTlWOGY0uiTmOSYb4hOc.png",
  ogImage: "/images/8GU1yW9pMaqc7o9CQfu7jj3pfF8.png",
  primaryCta: {
    label: "Try for free",
    href: CHECKOUT_URL,
  },
  loginCta: {
    label: "Login",
    href: CHECKOUT_URL,
  },
  floatingBadge: {
    label: "Get Sunbeam",
    href: CHECKOUT_URL,
  },
};

export const productMenuItems: NavProductItem[] = [
  {
    label: "CRM",
    href: "/product/crm-product-page",
    icon: "crm",
    description: "Manage leads and client pipelines",
  },
  {
    label: "Invoicing",
    href: "/product/invoicing-product-page",
    icon: "invoicing",
    description: "Send invoices and track payments",
  },
  {
    label: "Scheduling",
    href: "/product/scheduling-product-page",
    icon: "scheduling",
    description: "Organize timelines and team shifts",
  },
  {
    label: "Proposals",
    href: "/product/proposals-product-page",
    icon: "proposals",
    description: "Create fast, clear estimates",
  },
  {
    label: "Tasks",
    href: "/product/tasks-product-page",
    icon: "tasks",
    description: "Keep project deliverables on track",
  },
];

export const navLinks: NavLinkItem[] = [
  { label: "Case studies", href: "/case-studies" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
