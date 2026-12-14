/**
 * Single source of truth for Realtor + brokerage facts.
 * Every value below is a placeholder pending real business information.
 * Replace before production launch — see CALIFORNIA DRE compliance notes
 * in README / spec section 21. Do not invent license numbers or facts.
 */

export interface ServiceCity {
  name: string;
  slug: string;
  description: string;
}

export const realtor = {
  fullName: "Payal Patel",
  licensedName: "Payal Patel",
  title: "Realtor®",
  dreLicenseNumber: "[EDIT ME: 8-digit CA DRE #]",
  phone: "(555) 010-2024",
  email: "payalpatelrealtor@gmail.com",
  headshotSrc: "/placeholders/agent-portrait.svg",

  bio: {
    short:
      "Payal Patel is a California Realtor® known for attentive, detail-driven guidance through every stage of buying or selling a home.",
    philosophy:
      "Real estate is personal — Payal takes the time to understand each client's goals and guides them with clear communication, market expertise, and steady support from first showing to closing day.",
    longForm: [
      "Payal got her start in real estate after years of watching friends and family navigate the home-buying process without a clear guide at their side. That experience shaped a simple goal: make every client feel informed, prepared, and confident at every step.",
      "Her approach blends careful market research with genuine listening — understanding not just what a client is searching for, but why, so the properties and strategies she brings to the table actually fit their life.",
      "Today, Payal works with buyers and sellers across the greater Bay Area, drawing on local market knowledge and a hands-on style to help clients make confident, well-informed decisions.",
    ],
  },

  yearsExperience: 9 as number | null,

  brokerage: {
    name: "Alliance Bay Realty",
    url: "https://cshahrealty.com/",
    responsibleBrokerName: "Chintan Shah",
    brokerDreLicenseNumber: "[EDIT ME: 8-digit CA DRE # — not shown on cshahrealty.com]",
    address: "[EDIT ME: Alliance Bay Realty office address]",
    phone: "[EDIT ME: Alliance Bay Realty phone]",
  },

  serviceCities: [
    {
      name: "Santa Clara",
      slug: "santa-clara",
      description: "A tech-hub market with strong demand for single-family homes and townhomes near major employers.",
    },
    {
      name: "Los Altos",
      slug: "los-altos",
      description: "One of the Bay Area's most competitive markets — top-rated schools and sought-after single-family homes.",
    },
    {
      name: "Fremont",
      slug: "fremont",
      description: "A growing market with strong value across single-family homes, townhomes, and condos for families and first-time buyers.",
    },
    {
      name: "Pleasanton",
      slug: "pleasanton",
      description: "A steady suburban market known for family-friendly neighborhoods and highly rated schools.",
    },
    {
      name: "San Jose (Evergreen)",
      slug: "san-jose-evergreen",
      description: "A well-established South Bay neighborhood with a mix of single-family homes and townhomes.",
    },
  ] as ServiceCity[],

  social: {
    instagram: "https://instagram.com/payalpatelrealtor",
    facebook: "https://facebook.com/payalpatelrealtor",
    linkedin: "https://linkedin.com/in/payalpatelrealtor",
  },
} as const;
