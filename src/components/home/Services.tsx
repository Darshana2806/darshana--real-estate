import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import styles from "./Services.module.css";

const services = [
  {
    number: "01",
    title: "Buying a Home",
    text: "Guidance through property discovery, touring, offers, and closing — tailored to your goals and timeline.",
    href: "/buy",
  },
  {
    number: "02",
    title: "Selling a Home",
    text: "Strategic pricing, preparation, and marketing designed to present your property at its best.",
    href: "/sell",
  },
  {
    number: "03",
    title: "Real Estate Consultation",
    text: "A clear, no-pressure conversation about your real estate goals and how to approach them.",
    href: "/contact",
  },
];

export default function Services() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Reveal className={styles.header}>
          <p className={styles.eyebrow}>Services</p>
          <h2 className={styles.heading}>How I can help.</h2>
        </Reveal>
        <Reveal delay={120} className={styles.grid}>
          {services.map((service) => (
            <Link key={service.href} href={service.href} className={styles.card}>
              <span className={styles.cardNumber}>{service.number}</span>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardText}>{service.text}</p>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
