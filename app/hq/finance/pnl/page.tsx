/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import { PNL, REVENUE_SERIES } from "@/lib/mock/data";
import { formatGBP } from "@/lib/products";
import styles from "@/components/hq/hq.module.css";

export default function PnlPage() {
  const revenue = PNL.rows[0]?.value ?? 0;
  const grossProfit = PNL.grossProfit;
  const netProfit = PNL.netProfit;
  const grossMargin = revenue ? (grossProfit / revenue) * 100 : 0;
  const netMargin = revenue ? (netProfit / revenue) * 100 : 0;

  const maxRev = Math.max(...REVENUE_SERIES.map((r) => r.revenue));

  function valueCell(value: number) {
    const negative = value < 0;
    return (
      <td className={`${styles.num} ${negative ? styles.numNeg : ""}`}>
        {negative ? `(${formatGBP(Math.abs(value))})` : formatGBP(value)}
      </td>
    );
  }

  return (
    <>
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Profit &amp; loss</h1>
        <p className={styles.pageLede}>
          Trailing 30-day operating statement. Gross and net profit highlighted,
          margins called out below.
        </p>
      </div>

      <div className={styles.cols32}>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Line item</th>
                <th style={{ textAlign: "right" }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {PNL.rows.map((r) => (
                <tr key={r.label} className={styles.pnlRow}>
                  <td>{r.label}</td>
                  {valueCell(r.value)}
                </tr>
              ))}
              <tr className={styles.pnlHighlight}>
                <td>Gross profit</td>
                <td className={styles.num}>{formatGBP(grossProfit)}</td>
              </tr>
              <tr className={styles.pnlNet}>
                <td>Net profit</td>
                <td className={styles.num}>{formatGBP(netProfit)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={styles.card}>
          <h2 className={styles.sectionTitle}>Monthly revenue</h2>
          <div className={styles.barList}>
            {REVENUE_SERIES.map((r) => (
              <div className={styles.barRow} key={r.month}>
                <span className={styles.barLabel}>{r.month}</span>
                <span className={styles.barTrack}>
                  <span
                    className={styles.barFill}
                    style={{ width: `${(r.revenue / maxRev) * 100}%` }}
                  />
                </span>
                <span className={styles.barValue}>
                  £{(r.revenue / 1000).toFixed(1)}k
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className={styles.marginNote}>
        <strong>Gross margin {grossMargin.toFixed(1)}%</strong> · net margin{" "}
        {netMargin.toFixed(1)}%. Cost of goods includes algae-derived D3 + MK-7 K2,
        liposomal carrier, filling and packaging. Marketing is the largest
        controllable lever — improving subscription retention lifts contribution
        without raising acquisition spend. Mock figures, illustrative only.
      </p>
    </>
  );
}
