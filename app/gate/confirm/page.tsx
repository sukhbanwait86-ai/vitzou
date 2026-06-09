/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import type { Metadata } from "next";
import { ConfirmRedirect } from "./ConfirmRedirect";
import styles from "@/components/gate/gate.module.css";

export const metadata: Metadata = { title: "Agreement signed" };

export default async function ConfirmPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  const reference = ref ?? "VTZ-UNKNOWN";

  return (
    <main className={styles.overlay}>
      <div className={styles.inner}>
        <p className={styles.wordmark}>CXLLAB LDN</p>
        <div className={styles.confirm}>
          <div className={styles.confirmTick} aria-hidden="true">
            ✓
          </div>
          <h1 className={styles.confirmTitle}>Agreement signed.</h1>
          <p className={styles.confirmBody}>
            A signed copy has been recorded with CXLLAB LDN and emailed to you.
            Your reference code is{" "}
            <span className={styles.ref}>{reference}</span>.
          </p>
          <p className={styles.redirecting}>You&rsquo;ll be taken to the pitch in a moment…</p>
        </div>
      </div>
      <ConfirmRedirect />
    </main>
  );
}
