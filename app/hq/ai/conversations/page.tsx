/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import { CONVERSATIONS } from "@/lib/mock/data";
import styles from "@/components/hq/hq.module.css";

export default function ConversationsPage() {
  return (
    <>
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Concierge transcripts</h1>
        <p className={styles.pageLede}>
          A full audit trail of what the AI concierge told customers. Staff can
          review tone, accuracy and that it defers to a GP on anything clinical.
        </p>
      </div>

      <div className={styles.convList}>
        {CONVERSATIONS.map((c) => (
          <details className={styles.convItem} key={c.id}>
            <summary className={styles.convSummary}>
              <span className={styles.convTopic}>{c.topic}</span>
              <span className={styles.convMeta}>
                {c.ref} · {c.startedAt}
              </span>
            </summary>
            <div className={styles.convBody}>
              {c.messages.map((m, i) => (
                <div
                  key={i}
                  className={`${styles.msg} ${
                    m.role === "assistant" ? styles.msgAssistant : styles.msgUser
                  }`}
                >
                  <div className={styles.msgRole}>
                    {m.role === "assistant" ? "Concierge" : "Customer"}
                  </div>
                  {m.text}
                </div>
              ))}
            </div>
          </details>
        ))}
      </div>

      <p className={styles.metaNote}>
        Mock transcripts. Production logs every concierge session with its
        reference for support follow-up, quality review and compliance assurance.
      </p>
    </>
  );
}
