/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import Link from "next/link";
import { KPIS, REVENUE_SERIES, ATTENTION } from "@/lib/mock/data";
import { formatGBP } from "@/lib/products";
import RevenueChart from "@/components/hq/RevenueChart";
import styles from "@/components/hq/hq.module.css";

const KIND_ICON: Record<string, string> = {
  stock: "📦",
  churn: "📉",
  review: "⭐",
  compliance: "📋",
  news: "📰",
  batch: "🧪",
};

const SEV_BAR: Record<string, string> = {
  high: styles.feedBarHigh,
  medium: styles.feedBarMedium,
  low: styles.feedBarLow,
};

export default function HqOverviewPage() {
  const kpis = [
    { label: "Active subscribers", value: KPIS.activeSubscribers.toLocaleString("en-GB"), sub: `${KPIS.pausedSubscribers} paused`, cls: "" },
    { label: "MRR", value: formatGBP(KPIS.mrr), sub: "recurring monthly", cls: styles.kpiUp },
    { label: "Revenue (30d)", value: formatGBP(KPIS.revenue30d), sub: `${KPIS.ordersToday} orders today`, cls: "" },
    { label: "Churn (30d)", value: `${KPIS.churn30dPct}%`, sub: `${KPIS.churn30dCount} subscribers`, cls: styles.kpiDown },
    { label: "Avg LTV", value: formatGBP(KPIS.avgLtv), sub: `${KPIS.avgSubMonths} avg months`, cls: styles.kpiAccent },
    { label: "Rating", value: KPIS.rating.toFixed(1), sub: `${KPIS.reviewCount} reviews`, cls: styles.kpiUp },
  ];

  return (
    <>
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Overview</h1>
        <p className={styles.pageLede}>
          The single pane of glass for the Vitzou brand — subscriptions, revenue,
          stock and reputation, with the day&rsquo;s priorities surfaced first.
        </p>
      </div>

      <section className={styles.kpiGrid}>
        {kpis.map((k) => (
          <div className={styles.kpiCard} key={k.label}>
            <span className={styles.kpiLabel}>{k.label}</span>
            <span className={styles.kpiValue}>{k.value}</span>
            <span className={`${styles.kpiSub} ${k.cls}`}>{k.sub}</span>
          </div>
        ))}
      </section>

      <section>
        <h2 className={styles.sectionTitle}>What needs your attention today</h2>
        <div className={styles.feed}>
          {ATTENTION.map((a) => (
            <Link href={a.href} className={styles.feedItem} key={a.id}>
              <span className={`${styles.feedBar} ${SEV_BAR[a.severity]}`} aria-hidden />
              <span className={styles.feedIcon} aria-hidden>
                {KIND_ICON[a.kind] ?? "•"}
              </span>
              <span className={styles.feedText}>
                <span className={styles.feedTitle}>{a.title}</span>
                <span className={styles.feedDetail}>{a.detail}</span>
              </span>
              <span className={styles.feedGo}>View →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.chartWrap}>
        <div className={styles.chartHead}>
          <h2 className={styles.chartTitle}>Revenue &amp; subscribers</h2>
          <div className={styles.legend}>
            <span>
              <span className={styles.legendDot} style={{ background: "#C8881F" }} />
              Revenue
            </span>
            <span>
              <span className={styles.legendDot} style={{ background: "#364A36" }} />
              Subscribers
            </span>
          </div>
        </div>
        <RevenueChart data={REVENUE_SERIES} />
        <p className={styles.metaNote}>
          Last 8 months · mock figures. Seasonal Q4–Q1 vitamin-D uplift visible
          into December.
        </p>
      </section>
    </>
  );
}
