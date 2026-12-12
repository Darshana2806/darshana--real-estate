import Reveal from "@/components/ui/Reveal";
import styles from "./WhyWorkWithMe.module.css";

const reasons = [
  {
    title: "Personalized Attention",
    text: "Every client's goals are different — your search or sale is treated as its own priority, not one of many.",
  },
  {
    title: "Local Market Understanding",
    text: "Close familiarity with the neighborhoods served means pricing and timing decisions are grounded in real context.",
  },
  {
    title: "Clear Communication",
    text: "Straightforward updates at every stage, so you always know where things stand and what comes next.",
  },
  {
    title: "Strategic Guidance",
    text: "Decisions on pricing, offers, and timing are made with a clear-eyed view of your goals and the market.",
  },
  {
    title: "Professional Negotiation",
    text: "Calm, prepared representation at the table, focused on your outcome.",
  },
  {
    title: "Client-First Service",
    text: "Responsive, honest, and available — real estate decisions deserve a guide who shows up.",
  },
];

export default function WhyWorkWithMe() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Reveal className={styles.header}>
          <p className={styles.eyebrow}>Why Work With Me</p>
          <h2 className={styles.heading}>A service built around you.</h2>
        </Reveal>
        <Reveal delay={120} className={styles.grid}>
          {reasons.map((reason) => (
            <div key={reason.title} className={styles.item}>
              <h3 className={styles.itemTitle}>{reason.title}</h3>
              <p className={styles.itemText}>{reason.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
