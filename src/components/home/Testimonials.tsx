import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { demoTestimonials } from "@/data/testimonials";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Reveal className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Testimonials</p>
            <h2 className={styles.heading}>What clients say.</h2>
          </div>
          <Link href="/testimonials" className={styles.viewAll}>
            All Testimonials
          </Link>
        </Reveal>
        <Reveal delay={120} className={styles.grid}>
          {demoTestimonials.map((testimonial, index) => (
            <div key={index} className={styles.card}>
              {testimonial.isDemo && <span className="demoBadge">Demo</span>}
              <p className={styles.quote}>&ldquo;{testimonial.quote}&rdquo;</p>
              <div className={styles.client}>
                <span>{testimonial.clientLabel}</span>
                <span>{testimonial.context}</span>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
