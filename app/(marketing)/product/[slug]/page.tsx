/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/marketing/Reveal";
import { AddToCart } from "@/components/commerce/AddToCart";
import { JsonLd } from "@/components/seo/JsonLd";
import { productSchema, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { PRODUCTS, getProduct, formatGBP } from "@/lib/products";
import pdp from "@/components/marketing/pages.module.css";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found — Vitzou" };
  return {
    title: `${product.name} — Vitzou`,
    description: product.description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.name} — Vitzou`,
      description: product.description,
      images: [product.image],
    },
  };
}

/* Product-specific FAQ (a relevant subset of the canonical set). */
function productFaqs(slug: string): { q: string; a: string }[] {
  const shared = [
    {
      q: "How many sprays per day?",
      a: "Two sprays daily. One 30ml bottle provides a 60-day supply at the recommended dose.",
    },
    {
      q: "When should I take it?",
      a: "In the morning with a meal containing some fat. Fat-soluble vitamins absorb better with dietary fat.",
    },
    {
      q: "What does the spray taste like?",
      a: "Mild mixed berry. The flavour comes from natural fruit extracts — no added sugar, no artificial sweeteners, no alcohol.",
    },
    {
      q: "Is it suitable for vegans?",
      a: "Yes. Registered with The Vegan Society. D3 is algae-derived, K2 is fermented, and the MCT carrier is coconut-derived.",
    },
    {
      q: "Why D3 with K2?",
      a: "D3 increases calcium absorption; K2 (MK-7) activates the proteins that direct calcium into bone rather than soft tissue or arteries. They work synergistically.",
    },
    {
      q: "How quickly does it work?",
      a: "Buccal absorption begins within minutes, but raising your serum vitamin D level typically takes 4–8 weeks of consistent daily use.",
    },
    {
      q: "Are there any allergens?",
      a: "No common allergens. Free from dairy, soy, gluten, eggs, nuts and sugar.",
    },
    {
      q: "What's the delivery time?",
      a: "Orders before 2pm dispatch the same working day. UK delivery is 1–2 working days via tracked Royal Mail. Free on orders over £30.",
    },
    {
      q: "Can I return it?",
      a: "Yes. We offer a 30-day money-back guarantee. If you don't notice a difference, email us for a full refund.",
    },
  ];
  if (slug === "vitzou-duo-pack") {
    return [
      {
        q: "How long does the duo pack last?",
        a: "Two 30ml bottles cover 120 days — four months — at the recommended two-spray daily dose.",
      },
      ...shared,
    ];
  }
  return shared;
}

const REVIEW_QUOTES: Record<string, { quote: string; who: string }[]> = {
  "vitzou-liposomal-d3-k2": [
    {
      quote:
        "I've tried every D3 going. This is the first one where my winter bloods actually moved.",
      who: "Hannah M., Manchester",
    },
    {
      quote: "No more horse-pill tablets. Two sprays with breakfast and I'm done.",
      who: "David R., Bristol",
    },
    {
      quote:
        "The berry taste is genuinely pleasant and there's no oily aftertaste. Easy to keep up with.",
      who: "Priya S., London",
    },
  ],
  "vitzou-duo-pack": [
    {
      quote:
        "Buying two at a time means I never run out in the darker months. Sensible and good value.",
      who: "Tom L., Leeds",
    },
    {
      quote: "We share a bottle each in our house — the duo pack just makes sense.",
      who: "Aisha K., Birmingham",
    },
    {
      quote:
        "Same great spray, less faff reordering. The subscription on top is the easy win.",
      who: "Greg P., Glasgow",
    },
  ],
};

function Stars({ rating }: { rating: number }) {
  const rounded = Math.round(rating);
  return (
    <span style={{ color: "var(--honey)", letterSpacing: "0.1em" }} aria-hidden>
      {"★".repeat(rounded)}
      {"☆".repeat(5 - rounded)}
    </span>
  );
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const saving = Math.round(
    ((product.priceOnce - product.priceSubscription) / product.priceOnce) * 100,
  );
  const faqs = productFaqs(slug);
  const quotes = REVIEW_QUOTES[slug] ?? REVIEW_QUOTES["vitzou-liposomal-d3-k2"];

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: product.name, path: `/product/${product.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          productSchema(product),
          breadcrumbSchema(crumbs),
          faqSchema(faqs),
        ]}
      />

      <div className="container">
        {/* ---------- Breadcrumb ---------- */}
        <nav className={pdp.crumbs} aria-label="Breadcrumb" style={{ paddingTop: "var(--space-7)" }}>
          <Link href="/">Home</Link>
          <span className={pdp.crumbSep}>/</span>
          <Link href="/shop">Shop</Link>
          <span className={pdp.crumbSep}>/</span>
          <span aria-current="page">{product.shortName}</span>
        </nav>

        {/* ---------- Top: gallery + buy box ---------- */}
        <div className={pdp.pdpTop}>
          {/* Gallery */}
          <div className={pdp.gallery}>
            <div className={pdp.galleryMain}>
              <Image
                src={product.gallery[0]}
                alt={product.imageAlt}
                width={520}
                height={520}
                priority
              />
            </div>
            {product.gallery.length > 1 && (
              <div className={pdp.galleryThumbs}>
                {product.gallery.map((src, i) => (
                  <div key={src} className={pdp.galleryThumb}>
                    <Image
                      src={src}
                      alt={`${product.name} view ${i + 1}`}
                      width={80}
                      height={80}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Buy box */}
          <div className={pdp.pdpHead}>
            <span className="eyebrow">{product.shortName}</span>
            <h1 className={`${pdp.pdpTitle} display-l`}>{product.name}</h1>
            <div className={pdp.pdpSub}>
              <span>{product.size}</span>
              <span>{product.supply}</span>
              <span className="mono">
                {product.doseD3} D3 · {product.doseK2} K2
              </span>
            </div>

            <div className={pdp.pdpRatingLine}>
              <Stars rating={product.rating} />
              <span className="mono">{product.rating.toFixed(1)}</span>
              <span>· {product.reviewCount} verified reviews</span>
            </div>

            {/* Price block */}
            <div className={pdp.priceBlock}>
              <div className={pdp.priceCard}>
                <span className={pdp.priceKind}>
                  <strong>One-time purchase</strong>
                  Delivered once
                </span>
                <span className={`${pdp.priceNumber} mono`}>
                  {formatGBP(product.priceOnce)}
                </span>
              </div>
              <div className={`${pdp.priceCard} ${pdp.priceCardSub}`}>
                <span className={pdp.priceKind}>
                  <strong>Subscribe &amp; save</strong>
                  <span className={pdp.priceSave}>
                    Save {saving}% · free delivery · cancel anytime
                  </span>
                </span>
                <span className={`${pdp.priceNumber} mono`}>
                  {formatGBP(product.priceSubscription)}
                  <span className={pdp.priceWas}>{formatGBP(product.priceOnce)}</span>
                </span>
              </div>
            </div>

            <div className={pdp.pdpCta}>
              <AddToCart slug={slug} />
            </div>

            <ul className={pdp.pdpTicks}>
              <li>Free UK delivery on orders over £30</li>
              <li>Dispatched within 24 hours (orders before 2pm)</li>
              <li>30-day money-back guarantee</li>
            </ul>
          </div>
        </div>

        {/* ---------- Scrolling sections ---------- */}
        <Reveal as="section" className={pdp.pdpSection}>
          <span className="eyebrow">01 — What it is</span>
          <h2 className={pdp.pdpSectionH2}>A vitamin built around absorption.</h2>
          <div className={pdp.pdpBody}>
            <p>{product.description}</p>
            <p>
              Standard vitamin D tablets pass through the digestive system, where
              a significant portion of the active compound is broken down before
              it reaches your bloodstream. Vitzou&rsquo;s liposomal spray
              encapsulates the vitamins in microscopic phospholipid bubbles —
              shielding them through digestion and enabling some absorption
              directly through the inner cheek.
            </p>
          </div>
        </Reveal>

        <Reveal as="section" className={pdp.pdpSection}>
          <span className="eyebrow">02 — Who it&rsquo;s for</span>
          <h2 className={pdp.pdpSectionH2}>Made for everyday, all-year support.</h2>
          <div className={pdp.pdpBody}>
            <p>
              For adults and children over 12 who want a clean, vegan way to keep
              their vitamin D topped up — particularly through the low-sunlight
              UK winter, when most people don&rsquo;t make enough from daylight
              alone. It suits anyone who dislikes swallowing tablets, follows a
              plant-based diet, or simply wants a formulation without fillers.
            </p>
            <p>
              If you are pregnant, breastfeeding, taking prescription medication
              (especially blood thinners), or supplementing a child under 12,
              speak with your GP or midwife before starting.
            </p>
          </div>
        </Reveal>

        <Reveal as="section" className={pdp.pdpSection}>
          <span className="eyebrow">03 — How to use</span>
          <h2 className={pdp.pdpSectionH2}>Two sprays. Thirty seconds. Done.</h2>
          <ol className={pdp.useList}>
            {[
              "Spray twice into the inner cheek — not the back of the throat.",
              "Hold for around 30 seconds before swallowing, to allow buccal absorption.",
              "Take in the morning alongside a meal containing some fat.",
              "Recommended for adults and children aged 12 and over.",
            ].map((step, i) => (
              <li key={step} className={pdp.useStep}>
                <span className={pdp.num}>0{i + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal as="section" className={pdp.pdpSection}>
          <span className="eyebrow">04 — Ingredients</span>
          <h2 className={pdp.pdpSectionH2}>Four ingredients. Nothing else.</h2>
          <dl className={pdp.ingredients}>
            {[
              ["Vitamin D3 (cholecalciferol)", "2000 IU per daily dose. Algae-derived — not lanolin."],
              ["Vitamin K2 (MK-7)", "75µg per daily dose. The long-chain, bioavailable form."],
              ["MCT oil", "Carrier for liposomal encapsulation. Coconut-derived."],
              ["Natural flavour (mixed berry)", "For palatability. No added sugar, no artificial sweeteners."],
            ].map(([term, def]) => (
              <div key={term} className={pdp.ingredientRow}>
                <dt className="mono">{term}</dt>
                <dd>{def}</dd>
              </div>
            ))}
          </dl>
          <p className={pdp.freeFrom}>
            No fillers. No preservatives. No alcohol. No soy. No dairy. No sugar.
          </p>
        </Reveal>

        <Reveal as="section" className={pdp.pdpSection}>
          <span className="eyebrow">05 — What you&rsquo;ll notice</span>
          <h2 className={pdp.pdpSectionH2}>Calcium, directed where it belongs.</h2>
          <div className={pdp.noticeGrid}>
            {[
              {
                t: "Bone strength",
                d: "Vitamin D contributes to the maintenance of normal bones; K2 activates the proteins that bind calcium into bone matrix.",
              },
              {
                t: "Cardiovascular context",
                d: "K2 (MK-7) activates matrix Gla protein, which helps keep calcium out of arterial walls.",
              },
              {
                t: "Immune function",
                d: "Vitamin D contributes to the normal function of the immune system — particularly relevant in low-sunlight months.",
              },
            ].map((n, i) => (
              <div key={n.t} className={pdp.notice}>
                <span className={`${pdp.num} mono`}>0{i + 1}</span>
                <h3 className="heading">{n.t}</h3>
                <p>{n.d}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className={pdp.pdpSection}>
          <span className="eyebrow">06 — The science</span>
          <h2 className={pdp.pdpSectionH2}>Read the evidence for yourself.</h2>
          <div className={pdp.pdpBody}>
            <p>
              We write openly about how liposomal delivery works, why D3 and K2
              belong together, and what the research does and doesn&rsquo;t
              support. No hype, no overclaiming.
            </p>
            <p>
              Explore the full breakdown in our{" "}
              <Link href="/learn" className="link-underline" style={{ color: "var(--honey-deep)" }}>
                learning hub →
              </Link>
            </p>
          </div>
        </Reveal>

        <Reveal as="section" className={pdp.pdpSection}>
          <span className="eyebrow">07 — Reviews</span>
          <div className={pdp.reviewHead}>
            <span className={`${pdp.reviewScore} mono`}>{product.rating.toFixed(1)}</span>
            <Stars rating={product.rating} />
            <span style={{ color: "var(--ink-muted)" }}>
              from {product.reviewCount} verified customers
            </span>
          </div>
          {/* VERIFY WITH CLIENT: live review content + counts */}
          <div className={pdp.reviewQuotes}>
            {quotes.map((q) => (
              <div key={q.who} className={pdp.reviewQuote}>
                <blockquote>&ldquo;{q.quote}&rdquo;</blockquote>
                <cite>{q.who}</cite>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className={pdp.pdpSection}>
          <span className="eyebrow">08 — Questions</span>
          <h2 className={pdp.pdpSectionH2}>Everything you might ask.</h2>
          <div style={{ maxWidth: "68ch" }}>
            {faqs.map((f) => (
              <details key={f.q} className={pdp.accItem}>
                <summary>
                  {f.q}
                  <span className={pdp.accMark} aria-hidden />
                </summary>
                <div className={pdp.accAnswer}>
                  <p>{f.a}</p>
                </div>
              </details>
            ))}
          </div>
          <p style={{ marginTop: "var(--space-6)", fontSize: "var(--small)", color: "var(--ink-soft)" }}>
            Still unsure?{" "}
            <Link href="/contact" className="link-underline" style={{ color: "var(--honey-deep)" }}>
              Contact us
            </Link>{" "}
            or read the{" "}
            <Link href="/faq" className="link-underline" style={{ color: "var(--honey-deep)" }}>
              full FAQ
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </>
  );
}
