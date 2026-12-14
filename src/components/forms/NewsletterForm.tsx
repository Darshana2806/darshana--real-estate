"use client";

import { useRef, useState, useEffect, type FormEvent } from "react";
import styles from "./NewsletterForm.module.css";

type Status = "idle" | "submitting" | "success" | "error";

export default function NewsletterForm() {
  const formRenderedAt = useRef<number | null>(null);
  useEffect(() => {
    formRenderedAt.current = Date.now();
  }, []);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      email: String(formData.get("email") ?? ""),
      website: String(formData.get("website") ?? ""),
      formRenderedAt: formRenderedAt.current ?? Date.now(),
    };

    if (!payload.email.includes("@")) {
      setStatus("error");
      setMessage("Enter a valid email address.");
      return;
    }

    setStatus("submitting");
    setMessage(null);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        setStatus("error");
        setMessage(result.message ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <p className={styles.statusSuccess} role="status">
        Subscribed — thanks for signing up.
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

      <div className={styles.fieldWrap}>
        <label htmlFor="newsletter-email" className="visuallyHidden">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="Your email address"
          className={`${styles.input} ${status === "error" ? styles.inputError : ""}`}
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "newsletter-error" : undefined}
        />
        {status === "error" && message && (
          <span id="newsletter-error" className={styles.errorText} role="alert">
            {message}
          </span>
        )}
      </div>

      <button type="submit" className={styles.submitButton} disabled={status === "submitting"}>
        {status === "submitting" ? "Subscribing…" : "Subscribe"}
      </button>
    </form>
  );
}
