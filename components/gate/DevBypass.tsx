/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN.
   Discreet developer bypass: a small "…" opens a password prompt. Internal only. */
"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { devBypass, type BypassResult } from "@/app/gate/actions";
import styles from "./gate.module.css";

export function DevBypass() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [state, action] = useActionState<BypassResult | null, FormData>(
    devBypass,
    null,
  );

  useEffect(() => {
    if (state?.ok) {
      router.push("/");
      router.refresh();
    }
  }, [state, router]);

  return (
    <div className={styles.devWrap}>
      <button
        type="button"
        className={styles.devDots}
        aria-label="Developer access"
        title="Developer access"
        onClick={() => setOpen((v) => !v)}
      >
        …
      </button>

      {open && (
        <div className={styles.devPopover} role="dialog" aria-label="Developer access">
          <p className={styles.devTitle}>Developer access</p>
          <form action={action} className={styles.devForm}>
            <input
              type="password"
              name="password"
              placeholder="Developer password"
              aria-label="Developer password"
              autoComplete="off"
              autoFocus
              className={styles.devInput}
            />
            <button type="submit" className={styles.devGo}>
              Enter
            </button>
          </form>
          {state && !state.ok && (
            <p className={styles.devError} role="alert">
              {state.error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
