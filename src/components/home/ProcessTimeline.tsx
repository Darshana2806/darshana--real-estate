import Reveal from "@/components/ui/Reveal";
import styles from "./ProcessTimeline.module.css";

const buyerSteps = [
  "Initial consultation",
  "Financial preparation",
  "Property discovery",
  "Property tours",
  "Offer and negotiation",
  "Escrow and closing",
];

const sellerSteps = [
  "Property consultation",
  "Market evaluation",
  "Pricing strategy",
  "Property preparation",
  "Marketing and showings",
  "Offers and negotiation",
  "Closing",
];

export default function ProcessTimeline() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Reveal className={styles.header}>
          <p className={styles.eyebrow}>The Process</p>
          <h2 className={styles.heading}>What to expect.</h2>
        </Reveal>
        <Reveal delay={120} className={styles.columns}>
          <div>
            <h3 className={styles.columnTitle}>Buyer Journey</h3>
            <ol className={styles.steps}>
              {buyerSteps.map((step, index) => (
                <li key={step} className={styles.step}>
                  <span className={styles.stepNumber}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.stepText}>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className={styles.columnTitle}>Seller Journey</h3>
            <ol className={styles.steps}>
              {sellerSteps.map((step, index) => (
                <li key={step} className={styles.step}>
                  <span className={styles.stepNumber}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.stepText}>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
