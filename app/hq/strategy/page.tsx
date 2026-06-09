/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import { SWOT, RISKS, type RiskLevel } from "@/lib/brand";
import styles from "@/components/hq/hq.module.css";

function levelBadge(level: RiskLevel) {
  if (level === "High") return styles.badgeBad;
  if (level === "Medium") return styles.badgeWarn;
  return styles.badgeOk;
}

const QUADRANTS = [
  { key: "strengths", title: "Strengths", cls: styles.swotStrengths },
  { key: "weaknesses", title: "Weaknesses", cls: styles.swotWeaknesses },
  { key: "opportunities", title: "Opportunities", cls: styles.swotOpportunities },
  { key: "threats", title: "Threats", cls: styles.swotThreats },
] as const;

export default function StrategyPage() {
  return (
    <>
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>SWOT &amp; risk</h1>
        <p className={styles.pageLede}>
          The strategic picture behind the brand.
        </p>
      </div>

      <p className={styles.intro}>
        Vitzou competes on a defensible format advantage — a vegan liposomal D3 +
        K2 spray — in a category dominated by commodity tablets. The strategy is to
        convert that format story into a brand and experience moat (education-led
        search, frictionless subscriptions, a trusted concierge) faster than a fast
        follower can replicate the SKU. The analysis below frames where to press the
        advantage and where to protect against concentration, regulatory and trust
        risk.
      </p>

      <section>
        <h2 className={styles.sectionTitle}>SWOT</h2>
        <div className={styles.swotGrid}>
          {QUADRANTS.map((q) => {
            const items = SWOT[q.key];
            return (
              <div className={`${styles.swotQuad} ${q.cls}`} key={q.key}>
                <h3 className={styles.swotHead}>
                  {q.title}
                  <span className={styles.swotCount}>{items.length}</span>
                </h3>
                {items.map((item) => (
                  <div className={styles.swotItem} key={item.title}>
                    <div className={styles.swotItemTitle}>{item.title}</div>
                    <div className={styles.swotItemDetail}>{item.detail}</div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className={styles.sectionTitle}>Risk register</h2>
        <div className={styles.tableWrap}>
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Area</th>
                  <th>Risk</th>
                  <th>Likelihood</th>
                  <th>Impact</th>
                  <th>Mitigation</th>
                </tr>
              </thead>
              <tbody>
                {RISKS.map((r) => (
                  <tr key={r.area + r.risk}>
                    <td style={{ fontWeight: 500 }}>{r.area}</td>
                    <td className={styles.refBody}>{r.risk}</td>
                    <td>
                      <span className={`${styles.badge} ${levelBadge(r.likelihood)}`}>
                        {r.likelihood}
                      </span>
                    </td>
                    <td>
                      <span className={`${styles.badge} ${levelBadge(r.impact)}`}>
                        {r.impact}
                      </span>
                    </td>
                    <td className={styles.refBody}>{r.mitigation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <p className={styles.metaNote}>
        Strategic artefact for the engagement — reviewed with the client and kept
        live as the brand and market evolve.
      </p>
    </>
  );
}
