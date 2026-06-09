/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/marketing/Reveal";
import styles from "@/components/marketing/pages.module.css";

export const metadata: Metadata = {
  title: "Why Vitzou — Liposomal, Vegan, Filler-Free D3 + K2",
  description:
    "Why Vitzou exists: most vitamin D tablets absorb poorly, most D3 is animal-derived lanolin, and most products are padded with fillers. We made the clean, well-absorbed, vegan alternative.",
  alternates: { canonical: "/why" },
};

export default function WhyPage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className={styles.pageHero}>
        <div className="container">
          <div className={styles.pageHeroInner}>
            <span className="eyebrow">Why Vitzou</span>
            <h1 className={`${styles.pageH1} display-l`}>
              Most vitamin D gets it wrong. We fixed all three problems.
            </h1>
            <p className={`${styles.pageLead} body-l`}>
              The category is full of compromises. Tablets that barely absorb.
              Animal-derived sources. Bottles padded with fillers. Vitzou exists
              to do the opposite.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- 01 The problem (ink, bold) ---------- */}
      <section className={`${styles.whyBlock} ${styles["whyBlock--ink"]}`}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">01 — The problem</span>
            <h2 className={styles.whyH2}>
              Three things wrong with most vitamin D.
            </h2>
            <p className={styles.whyLead}>
              They&rsquo;re sold on price and sunshine imagery — not on whether
              the vitamin actually reaches your bloodstream.
            </p>
          </Reveal>
          <div className={styles.whyList}>
            {[
              {
                t: "Tablets absorb poorly",
                d: "Standard tablets pass through the digestive system, where stomach acid and bile break down a significant portion before it ever reaches your blood.",
              },
              {
                t: "Most D3 is animal-derived",
                d: "The cheapest, most common cholecalciferol comes from lanolin — sheep's wool. That rules it out for anyone plant-based.",
              },
              {
                t: "Most products have fillers",
                d: "Binders, bulking agents, sweeteners and preservatives crowd the label of supplements you're meant to take every single day.",
              },
            ].map((x, i) => (
              <Reveal key={x.t} className={styles.whyItem} delay={i * 100}>
                <span className={styles.num}>0{i + 1}</span>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 02 What we do differently (honey region) ---------- */}
      <section className={`${styles.whyBlock} ${styles["whyBlock--honey"]}`}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">02 — What we do differently</span>
            <h2 className={styles.whyH2}>One clean formulation, built to absorb.</h2>
            <p className={styles.whyLead}>
              Every decision in Vitzou answers a problem with the category.
            </p>
          </Reveal>
          <div className={styles.whyList}>
            {[
              {
                t: "Liposomal delivery",
                d: "Vitamins encapsulated in phospholipid bubbles, protected through digestion and absorbed partly through the inner cheek.",
              },
              {
                t: "Algae-derived D3",
                d: "Cholecalciferol grown from algae — molecularly identical to any D3, fully vegan, no lanolin.",
              },
              {
                t: "Filler-free",
                d: "Four ingredients. No binders, no preservatives, no alcohol, no soy, no dairy, no sugar.",
              },
              {
                t: "Made in the UK",
                d: "Formulated and filled domestically in an ISO-certified facility, for oversight and fast dispatch.",
              },
              {
                t: "D3 + K2, paired",
                d: "D3 raises calcium absorption; K2 (MK-7) directs that calcium into bone rather than soft tissue or arteries.",
              },
            ].map((x, i) => (
              <Reveal key={x.t} className={styles.whyItem} delay={i * 80}>
                <span className={styles.num}>0{i + 1}</span>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 03 The standards we hold ---------- */}
      <section className={styles.whyBlock}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">03 — The standards we hold</span>
            <h2 className={styles.whyH2}>No shortcuts. No hand-waving.</h2>
            <p className={styles.whyLead}>
              Trust in a supplement is earned by being transparent about every
              part of it.
            </p>
          </Reveal>
          <div className={styles.whyList}>
            {[
              {
                t: "Vegan Society registered",
                d: "Independently registered, not self-declared. /* VERIFY: registration number */",
              },
              {
                t: "ISO manufacturing",
                d: "Produced in an ISO-certified UK facility to a documented specification.",
              },
              {
                t: "Third-party tested",
                d: "Batch-level certificates of analysis for potency and purity.",
              },
              {
                t: "Full ingredient transparency",
                d: "The entire formulation is on the label. What you read is what's in the bottle.",
              },
            ].map((x, i) => (
              <Reveal key={x.t} className={styles.whyItem} delay={i * 80}>
                <span className={styles.num}>0{i + 1}</span>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className={`section ${styles.finalCta}`}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">See for yourself</span>
            <h2 className={`${styles.finalH2} display-l`}>
              Two sprays a day. That&rsquo;s the whole protocol.
            </h2>
            <Link href="/shop" className="btn btn--primary">
              Shop Vitzou
            </Link>
            <p className={styles.finalNote}>
              Free UK delivery over £30. Subscribe and save 10%. Cancel anytime.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
