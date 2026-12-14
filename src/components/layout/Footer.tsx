import Link from "next/link";
import { primaryNav, footerLegalNav } from "@/config/navigation";
import { realtor } from "@/config/realtor";
import NewsletterForm from "@/components/forms/NewsletterForm";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = 2026;

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.newsletterBar}`}>
        <div className={styles.newsletterCopy}>
          <p className={styles.newsletterHeading}>Stay Updated</p>
          <p className={styles.newsletterSupporting}>
            Market updates and new listings, straight to your inbox.
          </p>
        </div>
        <NewsletterForm />
      </div>

      <div className={`container ${styles.top}`}>
        <div className={styles.brandCol}>
          <p className={styles.wordmark}>{realtor.fullName}</p>
          <p className={styles.tagline}>
            Thoughtful real estate guidance and personalized service across California.
          </p>
          <div className={styles.social}>
            <a href={realtor.social.instagram}>Instagram</a>
            <a href={realtor.social.facebook}>Facebook</a>
            <a href={realtor.social.linkedin}>LinkedIn</a>
          </div>
        </div>

        <div>
          <p className={styles.heading}>Navigate</p>
          <ul className={styles.list}>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={styles.heading}>Service Areas</p>
          <ul className={styles.list}>
            {realtor.serviceCities.map((city) => (
              <li key={city.slug}>
                <span>{city.name}</span>
              </li>
            ))}
          </ul>
          <p className={styles.heading} style={{ marginTop: "1.5rem" }}>
            Contact
          </p>
          <ul className={styles.list}>
            <li>
              <a href={`tel:${realtor.phone}`}>{realtor.phone}</a>
            </li>
            <li>
              <a href={`mailto:${realtor.email}`}>{realtor.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.divider}`} />

      <div className="container">
        <div className={styles.bottom}>
          <p className={styles.disclosure}>
            {realtor.licensedName}, {realtor.title} — CA DRE# {realtor.dreLicenseNumber}.{" "}
            <a href={realtor.brokerage.url} target="_blank" rel="noopener noreferrer">
              {realtor.brokerage.name}
            </a>
            , Responsible Broker {realtor.brokerage.responsibleBrokerName}
            , CA DRE# {realtor.brokerage.brokerDreLicenseNumber}. {realtor.brokerage.address}.{" "}
            Equal Housing Opportunity. All information deemed reliable but not guaranteed and
            should be independently verified. License and brokerage details on this site are
            placeholders pending confirmation by the responsible broker.
          </p>

          <div className={styles.bottomRow}>
            <nav className={styles.legalLinks} aria-label="Legal">
              {footerLegalNav.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
            <p className={styles.copyright}>
              © {year} {realtor.fullName}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
