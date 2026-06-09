/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import { ORDERS, type Order } from "@/lib/mock/data";
import { formatGBP } from "@/lib/products";
import styles from "@/components/hq/hq.module.css";

function orderBadge(status: Order["status"]) {
  switch (status) {
    case "Dispatched":
      return styles.badgeWarn;
    case "Delivered":
      return styles.badgeOk;
    case "Refunded":
      return styles.badgeBad;
    default:
      return styles.badgeNeutral;
  }
}

export default function OrdersPage() {
  return (
    <>
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Orders</h1>
        <p className={styles.pageLede}>
          Recent orders across one-off purchases and subscription renewals.
        </p>
      </div>

      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>City</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {ORDERS.map((o) => (
                <tr key={o.id}>
                  <td className={styles.num}>{o.id}</td>
                  <td>{o.customer}</td>
                  <td className={styles.numMuted}>{o.city}</td>
                  <td>{o.items}</td>
                  <td className={styles.num}>{formatGBP(o.total)}</td>
                  <td>
                    <span className={`${styles.badge} ${orderBadge(o.status)}`}>
                      {o.status}
                    </span>
                  </td>
                  <td className={`${styles.num} ${styles.numMuted}`}>{o.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className={styles.metaNote}>Mock data. Production source: commerce / payments webhook.</p>
    </>
  );
}
