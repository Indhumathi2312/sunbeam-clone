export interface CompanyLogo {
  id: string;
  src: string;
  alt: string;
}

export const logosData = {
  title: "100+ Companies Using Our Service",
  ctaLabel: "View cases",
  ctaHref: "/case-studies",
  row1: [
    { id: "logo-r1", src: "/svg/logo-row-1.svg", alt: "Partner company logo 1" },
    { id: "logo-1", src: "/svg/logo-1.svg", alt: "Partner company logo 2" },
    { id: "logo-2", src: "/svg/logo-2.svg", alt: "Partner company logo 3" },
    { id: "logo-7", src: "/svg/logo-7.svg", alt: "Partner company logo 4" },
  ] as CompanyLogo[],
  row2: [
    { id: "logo-3", src: "/svg/logo-3.svg", alt: "Partner company logo 5" },
    { id: "logo-4", src: "/svg/logo-4.svg", alt: "Partner company logo 6" },
    { id: "logo-5", src: "/svg/logo-5.svg", alt: "Partner company logo 7" },
    { id: "logo-6", src: "/svg/logo-6.svg", alt: "Partner company logo 8" },
  ] as CompanyLogo[],
};
