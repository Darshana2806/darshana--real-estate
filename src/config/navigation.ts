export interface NavItem {
  label: string;
  href: string;
}

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Buy", href: "/buy" },
  { label: "Sell", href: "/sell" },
  { label: "Properties", href: "/properties" },
  { label: "Transactions", href: "/transactions" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
];

export const utilityNav: NavItem[] = [
  { label: "Contact", href: "/contact" },
];

export const consultationCta: NavItem = {
  label: "Schedule a Consultation",
  href: "/contact",
};

export const footerLegalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "FAQ", href: "/faq" },
];
