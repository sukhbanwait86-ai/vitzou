/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import { BATCHES, type Batch } from "@/lib/mock/data";
import styles from "@/components/hq/hq.module.css";

function coaBadge(coa: Batch["coa"]) {
  if (coa === "Passed") return styles.badgeOk;
  if (coa === "Pending") return styles.badgeWarn;
  return styles.badgeBad;
}

export default function BatchesPage() {
  return (
    <>
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Batches &amp; COAs</h1>
        <p className={styles.pageLede}>
          Lot-level traceability with certificate-of-analysis status — the backbone
          of recall readiness and quality assurance.
        </p>
      </div>

      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Lot</th>
                <th>Product</th>
                <th>Made</th>
                <th>Expiry</th>
                <th>Qty</th>
                <th>COA</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {BATCHES.map((b) => (
                <tr key={b.lot} className={b.coa === "Flagged" ? styles.rowFlag : ""}>
                  <td className={styles.num}>{b.lot}</td>
                  <td>{b.product}</td>
                  <td className={`${styles.num} ${styles.numMuted}`}>{b.made}</td>
                  <td className={`${styles.num} ${styles.numMuted}`}>{b.expiry}</td>
                  <td className={styles.num}>{b.qty.toLocaleString("en-GB")}</td>
                  <td>
                    <span className={`${styles.badge} ${coaBadge(b.coa)}`}>{b.coa}</span>
                  </td>
                  <td className={styles.metaNote}>{b.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className={styles.metaNote}>
        Mock data. Flagged lots open a quality investigation with the supplier and
        link to retained samples and the adverse-event log.
      </p>
    </>
  );
}
