import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { realtor } from "@/config/realtor";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${realtor.fullName}, a California Realtor serving ${realtor.serviceCities
    .map((c) => c.name)
    .join(", ")}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" heading={`Meet ${realtor.fullName}`}>
        {realtor.bio.short}
      </PageHero>

      <section className={styles.section}>
        <Reveal className={`container ${styles.grid}`}>
          <div className={styles.imageWrap}>
            <Image
              src={realtor.headshotSrc}
              alt="Placeholder agent portrait"
              fill
              priority
              sizes="440px"
              style={{ objectFit: "cover" }}
            />
          </div>

          <div className={styles.body}>
            <h2 className={styles.heading}>My Story</h2>
            {realtor.bio.longForm.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <h2 className={styles.heading}>My Approach</h2>
            <p>{realtor.bio.philosophy}</p>

            <div className={styles.cities}>
              <h2 className={styles.heading}>Where I Work</h2>
              <div className={styles.cityList}>
                {realtor.serviceCities.map((city) => (
                  <span key={city.slug} className={styles.cityChip}>
                    {city.name}
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.ctaRow}>
              <Button href="/contact" variant="primary">
                Schedule a Consultation
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
