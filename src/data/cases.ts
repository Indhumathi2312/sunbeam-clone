export interface CaseStudyItem {
  id: string;
  slug: string;
  company: string;
  metric: string;
  logo: string;
  logoAlt: string;
  logoAspect: number;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  previewImage: string;
  previewAlt: string;
  href: string;
}

export const casesData = {
  headingPrefix: "Growing stronger with Sunbeam.",
  headingMuted: "Stories from real businesses.",
  ctaLabel: "View more cases",
  ctaHref: "/case-studies",
  items: [
    {
      id: "laura",
      slug: "laura-increased-client-retention-by-35",
      company: "Laura",
      metric: "+35% client retention",
      logo: "/images/o0zPnYJrBxFal0bl3sdUuFlPjtg.svg",
      logoAlt: "Laura logo",
      logoAspect: 3.21875,
      title:
        "Laura Increased client retention by 35% with a more structured workflow",
      summary:
        "By centralizing client communication, proposals, and delivery milestones inside Sunbeam, Laura transformed scattered spreadsheets into a repeatable client experience.",
      challenge:
        "Client requests arrived across emails, chat threads, and disconnected docs, causing missed follow-ups and inconsistent project handoffs.",
      solution:
        "The team standardized intake with Sunbeam CRM pipelines, linked every signed proposal directly to task boards, and automated client status updates.",
      results: [
        "35% increase in repeat client retention within two quarters",
        "Zero missed handoff milestones across active retainers",
        "Faster proposal-to-kickoff turnaround from 5 days to under 24 hours",
      ],
      previewImage: "/images/gDg4yQYGKdSICQgDRS2PkT3iLE.jpg",
      previewAlt: "Laura case study preview",
      href: "/case-studies/laura-increased-client-retention-by-35",
    },
    {
      id: "next-wave",
      slug: "next-wave-cut-onboarding-time-by-40",
      company: "Next Wave",
      metric: "-40% onboarding time",
      logo: "/images/iSQrx1wp6Oar2vUWkP1UkmTmvDA.svg",
      logoAlt: "Next Wave logo",
      logoAspect: 5.3,
      title:
        "Next Wave cut customer onboarding time by 40% with streamlined processes",
      summary:
        "Next Wave replaced manual onboarding checklists and multi-tool invoicing with unified Sunbeam templates and automated kickoff scheduling.",
      challenge:
        "New customer onboarding required coordinating three separate tools for contracts, billing setup, and task assignment.",
      solution:
        "Using Sunbeam Proposals, Scheduling, and Tasks together, each signed agreement automatically triggers kickoff scheduling and billing milestones.",
      results: [
        "40% reduction in average customer onboarding time",
        "Clear visibility for both internal leads and client stakeholders",
        "Consistent billing schedules from day one",
      ],
      previewImage: "/images/TGZEGqpJzUykWPJ3Kl865iEHM.jpg",
      previewAlt: "Next Wave case study preview",
      href: "/case-studies/next-wave-cut-onboarding-time-by-40",
    },
    {
      id: "spectrum",
      slug: "spectrum-doubled-online-orders",
      company: "Spectrum",
      metric: "2x online orders",
      logo: "/images/yTwZr8iXmDRZLuLNWzKkcy4Q.svg",
      logoAlt: "Spectrum logo",
      logoAspect: 4.73333,
      title:
        "Spectrum Doubled online orders within six months of launching on the platform",
      summary:
        "Spectrum scaled recurring service bookings and streamlined invoicing, doubling order volume while keeping operations lean.",
      challenge:
        "Manual quoting and invoice follow-ups bottlenecked how many new service orders the operations team could fulfill each week.",
      solution:
        "Spectrum adopted Sunbeam Invoicing and CRM tracking to standardize estimates, accept online payments, and monitor revenue in real time.",
      results: [
        "2x growth in completed online orders within six months",
        "Faster invoice settlement with automated payment reminders",
        "Real-time revenue tracking across service categories",
      ],
      previewImage: "/images/veYaU0ZIJc33OTPXFFIGmS4SEg.jpg",
      previewAlt: "Spectrum case study preview",
      href: "/case-studies/spectrum-doubled-online-orders",
    },
  ] as CaseStudyItem[],
};
