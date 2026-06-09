/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import type { Metadata } from "next";
import { GateForm } from "@/components/gate/GateForm";
import { DevBypass } from "@/components/gate/DevBypass";
import styles from "@/components/gate/gate.module.css";

export const metadata: Metadata = {
  title: "Confidential pitch — access restricted",
};

export default async function GatePage({
  searchParams,
}: {
  searchParams: Promise<{ name?: string; company?: string }>;
}) {
  const params = await searchParams;
  const name = params.name ?? "";
  const company = params.company ?? "";

  return (
    <main className={styles.overlay}>
      <div className={styles.inner}>
        <p className={styles.wordmark}>CXLLAB LDN</p>
        <span className={styles.eyebrow}>
          Confidential pitch material · Access restricted
        </span>

        <h1 className={styles.headline}>
          {name && <span className={styles.greeting}>{name}, </span>}
          Before you continue.
        </h1>

        <p className={styles.lead}>
          You&rsquo;re about to view a confidential pitch prepared by CXLLAB LDN.
          This includes original design work, custom code, brand strategy, and
          intellectual property that is the sole property of CXLLAB LDN until a
          services agreement is signed.
        </p>
        <p className={styles.lead}>
          Please review and sign the agreement below before continuing.
        </p>

        <GateForm prefillName={name} prefillCompany={company} />
      </div>
      <DevBypass />
    </main>
  );
}
