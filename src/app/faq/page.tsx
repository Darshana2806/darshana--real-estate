import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import FaqAccordion from "@/components/faq/FaqAccordion";
import { realtor } from "@/config/realtor";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about buying, selling, and working with a Realtor in California.",
  alternates: { canonical: "/faq" },
};

const buyingFaqs = [
  {
    question: "How do I start buying a home?",
    answer:
      "The process starts with a consultation to understand your goals, budget, and timeline. From there, we discuss financial preparation and begin identifying properties that match what you're looking for.",
  },
  {
    question: "How do property tours work?",
    answer:
      "Once properties are identified, we schedule in-person or virtual tours. Each tour includes honest feedback on the property's condition, value, and fit for your needs.",
  },
  {
    question: "What should I prepare before making an offer?",
    answer:
      "Having a pre-approval letter in hand, and a clear sense of your maximum budget and priorities, puts you in the strongest position to move quickly when you find the right property.",
  },
];

const sellingFaqs = [
  {
    question: "How is a property evaluated?",
    answer:
      "A market evaluation looks at recent comparable sales, current inventory, and your property's condition and features to arrive at a realistic, strategic pricing range.",
  },
  {
    question: "How should I prepare my home?",
    answer:
      "Preparation varies by property, but generally includes decluttering, minor repairs, and professional photography. Specific recommendations are made during the property consultation.",
  },
  {
    question: "How does the selling process work?",
    answer:
      "After pricing strategy is set, the property is marketed and shown to prospective buyers. Offers are evaluated on price and terms, negotiated, and the transaction is managed through closing.",
  },
];

const generalFaqs = [
  {
    question: "Which California areas do you serve?",
    answer: `Service areas currently include ${realtor.serviceCities.map((c) => c.name).join(", ")}.`,
  },
  {
    question: "How can I schedule a consultation?",
    answer: "Use the contact form on this site, or reach out directly by phone or email — details are on the Contact page.",
  },
  {
    question: "How do I contact you?",
    answer: `You can call ${realtor.phone}, email ${realtor.email}, or submit an inquiry through the Contact page.`,
  },
  {
    question: "What should I expect when working with a Realtor?",
    answer:
      "Clear communication, honest guidance, and representation focused on your goals at every stage of the buying or selling process.",
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" heading="Frequently asked questions.">
        Answers to common questions about buying, selling, and working together.
      </PageHero>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.category}>
            <h2 className={styles.categoryHeading}>Buying</h2>
            <FaqAccordion items={buyingFaqs} />
          </div>

          <div className={styles.category}>
            <h2 className={styles.categoryHeading}>Selling</h2>
            <FaqAccordion items={sellingFaqs} />
          </div>

          <div className={styles.category}>
            <h2 className={styles.categoryHeading}>General</h2>
            <FaqAccordion items={generalFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}
