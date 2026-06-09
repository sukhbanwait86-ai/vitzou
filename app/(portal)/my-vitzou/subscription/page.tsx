/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { DEMO_CUSTOMER } from "@/lib/mock/data";
import { formatGBP } from "@/lib/products";
import { Reveal } from "@/components/marketing/Reveal";
import { MySubscriptionControls } from "@/components/portal/MySubscriptionControls";
import s from "@/components/portal/portal.module.css";

export const metadata: Metadata = {
  title: "My Vitzou — Subscription",
};

export default function SubscriptionPage() {
  const c = DEMO_CUSTOMER;

  return (
    <div className={s.page}>
      <Reveal as="header" className={s.pageHead}>
        <p className="eyebrow">Manage</p>
        <h1 className="display-m">Your subscription</h1>
        <p className={`body-l ${s.pageSub}`}>
          Pause, skip, swap or cancel — instantly, here, no questions asked.
          That&rsquo;s the whole point.
        </p>
      </Reveal>

      <div className={s.grid}>
        {/* Plan details */}
        <Reveal className={`${s.card} ${s.cardSpan2}`}>
          <p className={s.cardLabel}>Plan</p>
          <div className={s.planVisual}>
            <Image
              src="/img/product/vitzou-d3k2-bottle.png"
              alt="Vitzou D3 + K2 spray bottle"
              width={84}
              height={168}
              className={s.planImg}
            />
            <div>
              <p className={s.cardTitle}>{c.plan}</p>
              <p className={s.cardText}>
                Liposomal D3 + K2 oral spray · 30ml · delivered to {c.city}.
              </p>
            </div>
          </div>

          <div>
            <div className={s.metaRow}>
              <span className={s.metaKey}>Price</span>
              <span className={s.metaVal}>{formatGBP(c.price)} / mo</span>
            </div>
            <div className={s.metaRow}>
              <span className={s.metaKey}>Next bill</span>
              <span className={s.metaVal}>{c.nextBill}</span>
            </div>
            <div className={s.metaRow}>
              <span className={s.metaKey}>Member since</span>
              <span className={s.metaVal}>{c.since}</span>
            </div>
            <div className={s.metaRow}>
              <span className={s.metaKey}>Bottles received</span>
              <span className={s.metaVal}>{c.bottlesReceived}</span>
            </div>
          </div>
        </Reveal>

        {/* One-tap controls (full variant incl. cancel + retention) */}
        <Reveal className={`${s.card} ${s.cardHoney}`} delay={60}>
          <p className={s.cardLabel}>One-tap controls</p>
          <p className={s.cardText}>
            No friction, no retention maze. Change your mind in a single tap.
          </p>
          <MySubscriptionControls nextDelivery={c.nextDelivery} variant="full" />
        </Reveal>

        {/* Delivery frequency selector */}
        <Reveal className={`${s.card} ${s.cardSpan2}`} delay={60}>
          <p className={s.cardLabel}>Delivery frequency</p>
          <p className={s.cardText}>
            One bottle is a 60-day supply, so most members settle into monthly or
            every two months. Switch any time.
          </p>
          <div className={s.freqRow} role="radiogroup" aria-label="Delivery frequency">
            <span
              className={`${s.freqOption} ${s.freqOptionActive}`}
              role="radio"
              aria-checked="true"
            >
              <span className={s.freqName}>Monthly</span>
              <span className={s.freqNote}>{formatGBP(c.price)} · current</span>
            </span>
            <span className={s.freqOption} role="radio" aria-checked="false">
              <span className={s.freqName}>Every 2 months</span>
              <span className={s.freqNote}>Matches one bottle exactly</span>
            </span>
          </div>
        </Reveal>

        {/* Swap product */}
        <Reveal className={s.card} delay={120}>
          <p className={s.cardLabel}>Swap product</p>
          <p className={s.cardTitle}>Fancy a change?</p>
          <p className={s.cardText}>
            Move to the Duo Pack to cover the whole household — or stay as you
            are. Either way, no fuss.
          </p>
          <div className={s.btnRow}>
            <Link href="/shop" className={s.btnSm}>
              View other plans
            </Link>
          </div>
        </Reveal>
      </div>

      <hr className={s.divider} />

      <Reveal as="p" className={s.note}>
        Need a hand? Everything here updates instantly and you stay in control —
        no waiting on support. Questions about delivery or billing are covered in
        our{" "}
        <Link href="/faq" className="link-underline">
          FAQ
        </Link>
        .
      </Reveal>
    </div>
  );
}
