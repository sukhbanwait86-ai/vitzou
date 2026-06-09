/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";
import { signAgreement, type SignResult } from "@/app/gate/actions";
import { TermsBox } from "./TermsBox";
import { SignaturePadComponent } from "./SignaturePad";
import styles from "./gate.module.css";

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className={`btn btn--primary ${styles.submit}`}
      disabled={disabled || pending}
      aria-disabled={disabled || pending}
    >
      {pending ? "Signing…" : "Sign agreement and continue"}
    </button>
  );
}

export function GateForm({
  prefillName = "",
  prefillCompany = "",
}: {
  prefillName?: string;
  prefillCompany?: string;
}) {
  const router = useRouter();
  const [state, formAction] = useActionState<SignResult | null, FormData>(
    signAgreement,
    null,
  );

  const [hasReadTerms, setHasReadTerms] = useState(false);
  const [signature, setSignature] = useState<string | null>(null);
  const [name, setName] = useState(prefillName);
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(prefillCompany);
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [agreedAuthorized, setAgreedAuthorized] = useState(false);

  // On success, advance to the confirmation screen.
  useEffect(() => {
    if (state?.ok) router.push(`/gate/confirm?ref=${state.reference}`);
  }, [state, router]);

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const canSubmit =
    hasReadTerms &&
    name.trim().length >= 2 &&
    validEmail &&
    !!signature &&
    agreedTerms;

  return (
    <form action={formAction} className={styles.form} noValidate>
      <div>
        <p className={styles.termsHint}>
          Please read the agreement in full. The button unlocks once you have
          scrolled to the bottom.
        </p>
        <TermsBox onReachBottom={() => setHasReadTerms(true)} />
        {hasReadTerms && (
          <p className={styles.termsRead}>✓ You&rsquo;ve reached the end of the terms.</p>
        )}
      </div>

      <div className={styles.fields}>
        <div className="field">
          <input
            id="name"
            name="name"
            type="text"
            placeholder=" "
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
          />
          <label htmlFor="name">Full name *</label>
        </div>

        <div className="field">
          <input
            id="email"
            name="email"
            type="email"
            placeholder=" "
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
          <label htmlFor="email">Email address *</label>
        </div>

        <div className="field">
          <input
            id="company"
            name="company"
            type="text"
            placeholder=" "
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            autoComplete="organization"
          />
          <label htmlFor="company">Company / role</label>
        </div>
      </div>

      <div className={styles.sigBlock}>
        <span className={styles.sigLabel}>Signature *</span>
        <SignaturePadComponent onChange={setSignature} />
        <input type="hidden" name="signature" value={signature ?? ""} />
      </div>

      <div className={styles.checks}>
        <label className={styles.check}>
          <input
            type="checkbox"
            name="agreedTerms"
            checked={agreedTerms}
            onChange={(e) => setAgreedTerms(e.target.checked)}
          />
          <span>I have read, understood, and agree to be bound by the terms above.</span>
        </label>
        <label className={styles.check}>
          <input
            type="checkbox"
            name="agreedAuthorized"
            checked={agreedAuthorized}
            onChange={(e) => setAgreedAuthorized(e.target.checked)}
          />
          <span>
            I confirm I am authorized to enter this agreement on behalf of the
            company named above (if applicable).
          </span>
        </label>
      </div>

      {state && !state.ok && (
        <p className={styles.error} role="alert">
          {state.error}
        </p>
      )}

      <SubmitButton disabled={!canSubmit} />

      <p className={styles.footnote}>
        A record of this agreement, including your IP address, browser, and
        timestamp, will be created and emailed to you and to CXLLAB LDN&rsquo;s
        records. CXLLAB LDN is registered in England &amp; Wales.
      </p>
    </form>
  );
}
