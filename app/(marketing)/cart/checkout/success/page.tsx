/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import Link from "next/link";
import { Reveal } from "@/components/marketing/Reveal";
import styles from "@/components/commerce/commerce.module.css";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  const orderRef = ref ?? "VTZ-PENDING";

  return (
    <section className="section">
      <div className="container">
        <Reveal className={styles.successWrap}>
          <div className={styles.tick} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path
                d="M5 13l4 4L19 7"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <span className="eyebrow">Order confirmed</span>
          <h1 className="display-l" style={{ marginTop: 12 }}>
            Thank you — you&apos;re all set
          </h1>
          <p className="body-l" style={{ marginTop: 16 }}>
            We&apos;ve emailed your receipt and order details. Keep an eye on
            your inbox for dispatch updates.
          </p>

          <p className={styles.successRef}>
            Order reference <strong>{orderRef}</strong>
          </p>

          <div className={styles.steps}>
            <div className={styles.step}>
              <span className={styles.stepNum}>1</span>
              <div className={styles.stepBody}>
                <h3>Confirmation on its way</h3>
                <p>
                  A receipt is heading to your inbox now. Can&apos;t see it?
                  Check your spam folder, then the address you used.
                </p>
              </div>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNum}>2</span>
              <div className={styles.stepBody}>
                <h3>Packed with care in the UK</h3>
                <p>
                  Your order is picked and packed at our UK facility, usually
                  the same or next working day.
                </p>
              </div>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNum}>3</span>
              <div className={styles.stepBody}>
                <h3>Dispatch &amp; tracking</h3>
                <p>
                  Sent via Royal Mail Tracked, 2–3 working days. We&apos;ll
                  email your tracking link the moment it leaves us.
                </p>
              </div>
            </div>
          </div>

          <div className={styles.successCtas}>
            <Link href="/my-vitzou" className="btn btn--primary">
              View my Vitzou
            </Link>
            <Link href="/shop" className="btn btn--secondary">
              Continue shopping
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
