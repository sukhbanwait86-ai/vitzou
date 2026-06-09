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
  title: "My Vitzou — Overview",
};

export default function OverviewPage() {
  const c = DEMO_CUSTOMER;
  const streakDots = Array.from({ length: 6 }, (_, i) => i < c.streakMonths);

  return (
    <div className={s.page}>
      <Reveal as="header" className={s.pageHead}>
        <p className="eyebrow">Your account</p>
        <h1 className={`display-m ${s.greeting}`}>Welcome back, {c.name}.</h1>
        <p className={`body-l ${s.pageSub}`}>
          Everything in one place — and your subscription bends to your life, not
          the other way round.
        </p>
      </Reveal>

      <div className={s.grid}>
        {/* Next delivery + one-tap controls */}
        <Reveal className={`${s.card} ${s.cardSpan2}`}>
          <p className={s.cardLabel}>Next delivery</p>
          <p className={s.cardBig}>
            <span className={s.cardMono}>{c.nextDelivery}</span>
          </p>
          <p className={s.cardText}>
            To {c.city}. Manage it in a tap — pause, skip or resume whenever you
            like. No emails, no phone calls.
          </p>
          <MySubscriptionControls nextDelivery={c.nextDelivery} />
        </Reveal>

        {/* Streak */}
        <Reveal className={`${s.card} ${s.cardHoney}`} delay={60}>
          <p className={s.cardLabel}>Your streak</p>
          <p className={s.streakBig}>{c.streakMonths} mo</p>
          <p className={s.cardText}>
            {c.streakMonths} months consistent — nicely done. That&rsquo;s how
            vitamin D works: steady wins.
          </p>
          <div className={s.streakDots} aria-hidden>
            {streakDots.map((full, i) => (
              <span
                key={i}
                className={`${s.streakDot} ${full ? s.streakDotFull : ""}`}
              />
            ))}
          </div>
        </Reveal>

        {/* Current plan */}
        <Reveal className={s.card} delay={120}>
          <p className={s.cardLabel}>Current plan</p>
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
                <span className={s.cardMono}>{formatGBP(c.price)}</span> / month
                · billed {c.nextBill}
              </p>
            </div>
          </div>
          <div className={s.btnRow}>
            <Link href="/my-vitzou/subscription" className={`${s.btnSm}`}>
              Manage subscription
            </Link>
          </div>
        </Reveal>

        {/* Protocol reminder */}
        <Reveal className={`${s.card} ${s.cardDeep}`} delay={60}>
          <p className={s.cardLabel}>Your protocol</p>
          <p className={s.cardTitle}>2 sprays daily</p>
          <p className={s.cardText}>
            Inner cheek, hold for 30 seconds, ideally with a meal that has some
            fat. Same time each day makes it stick.
          </p>
          <div className={s.btnRow}>
            <Link href="/my-vitzou/protocol" className={s.btnSm}>
              View protocol
            </Link>
          </div>
        </Reveal>

        {/* Own the winter nudge */}
        <Reveal className={`${s.card}`} delay={120}>
          <p className={s.cardLabel}>Stock up</p>
          <p className={s.cardTitle}>Own the winter</p>
          <p className={s.cardText}>
            You&rsquo;ve had {c.bottlesReceived} bottles so far. Add a spare to
            your next order so you never run dry on a dark January morning.
          </p>
          <div className={s.btnRow}>
            <Link
              href="/product/vitzou-liposomal-d3-k2"
              className={`${s.btnSm} ${s.btnSmHoney}`}
            >
              Add a bottle
            </Link>
            <Link href="/shop" className={`${s.btnSm} ${s.btnGhost}`}>
              Browse shop
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
