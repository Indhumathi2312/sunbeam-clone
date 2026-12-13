export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
  avatarAlt: string;
}

export const testimonialsData = {
  heading: "Real feedback from customers using Sunbeam",
  ctaLabel: "See customer stories",
  ctaHref: "/case-studies",
  columns: [
    [
      {
        id: "linda-smith",
        quote:
          "A simple platform that quickly connected our shop with thousands of new customers.",
        name: "Linda Smith",
        role: "Small business owner",
        avatar: "/images/9Ish4xInFdtjW8PTKtBGBbRSVC4.png",
        avatarAlt: "Linda Smith",
      },
      {
        id: "david-harper",
        quote: "Reliable marketplace that brings consistent daily orders",
        name: "David Harper",
        role: "Business owner",
        avatar: "/images/GWdQYeo0KMGKx9BTQe9vI8uE7PQ.jpg",
        avatarAlt: "David Harper",
      },
    ],
    [
      {
        id: "daniel-carter",
        quote:
          "Great tool for scaling online flower sales without complex integrations",
        name: "Daniel Carter",
        role: "Founder",
        avatar: "/images/dcEeAoKpxW1uvSTh8HM1ESKcy8k.jpg",
        avatarAlt: "Daniel Carter",
      },
      {
        id: "natalie-collins",
        quote: "Easy onboarding and immediate results for our business",
        name: "Natalie Collins",
        role: "CEO",
        avatar: "/images/cGHhRXstSZxKlN7ZWdWiXEGEhk.jpg",
        avatarAlt: "Natalie Collins",
      },
    ],
    [
      {
        id: "michael-turner",
        quote:
          "After joining Sunbeam, our online revenue grew noticeably within months",
        name: "Michael Turner",
        role: "Store manager",
        avatar: "/images/Zt3c9uG3zrz1ZvL0vAix7vnbjw.jpg",
        avatarAlt: "Michael Turner",
      },
      {
        id: "alexander-reed",
        quote:
          "Sunbeam made delivery management and order flow much easier for our team",
        name: "Alexander Reed",
        role: "Founder",
        avatar: "/images/EzWJxcU5txzcr5EjUz4PEBtjk.jpg",
        avatarAlt: "Alexander Reed",
      },
    ],
  ] as TestimonialItem[][],
};
