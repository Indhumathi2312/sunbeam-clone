import { CHECKOUT_URL } from "./site";

export type ShowcaseTabId =
  | "crm"
  | "invoicing"
  | "scheduling"
  | "proposals"
  | "tasks";

export interface ShowcaseTab {
  id: ShowcaseTabId;
  label: string;
  icon: string;
  image: string;
  alt: string;
}

export interface BenefitCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconAlt: string;
  image: string;
  imageAlt: string;
}

export const heroData = {
  reviewsCount: "1200+ Reviews",
  starsIcon: "/svg/stars-5.svg",
  headline: "Make running your service business fun again",
  subtitle:
    "All-in-one software for modern service businesses: projects, clients, and billing, all in one place",
  primaryCta: {
    label: "Try for free",
    href: CHECKOUT_URL,
  },
  secondaryCta: {
    label: "Contact us",
    href: "/contact",
  },
  decorations: {
    pinkMascot: {
      src: "/images/RLU2hsSKDveC2VpoHqketjvTr3s.png",
      alt: "Pink smiley mascot illustration",
    },
    blueMascot: {
      src: "/images/O6kGvJ0evHtAgal4n8NVHS6uSk.png",
      alt: "Blue smiley mascot illustration",
    },
    blueCircle: {
      src: "/images/9yAPstk3mGWwVwWGnAzRbUtJApo.png",
      alt: "Blue circle shape illustration",
    },
    greenSquare: {
      src: "/images/M2X9pjCJwdQIDSgXeFsJ66UcNM.png",
      alt: "Green square shape illustration",
    },
  },
  showcaseBg: {
    src: "/images/rc75NSt7J17IDJDdESD4BWY5U.jpg",
    alt: "Showcase background illustration",
  },
  showcaseTabs: [
    {
      id: "crm",
      label: "CRM",
      icon: "/svg/icon-crm.svg",
      image: "/images/ozpIAGYa4ZFp2vouM0eslh9FsHU.png",
      alt: "Project details interface",
    },
    {
      id: "invoicing",
      label: "Invoicing",
      icon: "/svg/icon-invoicing.svg",
      image: "/images/7nJ4mHqyaZdeQzxj9x2d1WW6Sc.png",
      alt: "Invoice illustration",
    },
    {
      id: "scheduling",
      label: "Scheduling",
      icon: "/svg/icon-scheduling.svg",
      image: "/images/UAUhtDXVqelk2HvtOWkqeN0m8.png",
      alt: "Scheduling illustration",
    },
    {
      id: "proposals",
      label: "Proposals",
      icon: "/svg/icon-proposals.svg",
      image: "/images/M0XUwAYEasF4CIHMYD2kfk750I.png",
      alt: "Proposals illustration",
    },
    {
      id: "tasks",
      label: "Tasks",
      icon: "/svg/icon-tasks.svg",
      image: "/images/xEW1o4LazXMVXULdDGgNUGf5du8.png",
      alt: "Tasks illustration",
    },
  ] as ShowcaseTab[],
  benefitCards: [
    {
      id: "save-time",
      title: "Save Time",
      description:
        "Automate routine tasks and simplify daily operations so you can focus on growing your business.",
      icon: "/images/LPdufcuk7MyTCls6kV1b0xX47WQ.png",
      iconAlt: "Smiling blue character icon",
      image: "/images/t8P00E5cZjqMUE2I7Xiq3PqjJts.jpg",
      imageAlt: "Automated workflow preview",
    },
    {
      id: "win-clients",
      title: "Win More Clients",
      description:
        "Create fast, professional estimates and deliver a smooth experience that helps you close more deals.",
      icon: "/images/KxFf6CHPmeuaZwQtgAu2oMEXDmM.png",
      iconAlt: "Smiling abstract character",
      image: "/images/MPQNyOLhm4fI132pePtZnULO4.png",
      imageAlt: "Sunbeam deals pipeline interface preview",
    },
    {
      id: "stay-in-control",
      title: "Stay in Control",
      description:
        "Manage projects, clients, and finances in one place with clear insights for smarter decisions.",
      icon: "/images/vEe4cNal39f8oqwUCKk5JfVTYo.png",
      iconAlt: "Smiling abstract character",
      image: "/images/6Hnxo5ryqpBdNaWRqhgMg4.png",
      imageAlt: "Sunbeam business insights dashboard preview",
    },
  ] as BenefitCard[],
};
