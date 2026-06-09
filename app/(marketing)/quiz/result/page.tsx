/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { AddToCart } from "@/components/commerce/AddToCart";
import { getProduct, formatGBP } from "@/lib/products";
import styles from "@/components/commerce/commerce.module.css";

function ResultInner() {
  const params = useSearchParams();

  const daylight = params.get("daylight") ?? "";
  const current = params.get("current") ?? "";
  const diet = params.get("diet") ?? "";
  const goal = params.get("goal") ?? "";
  const meds = params.get("meds") ?? "";

  // Households → recommend the Duo; otherwise the single spray.
  const recommendDuo = goal === "general" && daylight === "rarely";
  const slug = recommendDuo
    ? "vitzou-duo-pack"
    : "vitzou-liposomal-d3-k2";
  const product = getProduct(slug) ?? getProduct("vitzou-liposomal-d3-k2");

  const reasons: string[] = [];

  if (daylight === "rarely") {
    reasons.push(
      "You're mostly indoors, so daily top-ups matter — especially through the darker UK months when sunlight alone rarely cuts it.",
    );
  } else if (daylight === "sometimes") {
    reasons.push(
      "You catch some daylight, but a steady daily dose helps smooth out the gaps the British weather leaves behind.",
    );
  } else {
    reasons.push(
      "Even with regular time outdoors, UK daylight is weak for much of the year — a daily spray keeps your levels consistent.",
    );
  }

  if (diet === "vegan" || diet === "vegetarian") {
    reasons.push(
      "Our D3 is derived from algae, not lanolin or fish — so it fits a plant-based diet without compromise.",
    );
  }

  if (current === "tablets") {
    reasons.push(
      "Swapping tablets for a liposomal oral spray means no swallowing and absorption that starts in the mouth.",
    );
  } else if (current === "none") {
    reasons.push(
      "Starting fresh? Two sprays a day is the whole routine — 2000 IU D3 with 75µg K2 (MK-7) to help direct calcium.",
    );
  } else {
    reasons.push(
      "Already on a spray? Ours pairs D3 with K2 (MK-7) in one liposomal formula, so you're covered in a single step.",
    );
  }

  if (goal === "bones") {
    reasons.push(
      "For bones and teeth, the D3-plus-K2 pairing is the point: D3 supports calcium absorption, K2 helps put it to use.",
    );
  } else if (goal === "immunity") {
    reasons.push(
      "For everyday immunity, keeping vitamin D topped up year-round is the simplest place to start.",
    );
  } else if (goal === "energy") {
    reasons.push(
      "If energy and mood are your focus, consistent daily vitamin D is an easy foundation to build on.",
    );
  } else {
    reasons.push(
      "For all-round wellbeing, a single daily spray keeps things simple — no pill organiser required.",
    );
  }

  if (recommendDuo) {
    reasons.push(
      "We've matched you to the Duo Pack — two bottles, four months' supply, and a lower price per bottle. Ideal for a household or a winter-long run.",
    );
  }

  const needsAdvisory = meds === "yes" || meds === "unsure";

  return (
    <section className="section">
      <div className="container">
        <div className={styles.pageHead}>
          <span className="eyebrow">Your recommendation</span>
          <h1 className="display-m">
            Meet your match — {product!.shortName}
          </h1>
          <p className="body-l" style={{ marginTop: 12, maxWidth: 640 }}>
            Based on your answers, here&apos;s the protocol we&apos;d start you
            on. Same formula, sorted for how you live.
          </p>
        </div>

        <div className={styles.resultLayout}>
          <div className={styles.resultCard}>
            <div className={styles.resultProductHead}>
              <div className={styles.resultImg}>
                <Image
                  src={product!.image}
                  alt={product!.imageAlt}
                  width={84}
                  height={84}
                />
              </div>
              <div>
                <h2 className="heading">{product!.name}</h2>
                <p className={styles.miniMeta} style={{ marginTop: 4 }}>
                  {product!.size} · {product!.supply} ·{" "}
                  <span className="mono">
                    {product!.doseD3} D3 / {product!.doseK2} K2
                  </span>
                </p>
                <p style={{ marginTop: 6 }}>
                  <span className="mono">
                    {formatGBP(product!.priceSubscription)}
                  </span>{" "}
                  on subscription
                </p>
              </div>
            </div>

            <p className="eyebrow" style={{ marginBottom: 8 }}>
              Why this fits you
            </p>
            <div className={styles.resultReasons}>
              {reasons.map((r, i) => (
                <div className={styles.reason} key={i}>
                  <span className={styles.reasonDot} aria-hidden="true">
                    •
                  </span>
                  <span>{r}</span>
                </div>
              ))}
            </div>

            {needsAdvisory && (
              <div className={styles.advisory} role="note">
                <span className={styles.advisoryIcon} aria-hidden="true">
                  ♥
                </span>
                <p>
                  You mentioned blood-thinning medication (or weren&apos;t
                  sure). Because vitamin K2 can interact with anticoagulants,
                  please have a quick word with your GP or pharmacist before
                  starting — they&apos;ll be happy to give you the green light.
                </p>
              </div>
            )}

            <Link
              href={`/product/vitzou-liposomal-d3-k2`}
              className={`${styles.resultLink} link-underline`}
            >
              Read the full product details →
            </Link>
          </div>

          <aside className={styles.aside}>
            <h2 className={`${styles.asideTitle} heading`}>
              Start your protocol
            </h2>
            <AddToCart slug={slug} />
          </aside>
        </div>
      </div>
    </section>
  );
}

export default function QuizResultPage() {
  return (
    <Suspense
      fallback={
        <section className="section">
          <div className="container">
            <p className="body-l">Building your recommendation…</p>
          </div>
        </section>
      }
    >
      <ResultInner />
    </Suspense>
  );
}
