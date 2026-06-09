/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/marketing/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema } from "@/lib/seo";
import { BRAND } from "@/lib/brand";
import styles from "@/components/marketing/pages.module.css";

export const metadata: Metadata = {
  title: "About Vitzou — Vitamins, Made Cleaner",
  description:
    "Vitzou is a UK vegan supplement brand making liposomal vitamin D3 + K2 oral sprays. Learn how we formulate, where we manufacture, who we are, and what we stand for.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={organizationSchema()} />

      {/* ---------- Hero ---------- */}
      <section className={styles.pageHero}>
        <div className="container">
          <div className={styles.pageHeroInner}>
            <span className="eyebrow">About Vitzou</span>
            <h1 className={`${styles.pageH1} display-l`}>Vitamins, made cleaner.</h1>
            <p className={`${styles.pageLead} body-l`}>
              We started Vitzou because we couldn&rsquo;t buy the supplement we
              actually wanted: a vegan, well-absorbed, filler-free vitamin D3.
              So we built it.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* ---------- Lead story ---------- */}
          <Reveal className={styles.aboutLead}>
            <p>
              {/* VERIFY WITH CLIENT: founding story details */}
              The frustration was simple. Most vitamin D3 on the shelf is derived
              from lanolin — sheep&rsquo;s wool — which rules it out for anyone
              plant-based. The vegan options we could find were either poorly
              absorbed tablets or padded out with fillers, binders and
              sweeteners we didn&rsquo;t want to swallow daily.
            </p>
            <p>
              {/* VERIFY WITH CLIENT: founders' names and background */}
              So we set out to make one clean product, properly: algae-derived
              D3, paired with K2 (MK-7), encapsulated in liposomes for
              absorption, delivered as a spray you can actually keep up with. No
              compromises on the formulation, and nothing in the bottle that
              didn&rsquo;t need to be there.
            </p>
          </Reveal>

          {/* ---------- Lifestyle image ---------- */}
          <Reveal className={styles.lifestyle}>
            <Image
              src="/img/lifestyle/morning-routine.jpg"
              alt="A calm morning routine — Vitzou as part of daily wellness"
              width={1280}
              height={720}
            />
          </Reveal>

          {/* ---------- What we make ---------- */}
          <Reveal className={styles.prose}>
            <h2>What we make</h2>
            <p>
              One thing, done well: a vegan liposomal oral spray delivering
              2000&nbsp;IU of vitamin D3 and 75µg of vitamin K2 (MK-7) per daily
              dose. It comes as a single 30ml bottle and a duo pack, and
              that&rsquo;s the whole range. We&rsquo;d rather perfect one
              formulation than dilute our attention across a shelf of products.
            </p>

            {/* ---------- How we formulate ---------- */}
            <h2>How we formulate</h2>
            <h3>Sourcing</h3>
            <p>
              Our D3 is cholecalciferol grown from algae — molecularly identical
              to D3 from any other source, but with no animal involvement. Our K2
              is the long-chain MK-7 form, produced by fermentation. The carrier
              is MCT oil from coconut.
            </p>
            <h3>Manufacturing</h3>
            <p>
              {/* VERIFY WITH CLIENT: facility name, ISO certification number */}
              Vitzou is formulated and manufactured in the UK in an ISO-certified
              facility. A domestic supply chain means tighter oversight and
              faster dispatch.
            </p>
            <h3>Testing</h3>
            <p>
              {/* VERIFY WITH CLIENT: testing protocol, lab partners */}
              Each batch is produced to specification with certificates of
              analysis for potency and purity. We retain samples and track every
              batch.
            </p>
            <h3>Certifications</h3>
            <ul>
              <li>Registered with The Vegan Society {/* VERIFY: registration number */}</li>
              <li>Manufactured in an ISO-certified UK facility {/* VERIFY */}</li>
              <li>Free from dairy, soy, gluten, eggs, nuts and sugar</li>
              <li>Cruelty-free — never tested on animals</li>
            </ul>

            {/* ---------- Who we are ---------- */}
            <h2>Who we are</h2>
            <p>
              A small UK team obsessed with doing the basics properly. {/* VERIFY WITH CLIENT: real names, titles and credentials below */}
            </p>
          </Reveal>

          <Reveal className={styles.peopleGrid}>
            {[
              {
                role: "Founder",
                name: "Founder name",
                bio: "Built Vitzou after years of searching for a clean vegan D3. Leads brand and product. /* VERIFY WITH CLIENT */",
              },
              {
                role: "Formulator",
                name: "Lead formulator",
                bio: "Qualified formulation scientist responsible for the liposomal D3 + K2 specification. /* VERIFY — name + credentials */",
              },
              {
                role: "Nutrition advisor",
                name: "Registered nutritionist",
                bio: "Reviews claims and guidance against permitted GB nutrition statements. /* VERIFY — name + registration */",
              },
            ].map((p) => (
              <div key={p.role} className={styles.person}>
                <span className={styles.personRole}>{p.role}</span>
                <h3 className={styles.personName}>{p.name}</h3>
                <p>{p.bio}</p>
              </div>
            ))}
          </Reveal>

          {/* ---------- What we stand for ---------- */}
          <Reveal className={styles.prose} delay={80}>
            <h2>What we stand for</h2>
            <h3>Sustainability</h3>
            <p>
              We&rsquo;re working to reduce our footprint across packaging and
              shipping. {/* VERIFY WITH CLIENT — only claim specifics if true */}
            </p>
            <h3>UK manufacturing</h3>
            <p>
              Keeping formulation and filling in the UK shortens our supply
              chain, supports domestic jobs, and lets us dispatch quickly.
            </p>
            <h3>Packaging</h3>
            <p>
              {/* VERIFY WITH CLIENT: recyclability of each component */}
              Recyclable bottle, recyclable cap, FSC-certified outer card and a
              recyclable paper label.
            </p>

            {/* ---------- Press & recognition ---------- */}
            <h2>Press &amp; recognition</h2>
            <div className={styles.pressRow}>
              <div className={styles.pressStat}>
                {/* VERIFY WITH CLIENT: live Trustpilot rating + count */}
                <span className={`${styles.big} mono`}>
                  {BRAND.ratingValue.toFixed(1)}★
                </span>
                <span>Rated on Trustpilot by verified customers</span>
              </div>
            </div>
            <p className={styles.proseNote}>
              Have a question about how we make Vitzou?{" "}
              <Link href="/contact" className="link-underline">
                Get in touch
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
