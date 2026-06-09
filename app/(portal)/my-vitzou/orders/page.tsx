/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import type { Metadata } from "next";
import Link from "next/link";
import { DEMO_CUSTOMER } from "@/lib/mock/data";
import { formatGBP } from "@/lib/products";
import { Reveal } from "@/components/marketing/Reveal";
import s from "@/components/portal/portal.module.css";

export const metadata: Metadata = {
  title: "My Vitzou — Orders",
};

function statusClass(status: string) {
  switch (status) {
    case "Delivered":
      return s.statusDelivered;
    case "Dispatched":
      return s.statusDispatched;
    case "Processing":
      return s.statusProcessing;
    case "Refunded":
      return s.statusRefunded;
    default:
      return "";
  }
}

export default function OrdersPage() {
  const c = DEMO_CUSTOMER;

  return (
    <div className={s.page}>
      <Reveal as="header" className={s.pageHead}>
        <p className="eyebrow">History</p>
        <h1 className="display-m">Your orders</h1>
        <p className={`body-l ${s.pageSub}`}>
          Every Vitzou delivery, with receipts to hand. Reorder a past delivery
          in a tap.
        </p>
      </Reveal>

      <Reveal className={s.tableWrap}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">Order</th>
              <th scope="col">Date</th>
              <th scope="col">Items</th>
              <th scope="col">Total</th>
              <th scope="col">Status</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {c.orders.map((o) => (
              <tr key={o.id}>
                <td className={s.tdMono}>{o.id}</td>
                <td className={s.tdMono}>{o.date}</td>
                <td>{o.items}</td>
                <td className={s.tdMono}>{formatGBP(o.total)}</td>
                <td>
                  <span className={`${s.statusPill} ${statusClass(o.status)}`}>
                    {o.status}
                  </span>
                </td>
                <td>
                  <div className={s.tableActions}>
                    <Link
                      href="/product/vitzou-liposomal-d3-k2"
                      className="link-underline"
                    >
                      Reorder
                    </Link>
                    <Link
                      href="/my-vitzou/orders"
                      className="link-underline"
                      aria-label={`View receipt for order ${o.id}`}
                    >
                      View receipt
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>

      <hr className={s.divider} />

      <Reveal as="p" className={s.pageSub}>
        Looking for something new?{" "}
        <Link href="/shop" className="link-underline">
          Browse the shop
        </Link>
        .
      </Reveal>
    </div>
  );
}
