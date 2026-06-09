/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import { useState } from "react";
import styles from "./hq.module.css";

type Caption = { body: string; hashtags: string; schedule: string };

export default function SocialPlanner() {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [captions, setCaptions] = useState<Caption[]>([]);
  const [source, setSource] = useState<"ai" | "fallback" | null>(null);

  async function draft() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/ai/social", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: topic.trim() }),
      });
      if (!res.ok) throw new Error("Request failed");
      const data = (await res.json()) as {
        captions: Caption[];
        source: "ai" | "fallback";
      };
      setCaptions(data.captions);
      setSource(data.source);
    } catch {
      setError("Couldn't draft posts just now — please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className={styles.card}>
        <div className={styles.plannerForm}>
          <label htmlFor="planner-topic" className={styles.captionVariant}>
            Draft posts about:
          </label>
          <textarea
            id="planner-topic"
            className={styles.plannerInput}
            placeholder="e.g. why we pair D3 with K2, winter vitamin D dips, the spray vs tablets…"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
          <div className={styles.plannerRow}>
            <button
              type="button"
              className={styles.draftBtn}
              onClick={draft}
              disabled={loading}
            >
              {loading ? "Drafting…" : "Draft posts"}
            </button>
            <span className={styles.metaNote}>
              On-brand captions + suggested hashtags and a mock weekly schedule.
            </span>
          </div>
        </div>
      </div>

      {error ? <p className={styles.loginError}>{error}</p> : null}

      {captions.length > 0 ? (
        <>
          <div className={styles.captionGrid}>
            {captions.map((c, i) => (
              <div className={styles.captionCard} key={i}>
                <div className={styles.captionMeta}>
                  <span className={styles.captionVariant}>
                    Variation {i + 1}
                  </span>
                  <span className={styles.captionSchedule}>{c.schedule}</span>
                </div>
                <p className={styles.captionBody}>{c.body}</p>
                <p className={styles.captionTags}>{c.hashtags}</p>
              </div>
            ))}
          </div>
          <p className={styles.plannerNote}>
            {source === "ai"
              ? "Generated with Gemini (free-tier Flash)."
              : "Demo fallback copy — connect GOOGLE_GEMINI_API_KEY in production for live generation."}{" "}
            Captions are drafts for staff review, never auto-posted. Claims are
            compliance-checked before scheduling.
          </p>
        </>
      ) : null}
    </div>
  );
}
