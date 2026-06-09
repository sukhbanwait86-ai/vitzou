/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import { useState, type FormEvent } from "react";
import styles from "@/components/marketing/pages.module.css";

/** Non-functional mock contact form — shows a thank-you state on submit. */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Mock submission — no network call in the pitch build.
    setSent(true);
  }

  if (sent) {
    return (
      <div className={styles.thankYou} role="status" aria-live="polite">
        <h3>Thank you — message received.</h3>
        <p>
          We&rsquo;ll get back to you within one working day. In the meantime,
          your sprays are still two-a-day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="field">
        <input id="name" name="name" type="text" placeholder=" " required autoComplete="name" />
        <label htmlFor="name">Your name</label>
      </div>
      <div className="field">
        <input id="email" name="email" type="email" placeholder=" " required autoComplete="email" />
        <label htmlFor="email">Email address</label>
      </div>
      <div className="field">
        <textarea id="message" name="message" rows={5} placeholder=" " required />
        <label htmlFor="message">How can we help?</label>
      </div>
      <div className={styles.formActions}>
        <button type="submit" className="btn btn--primary">
          Send message
        </button>
      </div>
    </form>
  );
}
