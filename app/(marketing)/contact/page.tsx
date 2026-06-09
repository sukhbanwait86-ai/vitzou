/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/marketing/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema } from "@/lib/seo";
import { ContactForm } from "./ContactForm";
import styles from "@/components/marketing/pages.module.css";

export const metadata: Metadata = {
  title: "Contact Vitzou — We Respond Within One Working Day",
  description:
    "Get in touch with Vitzou. Email hello@vitzou.com or send us a message about your order, the science, or suitability. UK-based support, one working day response.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={organizationSchema()} />

      {/* ---------- Hero ---------- */}
      <section className={styles.pageHero}>
        <div className="container">
          <div className={styles.pageHeroInner}>
            <span className="eyebrow">Contact</span>
            <h1 className={`${styles.pageH1} display-l`}>We&rsquo;d love to hear from you.</h1>
            <p className={`${styles.pageLead} body-l`}>
              Questions about your order, the formulation, or whether Vitzou is
              right for you — our UK team is here to help.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.contactGrid}>
            {/* ---------- Aside ---------- */}
            <Reveal className={styles.contactAside}>
              <h2 className="display-m">Email us directly</h2>
              <p>
                {/* VERIFY WITH CLIENT: support email */}
                <a href="mailto:hello@vitzou.com" className={`${styles.contactEmail} link-underline`}>
                  hello@vitzou.com
                </a>
              </p>
              <p>
                We respond within one working day, Monday to Friday. For anything
                medical — pregnancy, medication interactions, children under 12 —
                please speak with your GP.
              </p>
              <p className={styles.contactMeta}>
                Prefer to read first? Many questions are answered on our{" "}
                <Link href="/faq" className="link-underline">
                  FAQ page
                </Link>
                , or ask the{" "}
                <Link href="/quiz" className="link-underline">
                  Vitzou concierge
                </Link>
                .
              </p>
            </Reveal>

            {/* ---------- Form ---------- */}
            <Reveal className={styles.formCard} delay={100}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
