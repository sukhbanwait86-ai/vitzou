/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/marketing/Reveal";
import { AddToCart } from "@/components/commerce/AddToCart";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, productSchema } from "@/lib/seo";
import { PRODUCTS, formatGBP } from "@/lib/products";
import styles from "@/components/marketing/pages.module.css";

export const metadata: Metadata = {
  title: "Shop Vitzou — Liposomal Vitamin D3 + K2 Oral Spray",
  description:
    "Buy Vitzou vegan liposomal vitamin D3 + K2 oral spray. 2000 IU D3 (algae-derived) and 75µg K2 (MK-7) per daily dose. Made in the UK, sugar-free, Vegan Society registered. Free UK delivery over £30.",
  alternates: { canonical: "/shop" },
};

const TRUST = [
  { img: "/img/trust/vegan-society.jpg", label: "Vegan Society registered" },
  { img: "/img/trust/uk.png", label: "Made in the UK" },
  { img: "/img/trust/sugar-free.png", label: "Sugar-free" },
];

function Stars({ rating }: { rating: number }) {
  const rounded = Math.round(rating);
  return (
    <span className={styles.stars} aria-hidden>
      {"★".repeat(rounded)}
      {"☆".repeat(5 - rounded)}
    </span>
  );
}

export default function ShopPage() {
  return (
    <>
      <JsonLd data={[organizationSchema(), ...PRODUCTS.map((p) => productSchema(p))]} />

      {/* ---------- Hero ---------- */}
      <section className={styles.pageHero}>
        <div className="container">
          <div className={styles.pageHeroInner}>
            <span className="eyebrow">The collection</span>
            <h1 className={`${styles.pageH1} display-l`}>
              One formulation. Two ways to stock it.
            </h1>
            <p className={`${styles.pageLead} body-l`}>
              Every Vitzou bottle is the same vegan liposomal oral spray —
              2000&nbsp;IU vitamin D3 and 75µg K2 (MK-7) in a daily dose that
              actually absorbs. Choose a single bottle, or the duo to cover
              winter in one order.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Product cards ---------- */}
      <section className="section">
        <div className="container">
          <div className={styles.productGrid}>
            {PRODUCTS.map((p, i) => {
              const monthly = Math.round((p.priceOnce / parseInt(p.supply, 10)) * 30);
              return (
                <Reveal key={p.slug} className={styles.card} delay={i * 100}>
                  <Link
                    href={`/product/${p.slug}`}
                    className={styles.cardMedia}
                    aria-label={`View ${p.name}`}
                  >
                    {p.badges.includes("Best value") && (
                      <span className={styles.cardBadge}>Best value</span>
                    )}
                    <Image
                      src={p.image}
                      alt={p.imageAlt}
                      width={400}
                      height={400}
                      className={styles.cardImg}
                    />
                  </Link>
                  <div className={styles.cardBody}>
                    <div className={styles.cardRating}>
                      <Stars rating={p.rating} />
                      <span className="mono">{p.rating.toFixed(1)}</span>
                      <span>· {p.reviewCount} reviews</span>
                    </div>
                    <h2 className={styles.cardName}>{p.name}</h2>
                    <p className={styles.cardDesc}>{p.tagline}</p>
                    <p className={styles.cardDesc}>
                      {p.size} · {p.supply} · {p.doseD3} D3 / {p.doseK2} K2
                    </p>

                    <div className={styles.cardPrice}>
                      <span className={styles.priceLabel}>From</span>
                      <span className={`${styles.priceFrom} mono`}>
                        {formatGBP(p.priceOnce)}
                      </span>
                      <span className={styles.priceLabel}>
                        ≈ {formatGBP(monthly)}/mo
                      </span>
                    </div>

                    <div className={styles.cardActions}>
                      <AddToCart slug={p.slug} />
                      <Link
                        href={`/product/${p.slug}`}
                        className={`${styles.cardLink} link-underline`}
                      >
                        View product →
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* ---------- Trust badges ---------- */}
          <Reveal className={styles.trustRow}>
            {TRUST.map((t) => (
              <div key={t.label} className={styles.trustItem}>
                <Image src={t.img} alt="" width={56} height={56} />
                <span>{t.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- Subscription value prop ---------- */}
      <section className="section">
        <div className="container">
          <Reveal className={styles.subProp}>
            <div>
              <span className="eyebrow">Subscribe &amp; save</span>
              <h2 className={`${styles.sectionH2} display-m`}>
                A fresh bottle, every month, for 10% less.
              </h2>
            </div>
            <ul className={styles.subPropList}>
              <li>10% off every order, for life</li>
              <li>Free UK delivery included</li>
              <li>Never run out mid-winter</li>
              <li>Pause, skip or cancel anytime</li>
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
