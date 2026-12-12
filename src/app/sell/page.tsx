import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import StepList from "@/components/ui/StepList";
import LeadForm from "@/components/forms/LeadForm";
import styles from "@/styles/contentFormSplit.module.css";

export const metadata: Metadata = {
  title: "Sell Your Home",
  description: "A strategic, well-prepared approach to selling your home in California.",
  alternates: { canonical: "/sell" },
};

const sellingSteps = [
  {
    title: "Property Consultation",
    text: "An in-depth conversation about your property, your goals, and your timeline for selling.",
  },
  {
    title: "Market Evaluation",
    text: "A clear-eyed look at comparable sales and current conditions to understand where your property stands in the market.",
  },
  {
    title: "Pricing Strategy",
    text: "Setting a strategic listing price informed by market data — no guesswork, no inflated promises.",
  },
  {
    title: "Property Preparation",
    text: "Recommendations on presentation, repairs, and staging to help the property show at its best.",
  },
  {
    title: "Marketing and Showings",
    text: "Professional photography, listing exposure, and coordinated showings to reach qualified buyers.",
  },
  {
    title: "Offers and Negotiation",
    text: "Evaluating offers on price, terms, and contingencies, and negotiating on your behalf.",
  },
  {
    title: "Closing",
    text: "Managing escrow, disclosures, and paperwork through to a successful close.",
  },
];

export default function SellPage() {
  return (
    <>
      <PageHero eyebrow="For Sellers" heading="Selling your home, strategically.">
        Thoughtful preparation, honest pricing guidance, and focused marketing — built around
        your property and your goals.
      </PageHero>

      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.heading}>The California Selling Process</h2>
          <StepList steps={sellingSteps} />
          <p className={styles.disclaimer}>
            This overview is general educational information about the home-selling process in
            California. It is not a guarantee of a specific sale price, timeline, or outcome, and
            is not legal, tax, or financial advice.
          </p>
        </div>
      </section>

      <section className={styles.surfaceSection}>
        <div className={`container ${styles.formGrid}`}>
          <div className={styles.formIntro}>
            <h2>Request a Home Valuation</h2>
            <p>
              Share a few details about your property and I&apos;ll follow up with next steps for
              a market evaluation.
            </p>
          </div>
          <div className={styles.formCard}>
            <LeadForm variant="seller" submitLabel="Request a Home Valuation" />
          </div>
        </div>
      </section>
    </>
  );
}
