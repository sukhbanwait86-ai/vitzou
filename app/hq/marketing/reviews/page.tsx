/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import { REVIEWS } from "@/lib/mock/data";
import styles from "@/components/hq/hq.module.css";

function Stars({ rating }: { rating: number }) {
  return (
    <span className={styles.stars} aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(rating)}
      <span className={styles.starsEmpty}>{"★".repeat(5 - rating)}</span>
    </span>
  );
}

export default function ReviewsPage() {
  const unreplied = REVIEWS.filter((r) => !r.replied).length;

  return (
    <>
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Review monitor</h1>
        <p className={styles.pageLede}>
          Trustpilot and Google reviews in one place. {unreplied} awaiting a reply —
          low-star feedback is prioritised for a fast, human response.
        </p>
      </div>

      <div className={styles.feed}>
        {REVIEWS.map((r, i) => {
          const flag = !r.replied && r.rating <= 2;
          return (
            <article
              className={`${styles.reviewCard} ${flag ? styles.rowFlag : ""}`}
              key={i}
            >
              <div className={styles.reviewHead}>
                <Stars rating={r.rating} />
                {r.replied ? (
                  <span className={`${styles.badge} ${styles.badgeOk}`}>Replied</span>
                ) : (
                  <span className={`${styles.badge} ${styles.badgeBad}`}>
                    Needs reply
                  </span>
                )}
              </div>
              <h2 className={styles.reviewTitle}>{r.title}</h2>
              <p className={styles.reviewBody}>{r.body}</p>
              <div className={styles.reviewMeta}>
                <span>{r.author}</span>
                <span>·</span>
                <span>{r.source}</span>
                <span>·</span>
                <span className="mono">{r.date}</span>
              </div>
              {!r.replied ? (
                <button type="button" className={styles.replyBtn}>
                  Reply
                </button>
              ) : null}
            </article>
          );
        })}
      </div>

      <p className={styles.metaNote}>
        Mock data. Reply opens a drafted response (AI-assisted, staff-approved)
        against a response-time SLA.
      </p>
    </>
  );
}
