/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import styles from "@/components/marketing/pages.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy — Vitzou",
  description:
    "How Vitzou collects, uses and protects your personal data, in line with UK GDPR and the Data Protection Act 2018.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      {/* VERIFY WITH CLIENT — placeholder legal copy, solicitor review required */}
      <section className={styles.pageHero}>
        <div className="container">
          <div className={styles.pageHeroInner}>
            <span className="eyebrow">Legal</span>
            <h1 className={`${styles.pageH1} display-l`}>Privacy policy</h1>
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
              This policy explains how {BRAND.legalName} (&ldquo;Vitzou&rdquo;,
              &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects and uses your personal
              data when you visit our website or place an order. We process your
              data in accordance with UK GDPR and the Data Protection Act 2018.
            </p>

            <h2>Who we are</h2>
            <p>
              {BRAND.legalName} is the data controller for the personal data
              described in this policy. {/* VERIFY: registered address, company number, ICO registration */}
              You can contact us at{" "}
              <a href="mailto:hello@vitzou.com">hello@vitzou.com</a>.
            </p>

            <h2>What data we collect</h2>
            <ul>
              <li>Contact details — name, email address, delivery address, phone number.</li>
              <li>Order and payment information — items purchased, order history (card details are handled by our payment provider, not stored by us).</li>
              <li>Account information — login credentials and subscription preferences.</li>
              <li>Usage data — pages visited, device and browser information, collected via cookies and analytics.</li>
              <li>Communications — messages you send us via the contact form, email or concierge.</li>
            </ul>

            <h2>How we use your data</h2>
            <ul>
              <li>To process and deliver your orders and manage subscriptions.</li>
              <li>To provide customer support and respond to your enquiries.</li>
              <li>To send order updates and, where you have consented, marketing emails.</li>
              <li>To improve our website and products through analytics.</li>
              <li>To meet our legal and accounting obligations.</li>
            </ul>

            <h2>Legal bases</h2>
            <p>
              We rely on performance of a contract (to fulfil your orders),
              legitimate interests (to run and improve our business), consent
              (for marketing and non-essential cookies), and legal obligation
              (for tax and record-keeping).
            </p>

            <h2>Sharing your data</h2>
            <p>
              We share data only with the providers needed to run the service —
              payment processors, fulfilment and delivery partners, email and
              analytics providers — under appropriate data-processing agreements.
              {/* VERIFY: named processors */} We never sell your personal data.
            </p>

            <h2>Cookies</h2>
            <p>
              We use essential cookies to run the site and, with your consent,
              analytics and marketing cookies. You can manage your preferences in
              your browser at any time.
            </p>

            <h2>Data retention</h2>
            <p>
              We keep personal data only as long as necessary for the purposes
              above, including legal and accounting requirements.{" "}
              {/* VERIFY: retention periods */}
            </p>

            <h2>Your rights</h2>
            <p>
              Under UK GDPR you have the right to access, correct, delete or port
              your data, to object to or restrict processing, and to withdraw
              consent. To exercise any of these, email{" "}
              <a href="mailto:hello@vitzou.com">hello@vitzou.com</a>. You also
              have the right to complain to the Information Commissioner&rsquo;s
              Office (ICO).
            </p>

            <h2>Changes to this policy</h2>
            <p>
              We may update this policy from time to time. The latest version
              will always be published on this page.
            </p>

            <p className={styles.proseNote}>
              See also our{" "}
              <Link href="/terms" className="link-underline">
                terms of sale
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
