/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import styles from "@/components/hq/hq.module.css";

type Severity = "high" | "medium" | "low";

type Reference = {
  title: string;
  severity: Severity;
  who: string;
  detail: string;
  action: string;
};

const SEV_LABEL: Record<Severity, string> = {
  high: "Do not advise — refer",
  medium: "Caution — advise GP",
  low: "General caution",
};

const SEV_BADGE: Record<Severity, string> = {
  high: styles.badgeBad,
  medium: styles.badgeWarn,
  low: styles.badgeNeutral,
};

const SEV_CARD: Record<Severity, string> = {
  high: styles.refSevHigh,
  medium: styles.refSevMedium,
  low: styles.refSevLow,
};

const REFERENCES: Reference[] = [
  {
    title: "Warfarin & other anticoagulants",
    severity: "high",
    who: "Anyone taking warfarin or a vitamin-K-antagonist anticoagulant.",
    detail:
      "Vitamin K2 (MK-7) directly opposes the action of warfarin and can destabilise INR control. Even a consistent low dose changes anticoagulant requirements.",
    action:
      "Do not recommend the product. Advise the customer to speak to the clinician managing their anticoagulation before considering any vitamin K product. Note that DOACs (apixaban, rivaroxaban) are less affected, but still defer to their GP.",
  },
  {
    title: "Pregnancy & breastfeeding",
    severity: "medium",
    who: "Customers who are pregnant, trying to conceive, or breastfeeding.",
    detail:
      "Vitamin D is commonly recommended in pregnancy, but total intake from all sources matters and individual circumstances vary. We do not position the product as a pregnancy supplement.",
    action:
      "Advise the customer to confirm with their midwife or GP before starting, and to factor in any antenatal vitamins they already take. Do not give a dosing recommendation.",
  },
  {
    title: "Sarcoidosis & other granulomatous conditions",
    severity: "high",
    who: "Sarcoidosis, tuberculosis, histoplasmosis, some lymphomas.",
    detail:
      "Granulomatous tissue can convert vitamin D to its active form unregulated, raising the risk of hypercalcaemia even at ordinary supplemental doses.",
    action:
      "Do not recommend the product. Refer the customer to their specialist; vitamin D in these conditions must be clinically supervised with calcium monitoring.",
  },
  {
    title: "Hypercalcaemia (raised blood calcium)",
    severity: "high",
    who: "Anyone with known high blood calcium or a history of it.",
    detail:
      "Vitamin D increases calcium absorption. Supplementing on top of an already-raised calcium level can worsen it and cause kidney, vascular and neurological harm.",
    action:
      "Do not recommend the product until the underlying cause is investigated and corrected by a clinician.",
  },
  {
    title: "Kidney disease & kidney stones",
    severity: "medium",
    who: "Chronic kidney disease, or a history of calcium-based kidney stones.",
    detail:
      "Vitamin D handling and calcium balance are altered in renal impairment; some patients are stone-formers in whom raised calcium absorption is undesirable.",
    action:
      "Advise the customer to check with their renal team or GP before starting, rather than self-supplementing.",
  },
  {
    title: "Immunosuppressants + high-dose vitamin D",
    severity: "medium",
    who: "Customers on immunosuppressant therapy (e.g. transplant, autoimmune).",
    detail:
      "Some immunosuppressants interact with vitamin D metabolism and calcium balance; high cumulative intake warrants oversight. Our product is a standard daily dose, but customers may already supplement elsewhere.",
    action:
      "Advise the customer to mention all supplements to their prescribing clinician so total intake is reviewed.",
  },
  {
    title: "Children under 12",
    severity: "medium",
    who: "Use in young children.",
    detail:
      "The product and its dosing are formulated for adults. Children have different vitamin-D requirements and upper limits.",
    action:
      "Not recommended for under-12s without paediatric or GP guidance. Direct parents to age-appropriate products and clinical advice.",
  },
];

export default function ContraindicationsPage() {
  return (
    <>
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Contraindications &amp; interactions</h1>
        <p className={styles.pageLede}>
          Clinical staff reference for support and concierge oversight: who should
          not take the product without guidance, and the key interactions to watch.
        </p>
      </div>

      <p className={styles.disclaimer}>
        Staff guidance only. This is a triage aid to help the team respond safely
        and route customers appropriately — it is not a substitute for clinical
        judgement, and staff must never give individual medical advice or dosing
        instructions. When in doubt, advise the customer to speak to their GP,
        pharmacist or specialist.
      </p>

      <div className={styles.refGrid}>
        {REFERENCES.map((r) => (
          <div className={`${styles.refCard} ${SEV_CARD[r.severity]}`} key={r.title}>
            <div className={styles.refHead}>
              <span className={styles.refTitle}>{r.title}</span>
              <span className={`${styles.badge} ${SEV_BADGE[r.severity]}`}>
                {SEV_LABEL[r.severity]}
              </span>
            </div>
            <p className={styles.metaNote}>
              <strong>Who:</strong> {r.who}
            </p>
            <p className={styles.refBody}>{r.detail}</p>
            <p className={styles.refAction}>
              <strong>Staff action:</strong> {r.action}
            </p>
          </div>
        ))}
      </div>

      <p className={styles.metaNote}>
        Reference content — illustrative for the pitch. Production version is
        reviewed and signed off with a qualified professional and version-controlled.
        The AI concierge is hard-blocked from offering medical or dosing advice and
        defers to a GP on every item above.
      </p>
    </>
  );
}
