/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN.
   The signature element: a translucent, light-refracting sphere with a faint
   molecular payload inside — the literal mechanism of the product, rendered as
   the brand's hero visual. */
import styles from "./marketing.module.css";

export function Liposome({ className = "" }: { className?: string }) {
  return (
    <div className={`${styles.liposome} ${className}`} aria-hidden="true">
      {/* Layer 1 — the refracting membrane sphere (CSS radial gradients) */}
      <div className={styles.liposomeSphere} />
      {/* Layer 2 — the encapsulated payload (D3 + K2 molecules), faintly visible */}
      <svg
        className={styles.liposomePayload}
        viewBox="0 0 200 200"
        fill="none"
        role="presentation"
      >
        {/* phospholipid bilayer ring */}
        <circle cx="100" cy="100" r="78" stroke="var(--honey-deep)" strokeOpacity="0.28" strokeWidth="1" />
        <circle cx="100" cy="100" r="72" stroke="var(--honey-deep)" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="2 4" />
        {/* D3 node */}
        <g className={styles.molD3}>
          <circle cx="78" cy="86" r="13" fill="var(--honey)" fillOpacity="0.85" />
          <text x="78" y="90" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="#1A1815">D3</text>
        </g>
        {/* K2 node */}
        <g className={styles.molK2}>
          <circle cx="122" cy="116" r="13" fill="var(--algae)" fillOpacity="0.9" />
          <text x="122" y="120" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="#F6F2EA">K2</text>
        </g>
        {/* bond */}
        <line x1="88" y1="92" x2="112" y2="110" stroke="var(--ink-soft)" strokeOpacity="0.4" strokeWidth="1.5" />
        {/* tiny carrier dots */}
        <circle cx="105" cy="78" r="3" fill="var(--honey-glow)" />
        <circle cx="84" cy="120" r="2.5" fill="var(--algae-soft)" fillOpacity="0.7" />
      </svg>
      <div className={styles.liposomeGlow} />
    </div>
  );
}
