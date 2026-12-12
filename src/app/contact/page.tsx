import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import LeadForm from "@/components/forms/LeadForm";
import { realtor } from "@/config/realtor";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${realtor.fullName} to schedule a consultation.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" heading="Let's talk about your real estate goals.">
        Whether you&apos;re buying, selling, or just exploring your options, reach out to start
        the conversation.
      </PageHero>

      <section className={styles.section}>
        <div className={`container ${styles.layout}`}>
          <div>
            <div className={styles.imageWrap}>
              <Image
                src={realtor.headshotSrc}
                alt="Placeholder agent portrait"
                fill
                sizes="420px"
                style={{ objectFit: "cover" }}
              />
            </div>
            <h2 className={styles.heading}>{realtor.fullName}</h2>
            <p className={styles.text}>{realtor.bio.short}</p>

            <div className={styles.infoList}>
              <div>
                <p className={styles.infoLabel}>Phone</p>
                <a className={styles.infoValue} href={`tel:${realtor.phone}`}>
                  {realtor.phone}
                </a>
              </div>
              <div>
                <p className={styles.infoLabel}>Email</p>
                <a className={styles.infoValue} href={`mailto:${realtor.email}`}>
                  {realtor.email}
                </a>
              </div>
            </div>

            <p className={styles.infoLabel}>Service Areas</p>
            <p className={styles.serviceAreas}>
              {realtor.serviceCities.map((c) => c.name).join(", ")}
            </p>
          </div>

          <div className={styles.formCard}>
            <LeadForm variant="general" submitLabel="Send Message" />
          </div>
        </div>
      </section>
    </>
  );
}
