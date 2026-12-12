import Button from "@/components/ui/Button";
import styles from "./FinalCta.module.css";

export default function FinalCta() {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={styles.heading}>Your Next Chapter Starts Here.</h2>
        <p className={styles.text}>
          Whether you&apos;re buying, selling, or just getting started, let&apos;s talk about
          your real estate goals.
        </p>
        <div className={styles.ctaRow}>
          <Button href="/contact" variant="onDark">
            Let&apos;s Talk About Your Real Estate Goals
          </Button>
        </div>
      </div>
    </section>
  );
}
