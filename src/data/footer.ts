import { CHECKOUT_URL } from "./site";

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: string;
}

export const footerData = {
  cta: {
    title: "Streamline your business",
    subtitle:
      "Start using Sunbeam today and take your business to the next level.",
    buttonLabel: "Let’s get started",
    buttonHref: CHECKOUT_URL,
  },
  decorations: {
    violetMascot: {
      src: "/images/QD2NkGq2ReBFZuKx3auIinfobU.png",
      alt: "Violet smiley mascot illustration",
    },
    blueMascot: {
      src: "/images/h3gaVIQqIusArb6rhZf5RhcLaRc.png",
      alt: "Blue smiley mascot illustration",
    },
    cloudTop: {
      src: "/images/ai0VvHqHujcuSlk64cKXqCk9oIU.png",
      alt: "Soft cloud illustration",
    },
    cloudBottom: {
      src: "/images/KT6DMEdx3GX9DMKyuciPrJEdIc.png",
      alt: "Soft cloud illustration",
    },
  },
  socialLinks: [
    {
      id: "facebook",
      label: "Facebook",
      href: "https://apollostudio.design/",
      icon: "/svg/social-facebook.svg",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://apollostudio.design/",
      icon: "/svg/social-instagram.svg",
    },
    {
      id: "x",
      label: "X",
      href: "https://x.com/alexprokhorov",
      icon: "/svg/social-x.svg",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/alexprokhorov/",
      icon: "/svg/social-linkedin.svg",
    },
  ] as SocialLink[],
  columns: [
    {
      heading: "Products",
      links: [
        { label: "CRM", href: "/product/crm-product-page" },
        { label: "Invoicing", href: "/product/invoicing-product-page" },
        { label: "Scheduling", href: "/product/scheduling-product-page" },
        { label: "Proposals", href: "/product/proposals-product-page" },
        { label: "Tasks", href: "/product/tasks-product-page" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "Case Studies", href: "/case-studies" },
        { label: "Pricing", href: "/pricing" },
        { label: "Blog", href: "/blog" },
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      heading: "Resources",
      links: [
        { label: "Terms of services", href: "/terms-conditions" },
        { label: "Privacy policy", href: "/terms-conditions#privacy" },
        { label: "404", href: "/404" },
      ],
    },
  ] as FooterColumn[],
  copyright: {
    text: "© 2026 Sunbeam. The fun template. Designed by",
    authorLabel: "Apollo Studio",
    authorHref: "https://apollostudio.design/",
  },
};
