/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/marketing/Reveal";
import { Liposome } from "@/components/marketing/Liposome";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema, productSchema } from "@/lib/seo";
import { PRODUCTS } from "@/lib/products";
import styles from "@/components/marketing/marketing.module.css";

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          websiteSchema(),
          ...PRODUCTS.map((p) => productSchema(p)),
        ]}
      />
      {/* ---------- Hero ---------- */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <span className="eyebrow">The sunshine vitamin, reconsidered</span>
            <h1 className={`${styles.heroH1} display-xl`}>
              D3 + K2 that <span className="hot">actually</span> absorbs
            </h1>
            <p className={`${styles.heroSub} body-l`}>
              A vegan, liposomal oral spray. 2000&nbsp;IU vitamin D3 and 75µg K2
              (MK-7) per daily dose. No tablets. No fillers. Made in the UK.
            </p>
            <div className={styles.heroCtas}>
              <Link href="/shop" className="btn btn--accent">
                Shop now
              </Link>
              <a href="#mechanism" className="btn btn--secondary">
                How it works
              </a>
            </div>
            <p className={styles.heroDefn}>
              Vitzou is a UK-based vegan supplement brand making liposomal vitamin
              D3 + K2 oral sprays designed for fast buccal absorption — formulated
              without animal-derived ingredients, fillers, or preservatives.
            </p>
          </div>

          <div className={styles.heroVisual}>
            <Liposome className={styles.heroLiposome} />
            <Image
              src="/img/product/vitzou-d3k2-bottle.png"
              alt="Vitzou Liposomal Vitamin D3 + K2 spray bottle"
              width={520}
              height={520}
              priority
              className={styles.heroBottle}
            />
          </div>
        </div>
      </section>

      {/* ---------- Kinetic marquee ticker ---------- */}
      <div className={styles.ticker} aria-hidden="true">
        <div className="marquee">
          <div className="marquee__track">
            {Array.from({ length: 2 }).map((_, n) => (
              <span key={n} className="marquee-item">
                <span>2000 IU D3</span><span className="marquee-dot">✦</span>
                <span>75µg K2 MK-7</span><span className="marquee-dot">✦</span>
                <span>Vegan</span><span className="marquee-dot">✦</span>
                <span>Liposomal</span><span className="marquee-dot">✦</span>
                <span>Made in the UK</span><span className="marquee-dot">✦</span>
                <span>No tablets</span><span className="marquee-dot">✦</span>
                <span>Two sprays a day</span><span className="marquee-dot">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- 01 The mechanism ---------- */}
      <section id="mechanism" className="section section--deep">
        <div className="container">
          <Reveal>
            <span className="eyebrow">01 — The mechanism</span>
            <h2 className={`${styles.sectionH2} display-l`}>
              Two pathways into your bloodstream.
            </h2>
          </Reveal>
          <div className={styles.mechGrid}>
            <Reveal className={styles.mechCopy}>
              <p className="body-l">
                Standard vitamin D tablets pass through your digestive system,
                where stomach acid and bile break down a significant portion of
                the active compound before it reaches your bloodstream.
                Vitzou&rsquo;s liposomal spray works differently.
              </p>
              <p className="body-l">
                Each spray contains vitamin D3 and K2 encapsulated inside
                microscopic liposomes — phospholipid bubbles that shield the
                vitamins from digestive degradation. Sprayed into the inner
                cheek, a portion is absorbed directly through the buccal membrane
                within minutes. The rest reaches the gut still wrapped in its
                protective liposomal coat.
              </p>
              <p className={styles.pullQuote}>
                “Liposomal delivery has been shown to increase vitamin D3
                bioavailability by approximately 1.6× compared to standard oral
                tablets in published studies.”
                <sup>1</sup>
              </p>
            </Reveal>
            <Reveal className={styles.mechVisual} delay={120}>
              <Liposome />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- 02 The pairing ---------- */}
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">02 — The pairing</span>
            <h2 className={`${styles.sectionH2} display-l`}>
              Calcium goes where you tell it.
            </h2>
            <p className={`${styles.lede} body-l`}>
              Vitamin D3 raises blood calcium by improving absorption from food.
              Vitamin K2 (MK-7) activates the proteins that direct that calcium
              into bone tissue, rather than allowing it to deposit in soft tissue
              or arteries. Taking D3 without K2 is solving half the problem.
            </p>
          </Reveal>
          <div className={styles.featGrid}>
            {[
              {
                t: "Bone strength",
                d: "K2 activates osteocalcin, the protein that binds calcium into bone matrix.",
              },
              {
                t: "Cardiovascular support",
                d: "K2 activates matrix Gla protein, which keeps calcium out of arterial walls.",
              },
              {
                t: "Immune function",
                d: "D3 modulates both innate and adaptive immune responses, particularly in low-sunlight months.",
              },
            ].map((f, i) => (
              <Reveal key={f.t} className={styles.feat} delay={i * 100}>
                <span className={`${styles.featNum} mono`}>0{i + 1}</span>
                <h3 className="heading">{f.t}</h3>
                <p>{f.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 03 The formulation ---------- */}
      <section className="section section--deep">
        <div className="container">
          <Reveal>
            <span className="eyebrow">03 — The formulation</span>
            <h2 className={`${styles.sectionH2} display-l`}>
              Four ingredients. Nothing else.
            </h2>
          </Reveal>
          <Reveal>
            <dl className={styles.ingredients}>
              {[
                ["Vitamin D3 (cholecalciferol)", "2000 IU per daily dose. Algae-derived. Not lanolin."],
                ["Vitamin K2 (MK-7)", "75µg per daily dose. The long-chain, bioavailable form."],
                ["MCT oil", "Carrier for liposomal encapsulation. Coconut-derived."],
                ["Natural flavour (mixed berry)", "For palatability. No artificial sweeteners. No sugar."],
              ].map(([term, def]) => (
                <div key={term} className={styles.ingredientRow}>
                  <dt className="mono">{term}</dt>
                  <dd>{def}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.freeFrom}>
              No fillers. No preservatives. No alcohol. No soy. No dairy. No sugar.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- 04 Results ---------- */}
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">04 — Real results</span>
            <h2 className={`${styles.sectionH2} display-l`}>
              People notice the difference within weeks.
            </h2>
          </Reveal>
          <div className={styles.testimonials}>
            {[
              ["I&rsquo;ve tried every D3 going. This is the first one where my winter bloods actually moved.", "Hannah M., Manchester"],
              ["No more horse-pill tablets. Two sprays with breakfast and I&rsquo;m done.", "David R., Bristol"],
              ["Energy through the darker months has genuinely been better this year.", "Priya S., London"],
            ].map(([quote, who], i) => (
              <Reveal key={who} className={styles.testimonial} delay={i * 100}>
                <blockquote dangerouslySetInnerHTML={{ __html: quote }} />
                <cite>{who}</cite>
              </Reveal>
            ))}
          </div>
          {/* VERIFY WITH CLIENT: live Trustpilot rating + count */}
          <Reveal>
            <p className={styles.rating}>
              <span className="mono">4.8 / 5</span> from verified reviews on
              Trustpilot →
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className={`section ${styles.finalCta}`}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">Begin</span>
            <h2 className={`${styles.finalH2} display-l`}>
              Two sprays a day. That&rsquo;s the whole protocol.
            </h2>
            <Link href="/shop" className="btn btn--primary">
              Shop Vitzou
            </Link>
            <p className={styles.finalNote}>
              Free UK delivery on orders over £30. Subscribe and save 10%. Cancel
              anytime.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="container">
        <p className={styles.refs}>
          <sup>1</sup> Maurya VK, Aggarwal M. Factors influencing the absorption
          of vitamin D in GIT: an overview. <em>J Food Sci Technol.</em>{" "}
          2017;54(12):3753-3765. Full reference list on the product page.
        </p>
      </div>
    </>
  );
}
