import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { demoTestimonials } from "@/data/testimonials";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Client feedback from buyers and sellers.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero eyebrow="Testimonials" heading="What clients say.">
        Feedback from buyers and sellers I&apos;ve had the privilege to work with.
      </PageHero>

      <section className={styles.section}>
        <div className="container">
          <Reveal className={styles.grid}>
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

      <section className={styles.ctaSection}>
        <div className="container">
          <h2 className={styles.ctaHeading}>Ready to start the conversation?</h2>
          <Button href="/contact" variant="onDark">
            Schedule a Consultation
          </Button>
        </div>
      </section>
    </>
  );
}
