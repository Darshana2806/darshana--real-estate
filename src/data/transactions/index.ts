import type { Transaction } from "./types";

/**
 * DEMO DATA ONLY. Sample closed-transaction fixtures for layout purposes.
 * Replace with verified, authorized transaction records before production use.
 */
export const demoTransactions: Transaction[] = [
  {
    slug: "demo-sold-hillside",
    isDemo: true,
    city: "Pasadena",
    propertyType: "Single Family",
    status: "Sold",
    soldDate: "2026-03-01",
    soldPrice: null,
    description:
      "(Demo transaction) A hillside family home sold after a multiple-offer situation, closing above the original list price.",
    images: ["/placeholders/property-hillside.svg"],
    clientFeedback: null,
  },
  {
    slug: "demo-sold-coastal",
    isDemo: true,
    city: "Santa Monica",
    propertyType: "Condominium",
    status: "Sold",
    soldDate: "2025-11-15",
    soldPrice: null,
    description:
      "(Demo transaction) A coastal condo sold to a first-time buyer, guided through a competitive beach-adjacent market.",
    images: ["/placeholders/property-coastal.svg"],
    clientFeedback: null,
  },
  {
    slug: "demo-sold-garden",
    isDemo: true,
    city: "Glendale",
    propertyType: "Townhouse",
    status: "Sold",
    soldDate: "2025-08-22",
    soldPrice: null,
    description:
      "(Demo transaction) A townhome sold to a growing family relocating from a smaller condo nearby.",
    images: ["/placeholders/property-townhome.svg"],
    clientFeedback: null,
  },
];
