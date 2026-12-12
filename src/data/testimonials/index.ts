export interface Testimonial {
  isDemo: boolean;
  clientLabel: string;
  context: "Buyer" | "Seller" | "General";
  quote: string;
}

/**
 * DEMO DATA ONLY. Placeholder testimonials for layout purposes.
 * Replace with authentic, permissioned client feedback before production use.
 * Never fabricate names, quotes, or star ratings.
 */
export const demoTestimonials: Testimonial[] = [
  {
    isDemo: true,
    clientLabel: "[DEMO] Client Name (Buyer)",
    context: "Buyer",
    quote:
      "[DEMO] Placeholder testimonial text — replace with authentic, permissioned client feedback.",
  },
  {
    isDemo: true,
    clientLabel: "[DEMO] Client Name (Seller)",
    context: "Seller",
    quote:
      "[DEMO] Placeholder testimonial text — replace with authentic, permissioned client feedback.",
  },
  {
    isDemo: true,
    clientLabel: "[DEMO] Client Name (Buyer)",
    context: "Buyer",
    quote:
      "[DEMO] Placeholder testimonial text — replace with authentic, permissioned client feedback.",
  },
];
