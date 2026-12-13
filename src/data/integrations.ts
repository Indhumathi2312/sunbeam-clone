import { CHECKOUT_URL } from "./site";

export interface OrbitalIcon {
  id: string;
  src: string;
  alt: string;
  positionClass: string;
}

export const integrationsData = {
  heading: "Work smarter by keeping everything in one place",
  ctaLabel: "Try for free",
  ctaHref: CHECKOUT_URL,
  outerRingIcons: [
    {
      id: "outer-slack",
      src: "/svg/integ-slack.svg",
      alt: "Slack integration",
      positionClass: "orbit-outer-1",
    },
    {
      id: "outer-notion",
      src: "/svg/integ-notion.svg",
      alt: "Notion integration",
      positionClass: "orbit-outer-2",
    },
    {
      id: "outer-loom",
      src: "/svg/integ-loom.svg",
      alt: "Loom integration",
      positionClass: "orbit-outer-3",
    },
    {
      id: "outer-linear",
      src: "/svg/integ-linear.svg",
      alt: "Linear integration",
      positionClass: "orbit-outer-4",
    },
    {
      id: "outer-dropbox",
      src: "/svg/integ-dropbox.svg",
      alt: "Dropbox integration",
      positionClass: "orbit-outer-5",
    },
    {
      id: "outer-gdrive",
      src: "/svg/integ-gdrive.svg",
      alt: "Google Drive integration",
      positionClass: "orbit-outer-6",
    },
    {
      id: "outer-figma",
      src: "/svg/integ-figma.svg",
      alt: "Figma integration",
      positionClass: "orbit-outer-7",
    },
    {
      id: "outer-asana",
      src: "/svg/integ-asana.svg",
      alt: "Asana integration",
      positionClass: "orbit-outer-8",
    },
    {
      id: "outer-calendar",
      src: "/svg/integ-calendar.svg",
      alt: "Calendar integration",
      positionClass: "orbit-outer-9",
    },
    {
      id: "outer-zoom",
      src: "/svg/integ-zoom.svg",
      alt: "Zoom integration",
      positionClass: "orbit-outer-10",
    },
  ] as OrbitalIcon[],
  innerRingIcons: [
    {
      id: "inner-notion",
      src: "/svg/integ-notion.svg",
      alt: "Notion integration",
      positionClass: "orbit-inner-1",
    },
    {
      id: "inner-figma",
      src: "/svg/integ-figma.svg",
      alt: "Figma integration",
      positionClass: "orbit-inner-2",
    },
    {
      id: "inner-loom",
      src: "/svg/integ-loom.svg",
      alt: "Loom integration",
      positionClass: "orbit-inner-3",
    },
    {
      id: "inner-zoom",
      src: "/svg/integ-zoom.svg",
      alt: "Zoom integration",
      positionClass: "orbit-inner-4",
    },
    {
      id: "inner-asana",
      src: "/svg/integ-asana.svg",
      alt: "Asana integration",
      positionClass: "orbit-inner-5",
    },
    {
      id: "inner-linear",
      src: "/svg/integ-linear.svg",
      alt: "Linear integration",
      positionClass: "orbit-inner-6",
    },
    {
      id: "inner-dropbox",
      src: "/svg/integ-dropbox.svg",
      alt: "Dropbox integration",
      positionClass: "orbit-inner-7",
    },
    {
      id: "inner-calendar",
      src: "/svg/integ-calendar.svg",
      alt: "Calendar integration",
      positionClass: "orbit-inner-8",
    },
    {
      id: "inner-slack",
      src: "/svg/integ-slack.svg",
      alt: "Slack integration",
      positionClass: "orbit-inner-9",
    },
    {
      id: "inner-gdrive",
      src: "/svg/integ-gdrive.svg",
      alt: "Google Drive integration",
      positionClass: "orbit-inner-10",
    },
  ] as OrbitalIcon[],
};
