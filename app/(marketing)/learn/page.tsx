/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN.
   The Vitzou Journal — /learn education hub index. Server component. */
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/marketing/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  organizationSchema,
  breadcrumbSchema,
} from "@/lib/seo";
import { ARTICLES, ARTICLE_CATEGORIES } from "@/lib/learn";
import styles from "@/components/marketing/learn.module.css";

const SITE = "https://www.vitzou.com";

export const metadata: Metadata = {
  title: "The Vitzou Journal — Vitamin D3, K2 & absorption, explained",
  description:
    "Clear, evidence-anchored guides to vitamin D3 and K2: liposomal absorption, why D3 and K2 work together, signs of low vitamin D, winter supplementing in the UK, and vegan D3.",
  alternates: { canonical: `${SITE}/learn` },
  openGraph: {
    title: "The Vitzou Journal",
    description:
      "Genuinely useful guides to vitamin D3, K2 and liposomal absorption — from the Vitzou team.",
    url: `${SITE}/learn`,
    type: "website",
  },
};

export default function LearnHubPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "The Vitzou Journal",
    url: `${SITE}/learn`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: ARTICLES.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE}/learn/${a.slug}`,
        name: a.title,
      })),
    },
  };

  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Learn", path: "/learn" },
          ]),
          itemList,
        ]}
      />

      {/* ---------- Hero ---------- */}
      <section className={styles.hubHero}>
        <div className="container">
          <Reveal className={styles.hubHeroInner}>
            <span className="eyebrow">The Vitzou Journal</span>
            <h1 className={`${styles.hubH1} display-l`}>
              The sunshine vitamin, explained properly.
            </h1>
            <p className={`${styles.hubIntro} body-l`}>
              Honest, evidence-anchored guides to vitamin D3, K2 and how your
              body actually absorbs them. No hype, no fear — just the things
              worth understanding before you{" "}
              <Link href="/shop" className="link-underline">
                choose a supplement
              </Link>
              . If you want a personal nudge, our{" "}
              <Link href="/quiz" className="link-underline">
                two-minute quiz
              </Link>{" "}
              points you in the right direction.
            </p>
          </Reveal>

          {/* category filter — visual */}
          <Reveal>
            <div className={styles.filterRow} aria-label="Article categories">
              <span className={styles.filterChip} data-active="true">
                All
              </span>
              {ARTICLE_CATEGORIES.map((c) => (
                <span key={c} className={styles.filterChip}>
                  {c}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Article grid ---------- */}
      <section className="section">
        <div className="container">
          <div className={styles.cardGrid}>
            {ARTICLES.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 80}>
                <Link href={`/learn/${a.slug}`} className={styles.cardLink}>
                  <article className={styles.card}>
                    <div className={styles.cardMedia}>
                      <Image
                        src={a.heroImage}
                        alt=""
                        width={640}
                        height={400}
                      />
                    </div>
                    <div className={styles.cardBody}>
                      <span className={styles.cardCat}>{a.category}</span>
                      <h2 className={styles.cardTitle}>{a.title}</h2>
                      <p className={styles.cardExcerpt}>{a.excerpt}</p>
                      <div className={styles.cardMeta}>
                        <span className="mono">{a.readMins} min read</span>
                      </div>
                    </div>
                  </article>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Soft CTA strip ---------- */}
      <section className="section section--deep">
        <div className="container">
          <Reveal>
           <div style={{ maxWidth: "60ch" }}>
            <span className="eyebrow">Ready when you are</span>
            <h2 className="display-m" style={{ marginTop: "var(--space-3)" }}>
              Vitamin D3 + K2 that actually absorbs.
            </h2>
            <p
              className="body-l"
              style={{ marginTop: "var(--space-4)", marginBottom: "var(--space-6)" }}
            >
              A vegan, liposomal oral spray — 2000&nbsp;IU D3 and 75µg K2 (MK-7)
              per daily dose, made in the UK. The format these guides describe,
              in a bottle.
            </p>
            <div style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap" }}>
              <Link
                href="/product/vitzou-liposomal-d3-k2"
                className="btn btn--primary"
              >
                View the product
              </Link>
              <Link href="/shop" className="btn btn--secondary">
                Shop all
              </Link>
            </div>
           </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
