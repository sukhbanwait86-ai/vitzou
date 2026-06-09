/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import { STOCK } from "@/lib/mock/data";
import styles from "@/components/hq/hq.module.css";

function statusBadge(status: "ok" | "low" | "critical") {
  if (status === "ok") return { cls: styles.badgeOk, label: "In stock" };
  if (status === "low") return { cls: styles.badgeWarn, label: "Low — reorder" };
  return { cls: styles.badgeBad, label: "Critical" };
}

export default function StockPage() {
  const alerts = STOCK.filter((s) => s.status !== "ok").length;

  return (
    <>
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Stock</h1>
        <p className={styles.pageLede}>
          Live inventory across finished goods and components, with reorder
          points and projected runout. {alerts} item{alerts === 1 ? "" : "s"} below
          reorder point.
        </p>
      </div>

      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>SKU</th>
                <th>Item</th>
                <th>On hand</th>
                <th>Reorder point</th>
                <th>Velocity / day</th>
                <th>Projected runout</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {STOCK.map((s) => {
                const b = statusBadge(s.status);
                const rowCls =
                  s.status === "critical"
                    ? styles.rowFlag
                    : s.status === "low"
                      ? styles.rowWarn
                      : "";
                return (
                  <tr key={s.sku} className={rowCls}>
                    <td className={styles.num}>{s.sku}</td>
                    <td>{s.name}</td>
                    <td className={styles.num}>{s.onHand.toLocaleString("en-GB")}</td>
                    <td className={`${styles.num} ${styles.numMuted}`}>
                      {s.reorderPoint.toLocaleString("en-GB")}
                    </td>
                    <td className={styles.num}>{s.velocityPerDay}</td>
                    <td className={styles.num}>{s.runoutDays} days</td>
                    <td>
                      <span className={`${styles.badge} ${b.cls}`}>{b.label}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className={styles.metaNote}>
        Mock data. In production this draws from the fulfilment / 3PL feed; runout
        is computed from 30-day rolling velocity and triggers reorder alerts to
        the operations channel.
      </p>
    </>
  );
}
