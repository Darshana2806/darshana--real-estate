import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import styles from "./PageHero.module.css";

interface PageHeroProps {
  eyebrow: string;
  heading: string;
  children?: ReactNode;
}

export default function PageHero({ eyebrow, heading, children }: PageHeroProps) {
  return (
    <section className={styles.hero}>
      <Reveal className="container">
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 className={styles.heading}>{heading}</h1>
        {children && <p className={styles.supporting}>{children}</p>}
      </Reveal>
    </section>
  );
}
