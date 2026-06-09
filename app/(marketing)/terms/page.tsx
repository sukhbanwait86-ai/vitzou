/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import styles from "@/components/marketing/pages.module.css";

export const metadata: Metadata = {
  title: "Terms & Conditions — Vitzou",
  description:
    "The terms and conditions of sale for Vitzou products, including ordering, pricing, delivery, subscriptions and your statutory rights.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      {/* VERIFY WITH CLIENT — placeholder legal copy, solicitor review required */}
      <section className={styles.pageHero}>
        <div className="container">
          <div className={styles.pageHeroInner}>
            <span className="eyebrow">Legal</span>
            <h1 className={`${styles.pageH1} display-l`}>Terms &amp; conditions</h1>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.prose}>
            <p className={styles.legalMeta}>
              Last updated 9 June 2026. {BRAND.legalName}, {BRAND.country}.{" "}
              {/* VERIFY WITH CLIENT */}
            </p>

            <p>
              These terms govern your use of the Vitzou website and your purchase
              of our products. By placing an order you agree to them. They do not
              affect your statutory rights as a consumer under UK law, including
              the Consumer Rights Act 2015.
            </p>

            <h2>About us</h2>
            <p>
              {BRAND.legalName} is a company registered in {BRAND.country}.{" "}
              {/* VERIFY: company number, registered address, VAT number */}
              You can reach us at{" "}
              <a href="mailto:hello@vitzou.com">hello@vitzou.com</a>.
            </p>

            <h2>Our products</h2>
            <p>
              Vitzou is a food supplement, not a medicine. It is not intended to
              diagnose, treat, cure or prevent any disease, and should not be
              used as a substitute for a varied, balanced diet or a healthy
              lifestyle. If you are pregnant, breastfeeding, taking medication or
              under medical care, consult your GP before use.
            </p>

            <h2>Orders</h2>
            <p>
              An order is an offer to buy. A contract forms only when we send an
              order confirmation. We may decline or cancel an order — for
              example, if an item is out of stock or a pricing error has
              occurred.
            </p>

            <h2>Pricing &amp; payment</h2>
            <ul>
              <li>Prices are shown in pounds sterling and include VAT where applicable.</li>
              <li>Payment is taken at checkout via our secure payment provider.</li>
              <li>We use reasonable care to ensure prices are correct; obvious errors will be corrected before dispatch.</li>
            </ul>

            <h2>Delivery</h2>
            <p>
              UK delivery is free on orders over £30, and £2.95 below that.
              Orders placed before 2pm on a working day are dispatched the same
              day, with UK delivery typically taking 1&ndash;2 working days via
              tracked Royal Mail. Delivery times are estimates and not
              guaranteed. {/* VERIFY: international rates and times */}
            </p>

            <h2>Subscriptions</h2>
            <ul>
              <li>Subscriptions renew automatically at the stated frequency until cancelled.</li>
              <li>Subscribers receive 10% off the one-time price with free UK delivery.</li>
              <li>You can pause, skip or cancel anytime from your account before the next billing date.</li>
            </ul>

            <h2>Returns &amp; refunds</h2>
            <p>
              We offer a 30-day money-back guarantee in addition to your
              statutory rights. Full details are in our{" "}
              <Link href="/returns" className="link-underline">
                returns policy
              </Link>
              .
            </p>

            <h2>Liability</h2>
            <p>
              Nothing in these terms limits our liability where it would be
              unlawful to do so, including for death or personal injury caused by
              negligence, or for fraud. Otherwise, our liability is limited as
              permitted by law. {/* VERIFY: liability wording with solicitor */}
            </p>

            <h2>Governing law</h2>
            <p>
              These terms are governed by the laws of England and Wales, and
              disputes are subject to the exclusive jurisdiction of its courts.{" "}
              {/* VERIFY: jurisdiction */}
            </p>

            <p className={styles.proseNote}>
              See also our{" "}
              <Link href="/privacy" className="link-underline">
                privacy policy
              </Link>{" "}
              and{" "}
              <Link href="/returns" className="link-underline">
                returns policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
