/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN.
   /learn/[slug] — cornerstone article template. Server component, statically
   generated. AEO-structured: key takeaways, question-style headings, FAQs,
   and Article + FAQ + Breadcrumb JSON-LD. */
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/marketing/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleSchema, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { getArticle, ARTICLES } from "@/lib/learn";
import { getProduct, formatGBP } from "@/lib/products";
import styles from "@/components/marketing/learn.module.css";

const SITE = "https://www.vitzou.com";
const PRODUCT_SLUG = "vitzou-liposomal-d3-k2";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return { title: "Article not found — The Vitzou Journal" };

  return {
    title: `${a.title} — The Vitzou Journal`,
    description: a.description,
    alternates: { canonical: `${SITE}/learn/${a.slug}` },
    openGraph: {
      title: a.title,
      description: a.description,
      url: `${SITE}/learn/${a.slug}`,
      type: "article",
      publishedTime: a.datePublished,
      images: [{ url: `${SITE}${a.heroImage}` }],
    },
  };
}

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const product = getProduct(PRODUCT_SLUG);
  const related = a.related
    .map((s) => getArticle(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: a.title,
            description: a.description,
            slug: a.slug,
            datePublished: a.datePublished,
          }),
          faqSchema(a.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Learn", path: "/learn" },
            { name: a.title, path: `/learn/${a.slug}` },
          ]),
        ]}
      />

      <article className={`container ${styles.article}`}>
        {/* breadcrumb */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden>/</span>
          <Link href="/learn">Learn</Link>
          <span aria-hidden>/</span>
          <span>{a.title}</span>
        </nav>

        {/* head */}
        <header className={styles.articleHead}>
          <div className={styles.articleCat}>
            <span className={styles.articleCatLabel}>{a.category}</span>
            <span className={`${styles.articleMeta} mono`}>
              {a.readMins} min read · {dateFmt.format(new Date(a.datePublished))}
            </span>
          </div>
          <h1 className={`${styles.articleH1} display-m`}>{a.title}</h1>
        </header>

        {/* hero image */}
        <figure className={styles.heroFigure}>
          <Image
            src={a.heroImage}
            alt={a.title}
            width={1280}
            height={720}
            priority
          />
        </figure>

        {/* key takeaways — featured-snippet bait */}
        <aside className={styles.takeaways} aria-label="Key takeaways">
          <p className={styles.takeawaysTitle}>Key takeaways</p>
          <ul className={styles.takeawaysList}>
            {a.tldr.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </aside>

        {/* sections */}
        <div className={styles.prose}>
          {a.sections.map((s) => (
            <Reveal key={s.heading} as="section">
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </Reveal>
          ))}
        </div>

        {/* FAQ */}
        {a.faqs.length > 0 && (
          <section className={styles.faq} aria-label="Frequently asked questions">
            <h2 className={styles.faqHeading}>Frequently asked questions</h2>
            {a.faqs.map((f) => (
              <div className={styles.faqItem} key={f.q}>
                <h3 className={styles.faqQ}>{f.q}</h3>
                <p className={styles.faqA}>{f.a}</p>
              </div>
            ))}
          </section>
        )}

        {/* soft product CTA */}
        {product && (
          <Reveal as="section" className={styles.cta}>
            <div className={styles.ctaMedia}>
              <Image
                src={product.image}
                alt={product.imageAlt}
                width={180}
                height={180}
              />
            </div>
            <div>
              <span className={styles.ctaEyebrow}>From Vitzou</span>
              <h2 className={styles.ctaTitle}>{product.name}</h2>
              <p className={styles.ctaCopy}>{product.tagline} {product.doseD3} vitamin D3 and {product.doseK2} K2 (MK-7) per daily dose, in a vegan liposomal spray — the format these guides describe.</p>
              <div className={styles.ctaActions}>
                <Link
                  href={`/product/${product.slug}`}
                  className="btn btn--primary"
                >
                  Shop the spray
                </Link>
                <span className={styles.ctaPrice}>
                  <strong>{formatGBP(product.priceOnce)}</strong> · {product.supply}
                </span>
              </div>
            </div>
          </Reveal>
        )}

        {/* compliance note */}
        <p className={styles.note}>
          This article is general information about nutrition and is not medical
          advice. Food supplements should not replace a varied, balanced diet
          and a healthy lifestyle. If you have a medical condition, take
          medication, or are pregnant or breastfeeding, speak to your GP or
          pharmacist before starting a new supplement.
        </p>

        {/* related reading */}
        {related.length > 0 && (
          <section className={styles.related} aria-label="Related reading">
            <p className={styles.relatedHeading}>Related reading</p>
            <div className={styles.relatedGrid}>
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/learn/${r.slug}`}
                  className={styles.relatedCard}
                >
                  <span className={styles.relatedCat}>{r.category}</span>
                  <span className={styles.relatedTitle}>{r.title}</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
