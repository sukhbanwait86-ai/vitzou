/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import styles from "@/components/marketing/pages.module.css";

export const metadata: Metadata = {
  title: "Returns & Refunds — 30-Day Money-Back Guarantee | Vitzou",
  description:
    "Vitzou's returns policy: a 30-day money-back guarantee. If you don't notice a difference, email us for a full refund. Plus your statutory rights under UK law.",
  alternates: { canonical: "/returns" },
};

export default function ReturnsPage() {
  return (
    <>
      {/* VERIFY WITH CLIENT — placeholder legal copy, solicitor review required */}
      <section className={styles.pageHero}>
        <div className="container">
          <div className={styles.pageHeroInner}>
            <span className="eyebrow">Legal</span>
            <h1 className={`${styles.pageH1} display-l`}>Returns &amp; refunds</h1>
            <p className={`${styles.pageLead} body-l`}>
              We back Vitzou with a 30-day money-back guarantee. If you don&rsquo;t
              notice a difference, we&rsquo;ll refund you in full.
            </p>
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

            <h2>Our 30-day money-back guarantee</h2>
            <p>
              We want you to feel confident trying Vitzou. If within 30 days of
              receiving your order you&rsquo;re not satisfied — even if
              you&rsquo;ve opened and used the bottle — email{" "}
              <a href="mailto:hello@vitzou.com">hello@vitzou.com</a> and we&rsquo;ll
              arrange a full refund of the product price.
            </p>

            <h2>Your statutory rights</h2>
            <p>
              This guarantee is in addition to, and does not affect, your legal
              rights. Under the Consumer Contracts Regulations 2013 you have the
              right to cancel an online order within 14 days of receiving it for
              any reason. Under the Consumer Rights Act 2015 you are entitled to a
              remedy if goods are faulty, not as described, or not of
              satisfactory quality.
            </p>

            <h2>How to start a return</h2>
            <ul>
              <li>Email <a href="mailto:hello@vitzou.com">hello@vitzou.com</a> with your order number and the reason for your return.</li>
              <li>We&rsquo;ll confirm next steps within one working day.</li>
              <li>For faulty or incorrect items, we cover return postage. {/* VERIFY: return postage policy for change-of-mind */}</li>
            </ul>

            <h2>Refunds</h2>
            <p>
              Approved refunds are issued to your original payment method,
              normally within 5&ndash;10 working days of us receiving your
              return or confirming your money-back request.{" "}
              {/* VERIFY: refund processing window */}
            </p>

            <h2>Subscriptions</h2>
            <p>
              You can pause, skip or cancel a subscription anytime from your
              account before your next billing date. The 30-day money-back
              guarantee applies to your first subscription order in the same way
              as a one-time purchase.
            </p>

            <h2>Damaged or incorrect orders</h2>
            <p>
              If your order arrives damaged or isn&rsquo;t what you ordered,
              contact us within 30 days and we&rsquo;ll replace it or refund you
              in full, including any delivery charge.
            </p>

            <p className={styles.proseNote}>
              Questions about a return? See our{" "}
              <Link href="/faq" className="link-underline">
                FAQ
              </Link>{" "}
              or{" "}
              <Link href="/contact" className="link-underline">
                contact us
              </Link>
              . See also our{" "}
              <Link href="/terms" className="link-underline">
                terms of sale
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
