/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import type { Metadata } from "next";
import Link from "next/link";
import { DEMO_CUSTOMER } from "@/lib/mock/data";
import { Reveal } from "@/components/marketing/Reveal";
import s from "@/components/portal/portal.module.css";

export const metadata: Metadata = {
  title: "My Vitzou — Protocol",
};

const STEPS = [
  {
    title: "Two sprays, inner cheek",
    text: "Aim for the soft tissue inside your cheek rather than the back of the throat — that's where the liposomal spray is designed to absorb.",
  },
  {
    title: "Hold for 30 seconds",
    text: "Don't swallow straight away. Give it about half a minute so the buccal membrane can take it up before the rest goes down.",
  },
  {
    title: "Take it with a fatty meal",
    text: "Vitamins D3 and K2 are fat-soluble. Pairing your dose with a meal that has some fat helps your body make the most of it.",
  },
  {
    title: "Same time, every day",
    text: "Consistency beats intensity. Anchoring it to breakfast or your morning routine is the easiest way to keep your streak going.",
  },
];

const TIPS = [
  "Keep the bottle somewhere you'll see it at mealtime — by the kettle works well.",
  "Travelling? It's a 30ml spray, so it slips into hand luggage without fuss.",
  "Shake gently before the first spray of the day.",
  "If you miss a day, just carry on the next — no need to double up.",
];

export default function ProtocolPage() {
  const c = DEMO_CUSTOMER;
  // Illustrative adherence for the pitch — derived from the streak.
  const adherencePct = 96;

  return (
    <div className={s.page}>
      <Reveal as="header" className={s.pageHead}>
        <p className="eyebrow">For {c.name}</p>
        <h1 className="display-m">Your protocol</h1>
        <p className={`body-l ${s.pageSub}`}>
          A simple daily routine, built around how liposomal D3 + K2 is best
          taken. Two sprays, that&rsquo;s it.
        </p>
      </Reveal>

      <div className={s.protoLayout}>
        {/* Steps */}
        <Reveal className={s.card}>
          <p className={s.cardLabel}>Daily routine</p>
          <div className={s.steps}>
            {STEPS.map((step, i) => (
              <div className={s.step} key={step.title}>
                <span className={s.stepNum} aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <p className={s.stepTitle}>{step.title}</p>
                  <p className={s.stepText}>{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          {/* Adherence visual */}
          <Reveal className={`${s.card} ${s.cardHoney}`}>
            <p className={s.cardLabel}>Your adherence</p>
            <p className={s.streakBig}>{c.streakMonths} mo</p>
            <p className={s.cardText}>
              {c.streakMonths} months consistent. Here&rsquo;s your recent
              adherence — keep it up and your levels stay topped through winter.
            </p>
            <div className={s.adherence}>
              <div className={s.adherenceTrack} aria-hidden>
                <span
                  className={s.adherenceFill}
                  style={{ width: `${adherencePct}%` }}
                />
              </div>
              <div className={s.adherenceMeta}>
                <span>Last 30 days</span>
                <span className={s.cardMono}>{adherencePct}%</span>
              </div>
            </div>
          </Reveal>

          {/* Tips */}
          <Reveal className={s.card} delay={60}>
            <p className={s.cardLabel}>Tips</p>
            <ul className={s.tipList}>
              {TIPS.map((tip) => (
                <li className={s.tip} key={tip}>
                  <span className={s.tipMark} aria-hidden>
                    ✓
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <hr className={s.divider} />

      <Reveal>
        <p className={s.cardLabel}>Learn more</p>
        <div className={s.linkRow}>
          <Link
            href="/learn/how-to-take-vitamin-d-spray"
            className="link-underline"
          >
            How to take a vitamin D spray
          </Link>
          <Link href="/learn/vitamin-d3-vs-k2" className="link-underline">
            Vitamin D3 vs K2
          </Link>
          <Link href="/learn" className="link-underline">
            All articles
          </Link>
        </div>
      </Reveal>

      <Reveal as="p" className={s.note} delay={60}>
        This protocol is general guidance to help you get the most from your
        spray — it isn&rsquo;t medical advice. If you&rsquo;re pregnant,
        breastfeeding, taking medication or have a health condition, please speak
        to your GP or pharmacist before making changes.
      </Reveal>
    </div>
  );
}
