import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { realtor } from "@/config/realtor";
import styles from "@/styles/legalPage.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How personal information submitted through this site is collected and used.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" heading="Privacy Policy" />
      <section className={styles.section}>
        <div className="container">
          <div className={styles.notice}>
            This page is a template pending review by {realtor.brokerage.responsibleBrokerName}{" "}
            or qualified legal counsel before launch. It is not a substitute for a
            professionally drafted privacy policy tailored to this business.
          </div>

          <div className={styles.content}>
            <h2>Information We Collect</h2>
            <p>
              When you submit a form on this site — including contact, buyer inquiry, seller
              valuation, or showing-request forms — we collect the information you provide:
              name, email address, phone number, inquiry type, preferred contact method and
              time, property or location interest, budget range (if provided), and your
              message.
            </p>

            <h2>How Information Is Used</h2>
            <p>
              Information submitted through this site is used solely to respond to your
              inquiry and to provide real estate services you request. It is not sold to
              third parties.
            </p>

            <h2>Data Storage and Security</h2>
            <p>
              Submitted information is stored securely and is only accessible to{" "}
              {realtor.fullName} and, where applicable, {realtor.brokerage.name}, for the
              purpose of responding to your inquiry.
            </p>

            <h2>Your Choices</h2>
            <p>
              You may request that your information be deleted or corrected at any time by
              contacting {realtor.email}.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about this policy can be directed to {realtor.fullName} at{" "}
              {realtor.email} or {realtor.phone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
