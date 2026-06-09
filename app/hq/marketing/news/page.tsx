/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import { NEWS } from "@/lib/mock/data";
import styles from "@/components/hq/hq.module.css";

export default function NewsPage() {
  return (
    <>
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Health news monitor</h1>
        <p className={styles.pageLede}>
          Relevant vitamin-D and K2 coverage, each paired with a ready content or
          email angle so the brand can react while a story is live.
        </p>
      </div>

      <div className={styles.feed}>
        {NEWS.map((n) => (
          <article className={styles.newsItem} key={n.title}>
            <div className={styles.newsMeta}>
              <span>{n.source}</span>
              <span>·</span>
              <span className="mono">{n.date}</span>
            </div>
            <h2 className={styles.reviewTitle}>{n.title}</h2>
            <p className={styles.reviewBody}>{n.summary}</p>
            <div className={styles.newsAngle}>
              <div className={styles.newsAngleLabel}>Suggested angle</div>
              {n.angle}
            </div>
          </article>
        ))}
      </div>

      <p className={styles.metaNote}>
        Mock feed. Production pulls monitored sources and uses the backend AI to
        summarise and propose compliant angles for review.
      </p>
    </>
  );
}
