/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { login, type LoginState } from "../actions";
import styles from "@/components/hq/hq.module.css";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={styles.loginBtn} disabled={pending}>
      {pending ? "Signing in…" : "Sign in to HQ"}
    </button>
  );
}

export default function HqLoginPage() {
  const [state, formAction] = useActionState<LoginState, FormData>(login, {});

  return (
    <main className={styles.loginWrap}>
      <div className={styles.loginCard}>
        <div className={styles.loginBrand}>Vitzou HQ</div>
        <div className={styles.loginSub}>Staff operations</div>

        <p className={styles.infoBanner}>
          Demo access. Username: <code>vitzou</code> · Password: <code>admin</code>.
          In production this becomes magic-link auth tied to staff Supabase
          accounts with per-user roles.
        </p>

        {state.error ? (
          <p className={styles.loginError}>{state.error}</p>
        ) : null}

        <form action={formAction}>
          <div className="field">
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              placeholder=" "
              required
            />
            <label htmlFor="username">Username</label>
          </div>
          <div className="field">
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder=" "
              required
            />
            <label htmlFor="password">Password</label>
          </div>
          <SubmitButton />
        </form>
      </div>
    </main>
  );
}
