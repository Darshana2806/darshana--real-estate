import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import StepList from "@/components/ui/StepList";
import LeadForm from "@/components/forms/LeadForm";
import styles from "@/styles/contentFormSplit.module.css";

export const metadata: Metadata = {
  title: "Buy a Home",
  description: "Guidance through every step of buying a home in California, from first consultation to closing.",
  alternates: { canonical: "/buy" },
};

const buyingSteps = [
  {
    title: "Initial Consultation",
    text: "A conversation about your goals, timeline, and what you're looking for — the foundation for everything that follows.",
  },
  {
    title: "Financial Preparation",
    text: "Understanding your budget and getting pre-approved so you can move quickly and confidently when the right property appears.",
  },
  {
    title: "Property Discovery",
    text: "Identifying homes that match your criteria, with context on neighborhoods, pricing, and market conditions.",
  },
  {
    title: "Property Tours",
    text: "In-person or virtual tours, with honest feedback on each property's strengths and trade-offs.",
  },
  {
    title: "Offer Preparation",
    text: "Structuring a competitive offer based on comparable sales and current market dynamics.",
  },
  {
    title: "Negotiation",
    text: "Representing your interests through counteroffers, contingencies, and terms.",
  },
  {
    title: "Escrow and Closing",
    text: "Coordinating inspections, disclosures, and paperwork through to a successful close.",
  },
];

export default function BuyPage() {
  return (
    <>
      <PageHero eyebrow="For Buyers" heading="Buying a home, guided step by step.">
        A clear, informed path from first conversation to closing day — without the guesswork.
      </PageHero>

      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.heading}>The California Buying Process</h2>
          <StepList steps={buyingSteps} />
          <p className={styles.disclaimer}>
            This overview is general educational information about the home-buying process in
            California and is not legal, tax, or financial advice. Consult a qualified
            professional for guidance specific to your situation.
          </p>
        </div>
      </section>

      <section className={styles.surfaceSection}>
        <div className={`container ${styles.formGrid}`}>
          <div className={styles.formIntro}>
            <h2>Start Your Home Search</h2>
            <p>
              Tell me a bit about what you&apos;re looking for, and I&apos;ll follow up to set up
              a consultation and begin narrowing down options.
            </p>
          </div>
          <div className={styles.formCard}>
            <LeadForm variant="buyer" submitLabel="Start Your Home Search" />
          </div>
        </div>
      </section>
    </>
  );
}
