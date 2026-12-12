"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import {
  leadSchema,
  formatZodErrors,
  inquiryTypes,
  contactMethods,
  contactTimes,
  type FieldErrors,
} from "@/lib/validation/leadSchema";
import styles from "./LeadForm.module.css";

export type LeadFormVariant = "general" | "buyer" | "seller" | "showing";

interface LeadFormProps {
  variant: LeadFormVariant;
  propertySlug?: string;
  propertyLocation?: string;
  submitLabel?: string;
}

const variantConfig: Record<
  LeadFormVariant,
  { lockedInquiryType: "Buying" | "Selling" | null; showBudget: boolean; showLocation: boolean }
> = {
  general: { lockedInquiryType: null, showBudget: true, showLocation: true },
  buyer: { lockedInquiryType: "Buying", showBudget: true, showLocation: true },
  seller: { lockedInquiryType: "Selling", showBudget: false, showLocation: true },
  showing: { lockedInquiryType: "Buying", showBudget: false, showLocation: false },
};

type Status = "idle" | "submitting" | "success" | "error";

export default function LeadForm({
  variant,
  propertySlug = "",
  propertyLocation = "",
  submitLabel = "Submit",
}: LeadFormProps) {
  const config = variantConfig[variant];
  const formRenderedAt = useRef<number | null>(null);
  useEffect(() => {
    formRenderedAt.current = Date.now();
  }, []);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverMessage, setServerMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      inquiryType: config.lockedInquiryType ?? String(formData.get("inquiryType") ?? "General"),
      preferredContactMethod: String(formData.get("preferredContactMethod") ?? "Email"),
      preferredContactTime: String(formData.get("preferredContactTime") ?? "No Preference"),
      propertyLocation: String(formData.get("propertyLocation") ?? propertyLocation ?? ""),
      budgetRange: String(formData.get("budgetRange") ?? ""),
      propertySlug,
      message: String(formData.get("message") ?? ""),
      consent: formData.get("consent") === "on",
      website: String(formData.get("website") ?? ""),
      formRenderedAt: formRenderedAt.current ?? Date.now(),
    };

    const parsed = leadSchema.safeParse(payload);

    if (!parsed.success) {
      setErrors(formatZodErrors(parsed.error));
      setStatus("error");
      setServerMessage("Please correct the highlighted fields.");
      return;
    }

    setStatus("submitting");
    setErrors({});
    setServerMessage(null);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        setStatus("error");
        setErrors(result.fieldErrors ?? {});
        setServerMessage(result.message ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setServerMessage("Network error. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <p className={styles.statusSuccess} role="status">
        Thank you — your message has been received. I&apos;ll be in touch soon.
      </p>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <input
        type="text"
        name="website"
        className={styles.honeypot}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className={`${styles.row} ${styles.row2}`}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="fullName">
            Full Name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            className={`${styles.input} ${errors.fullName ? styles.inputError : ""}`}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
          />
          {errors.fullName && (
            <span id="fullName-error" className={styles.errorText}>
              {errors.fullName}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <span id="email-error" className={styles.errorText}>
              {errors.email}
            </span>
          )}
        </div>
      </div>

      <div className={`${styles.row} ${styles.row2}`}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="phone">
            Phone Number
          </label>
          <input id="phone" name="phone" type="tel" className={styles.input} />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="preferredContactMethod">
            Preferred Contact Method
          </label>
          <select
            id="preferredContactMethod"
            name="preferredContactMethod"
            className={styles.select}
            defaultValue="Email"
          >
            {contactMethods.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={`${styles.row} ${styles.row2}`}>
        {!config.lockedInquiryType && (
          <div className={styles.field}>
            <label className={styles.label} htmlFor="inquiryType">
              Inquiry Type
            </label>
            <select id="inquiryType" name="inquiryType" className={styles.select} defaultValue="General">
              {inquiryTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className={styles.field}>
          <label className={styles.label} htmlFor="preferredContactTime">
            Preferred Contact Time
          </label>
          <select
            id="preferredContactTime"
            name="preferredContactTime"
            className={styles.select}
            defaultValue="No Preference"
          >
            {contactTimes.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </div>
      </div>

      {config.showLocation && (
        <div className={`${styles.row} ${config.showBudget ? styles.row2 : ""}`}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="propertyLocation">
              Property City or Location
            </label>
            <input
              id="propertyLocation"
              name="propertyLocation"
              type="text"
              defaultValue={propertyLocation}
              className={styles.input}
            />
          </div>

          {config.showBudget && (
            <div className={styles.field}>
              <label className={styles.label} htmlFor="budgetRange">
                Budget Range
              </label>
              <input
                id="budgetRange"
                name="budgetRange"
                type="text"
                placeholder="e.g. $800,000–$1,000,000"
                className={styles.input}
              />
            </div>
          )}
        </div>
      )}

      <div className={styles.field}>
        <label className={styles.label} htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          className={`${styles.textarea} ${errors.message ? styles.inputError : ""}`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <span id="message-error" className={styles.errorText}>
            {errors.message}
          </span>
        )}
      </div>

      <div className={styles.consentRow}>
        <input id="consent" name="consent" type="checkbox" required />
        <label htmlFor="consent" className={styles.consentText}>
          I consent to being contacted about my inquiry and acknowledge the{" "}
          <a href="/privacy-policy">Privacy Policy</a>.
        </label>
      </div>
      {errors.consent && <span className={styles.errorText}>{errors.consent}</span>}

      {status === "error" && serverMessage && (
        <p className={styles.statusError} role="alert">
          {serverMessage}
        </p>
      )}

      <div className={styles.submitRow}>
        <button type="submit" className={styles.submitButton} disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
