import Image from "next/image";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.media}>
        <Image
          src="/placeholders/hero-architecture.svg"
          alt="Placeholder California architectural photography"
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>
      <Reveal className={styles.content}>
        <p className={styles.eyebrow}>California Real Estate</p>
        <h1 className={styles.heading}>Find Your Place in California.</h1>
        <p className={styles.supporting}>
          Thoughtful real estate guidance, personalized service, and local market knowledge to
          help you make your next move with confidence.
        </p>
        <div className={styles.ctaRow}>
          <Button href="/properties" variant="primary">
            Explore Properties
          </Button>
          <Button href="/contact" variant="secondary">
            Schedule a Consultation
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
