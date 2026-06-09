/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import { SUBSCRIPTIONS, type Subscription } from "@/lib/mock/data";
import { formatGBP } from "@/lib/products";
import styles from "@/components/hq/hq.module.css";

function statusBadge(status: Subscription["status"]) {
  switch (status) {
    case "active":
      return { cls: styles.badgeOk, label: "Active" };
    case "paused":
      return { cls: styles.badgeWarn, label: "Paused" };
    case "at-risk":
      return { cls: styles.badgeBad, label: "At risk" };
    default:
      return { cls: styles.badgeNeutral, label: "Churned" };
  }
}

export default function SubscriptionsPage() {
  const count = (s: Subscription["status"]) =>
    SUBSCRIPTIONS.filter((x) => x.status === s).length;

  const tiles = [
    { label: "Active", value: count("active"), cls: styles.tileActive },
    { label: "Paused", value: count("paused"), cls: styles.tilePaused },
    { label: "At risk", value: count("at-risk"), cls: styles.tileRisk },
    { label: "Churned", value: count("churned"), cls: "" },
  ];

  return (
    <>
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Subscriptions</h1>
        <p className={styles.pageLede}>
          Subscription health at a glance. At-risk customers are surfaced for
          pre-emptive win-back before they lapse.
        </p>
      </div>

      <section className={styles.tileRow}>
        {tiles.map((t) => (
          <div className={`${styles.tile} ${t.cls}`} key={t.label}>
            <span className={styles.tileNum}>{t.value}</span>
            <span className={styles.tileLabel}>{t.label}</span>
          </div>
        ))}
      </section>

      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>City</th>
                <th>Plan</th>
                <th>Status</th>
                <th>MRR</th>
                <th>Months</th>
                <th>Next bill</th>
              </tr>
            </thead>
            <tbody>
              {SUBSCRIPTIONS.map((s) => {
                const b = statusBadge(s.status);
                return (
                  <tr key={s.id} className={s.status === "at-risk" ? styles.rowFlag : ""}>
                    <td className={styles.num}>{s.id}</td>
                    <td>{s.customer}</td>
                    <td className={styles.numMuted}>{s.city}</td>
                    <td>{s.plan}</td>
                    <td>
                      <span className={`${styles.badge} ${b.cls}`}>{b.label}</span>
                    </td>
                    <td className={styles.num}>{formatGBP(s.mrr)}</td>
                    <td className={styles.num}>{s.months}</td>
                    <td className={`${styles.num} ${styles.numMuted}`}>{s.nextBill}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className={styles.metaNote}>
        Mock data. At-risk is derived from failed payments and pause-without-reorder
        signals; production triggers a win-back automation and a support task.
      </p>
    </>
  );
}
