/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import { useRef, type UIEvent } from "react";
import { TermsContent } from "./terms";
import styles from "./gate.module.css";

export function TermsBox({ onReachBottom }: { onReachBottom: () => void }) {
  const firedRef = useRef(false);

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const reachedBottom =
      el.scrollHeight - el.scrollTop - el.clientHeight < 8;
    if (reachedBottom && !firedRef.current) {
      firedRef.current = true;
      onReachBottom();
    }
  };

  return (
    <div
      className={styles.termsBox}
      onScroll={handleScroll}
      tabIndex={0}
      role="region"
      aria-label="Confidentiality agreement terms — scroll to the bottom to continue"
    >
      <TermsContent />
    </div>
  );
}
