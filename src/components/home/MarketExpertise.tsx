import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { realtor } from "@/config/realtor";
import styles from "./MarketExpertise.module.css";

export default function MarketExpertise() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Reveal className={styles.header}>
          <p className={styles.eyebrow}>California Market Expertise</p>
          <h2 className={styles.heading}>Where I work.</h2>
        </Reveal>
        <Reveal delay={120} className={styles.grid}>
          {realtor.serviceCities.map((city) => (
            <Link
              key={city.slug}
              href={`/properties?city=${city.slug}`}
              className={styles.card}
            >
              <h3 className={styles.cardTitle}>{city.name}</h3>
              <p className={styles.cardText}>{city.description}</p>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
