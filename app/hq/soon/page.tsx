/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import Link from "next/link";
import styles from "@/components/hq/hq.module.css";

export default function SoonPage() {
  return (
    <div className={styles.soon}>
      <span className={styles.soonIcon} aria-hidden>
        🗺️
      </span>
      <span className={styles.soonPill}>Coming in Phase 2</span>
      <h1 className={styles.soonTitle}>A planned module</h1>
      <p className={styles.soonBody}>
        This section is mapped out as part of the engagement roadmap and unlocks in
        Phase 2 once the build is signed off. It will plug into the same data layer
        and design system as the modules already live here — so it arrives complete,
        not as a placeholder.
      </p>
      <p className={styles.soonBody}>
        The structure is intentionally visible now so you can see the full shape of
        the operating system Vitzou is buying into.
      </p>
      <Link href="/hq" className={styles.replyBtn}>
        ← Back to overview
      </Link>
    </div>
  );
}
