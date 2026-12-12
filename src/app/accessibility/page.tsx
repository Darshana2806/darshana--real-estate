import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { realtor } from "@/config/realtor";
import styles from "@/styles/legalPage.module.css";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "This site's commitment to web accessibility and how to report issues.",
  alternates: { canonical: "/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHero eyebrow="Legal" heading="Accessibility Statement" />
      <section className={styles.section}>
        <div className="container">
          <div className={styles.content}>
            <h2>Our Commitment</h2>
            <p>
              This website is built with the goal of meeting WCAG 2.2 Level AA guidelines,
              including semantic HTML, keyboard navigation, visible focus indicators, labeled
              form fields, and support for reduced-motion preferences.
            </p>

            <h2>Equal Housing Opportunity</h2>
            <p>
              {realtor.fullName} and {realtor.brokerage.name} are committed to compliance
              with the Fair Housing Act and comparable California fair housing laws, and do
              not discriminate on the basis of race, color, religion, sex, disability,
              familial status, national origin, or any other legally protected
              characteristic.
            </p>

            <h2>Ongoing Improvement</h2>
            <p>
              Accessibility is an ongoing effort. If you encounter a barrier using this site,
              please let us know so it can be addressed.
            </p>

            <h2>Report an Issue</h2>
            <p>
              Contact {realtor.fullName} at {realtor.email} or {realtor.phone} to report any
              accessibility issue with this website.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
