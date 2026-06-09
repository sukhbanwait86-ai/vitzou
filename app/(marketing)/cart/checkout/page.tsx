/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { formatGBP, FREE_SHIPPING_THRESHOLD } from "@/lib/products";
import styles from "@/components/commerce/commerce.module.css";

type Delivery = "standard" | "express";
type Pay = "card" | "paypal" | "apple" | "google";

const DELIVERY_OPTIONS: {
  id: Delivery;
  label: string;
  sub: string;
  price: number;
}[] = [
  {
    id: "standard",
    label: "Standard delivery",
    sub: "2–3 working days · Royal Mail Tracked 48",
    price: 0,
  },
  {
    id: "express",
    label: "Express delivery",
    sub: "Next working day if ordered before 2pm",
    price: 4.95,
  },
];

const PAY_OPTIONS: { id: Pay; name: string; glyph: string }[] = [
  { id: "card", name: "Card", glyph: "Stripe" },
  { id: "paypal", name: "PayPal", glyph: "PP" },
  { id: "apple", name: "Apple Pay", glyph: "Pay" },
  { id: "google", name: "Google Pay", glyph: "GPay" },
];

function genRef(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return `VTZ-${out}`;
}

export default function CheckoutPage() {
  const cart = useCart();
  const router = useRouter();
  const [delivery, setDelivery] = useState<Delivery>("standard");
  const [pay, setPay] = useState<Pay>("card");

  const deliveryFee =
    DELIVERY_OPTIONS.find((d) => d.id === delivery)?.price ?? 0;
  // Standard shipping is free over threshold; express always charged.
  const baseShipping = delivery === "standard" ? cart.shipping : deliveryFee;
  const total = cart.subtotal + baseShipping;

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = genRef();
    cart.clear();
    router.push(`/cart/checkout/success?ref=${ref}`);
  };

  if (cart.lines.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div className={styles.successWrap}>
            <span className="eyebrow">Checkout</span>
            <h1 className="display-m" style={{ marginTop: 12 }}>
              There&apos;s nothing to check out
            </h1>
            <p className="body-l" style={{ margin: "16px 0 28px" }}>
              Add a bottle to your cart and you&apos;ll fly through this.
            </p>
            <Link href="/shop" className="btn btn--primary">
              Shop Vitzou
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <Link href="/cart" className={`${styles.backLink} link-underline`}>
          ← Back to cart
        </Link>
        <div className={styles.pageHead}>
          <span className="eyebrow">Checkout</span>
          <h1 className="display-m">Almost yours</h1>
        </div>

        <form className={styles.checkoutLayout} onSubmit={placeOrder}>
          <div>
            {/* Shipping address */}
            <div className={styles.formBlock}>
              <h2 className={`${styles.formBlockTitle} heading`}>
                Shipping address
              </h2>
              <div className="field">
                <input id="fullName" placeholder=" " required autoComplete="name" />
                <label htmlFor="fullName">Full name</label>
              </div>
              <div className="field">
                <input
                  id="address1"
                  placeholder=" "
                  required
                  autoComplete="address-line1"
                />
                <label htmlFor="address1">Address</label>
              </div>
              <div className={`${styles.formGrid} ${styles.formGridTwo}`}>
                <div className="field">
                  <input
                    id="city"
                    placeholder=" "
                    required
                    autoComplete="address-level2"
                  />
                  <label htmlFor="city">Town / City</label>
                </div>
                <div className="field">
                  <input
                    id="postcode"
                    placeholder=" "
                    required
                    autoComplete="postal-code"
                    pattern="[A-Za-z]{1,2}\d[A-Za-z\d]?\s?\d[A-Za-z]{2}"
                  />
                  <label htmlFor="postcode">UK postcode</label>
                </div>
              </div>
              <p className={styles.helperNote}>
                We&apos;ll auto-complete your address from your postcode at the
                next step — format like <span className="mono">SW1A 1AA</span>.
              </p>
            </div>

            {/* Delivery */}
            <div className={styles.formBlock}>
              <h2 className={`${styles.formBlockTitle} heading`}>
                Delivery options
              </h2>
              <div
                className={styles.choices}
                role="radiogroup"
                aria-label="Delivery options"
              >
                {DELIVERY_OPTIONS.map((opt) => {
                  const active = delivery === opt.id;
                  const isFree =
                    opt.id === "standard" &&
                    cart.subtotal >= FREE_SHIPPING_THRESHOLD;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setDelivery(opt.id)}
                      className={`${styles.choice} ${
                        active ? styles.choiceActive : ""
                      }`}
                    >
                      <span className={styles.radio} aria-hidden="true" />
                      <span className={styles.choiceMain}>
                        <span className={styles.choiceLabel}>{opt.label}</span>
                        <span className={styles.choiceSub}>{opt.sub}</span>
                      </span>
                      <span className={styles.choicePrice}>
                        {isFree
                          ? "Free"
                          : opt.price === 0
                            ? formatGBP(2.95)
                            : formatGBP(opt.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Payment */}
            <div className={styles.formBlock}>
              <h2 className={`${styles.formBlockTitle} heading`}>Payment</h2>
              <div
                className={styles.payGrid}
                role="radiogroup"
                aria-label="Payment method"
              >
                {PAY_OPTIONS.map((opt) => {
                  const active = pay === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setPay(opt.id)}
                      className={`${styles.payOption} ${
                        active ? styles.payActive : ""
                      }`}
                    >
                      <span className={styles.payName}>{opt.name}</span>
                      <span className={styles.payGlyph}>{opt.glyph}</span>
                    </button>
                  );
                })}
              </div>
              <p className={styles.helperNote} style={{ marginTop: 16 }}>
                This is a pitch demo — no payment is taken and no card details
                are stored.
              </p>
            </div>
          </div>

          {/* Summary sidebar */}
          <aside className={styles.aside}>
            <h2 className={`${styles.asideTitle} heading`}>Your order</h2>
            <div className={styles.miniLines}>
              {cart.lines.map((line) => (
                <div
                  key={`${line.slug}:${line.purchase}`}
                  className={styles.miniLine}
                >
                  <div className={styles.miniImg}>
                    <Image
                      src={line.image}
                      alt={line.name}
                      width={48}
                      height={48}
                    />
                    <span className={styles.miniQty}>{line.qty}</span>
                  </div>
                  <div>
                    <div className={styles.miniName}>{line.name}</div>
                    <div className={styles.miniMeta}>
                      {line.purchase === "subscription"
                        ? "Subscribe & save"
                        : "One-time"}
                    </div>
                  </div>
                  <span className={styles.miniPrice}>
                    {formatGBP(line.unitPrice * line.qty)}
                  </span>
                </div>
              ))}
            </div>

            <div className={styles.summaryRows}>
              <div className={styles.sumRow}>
                <span>Subtotal</span>
                <span>{formatGBP(cart.subtotal)}</span>
              </div>
              <div className={styles.sumRow}>
                <span>Shipping</span>
                {baseShipping === 0 ? (
                  <span className={styles.free}>Free</span>
                ) : (
                  <span>{formatGBP(baseShipping)}</span>
                )}
              </div>
              <div className={`${styles.sumRow} ${styles.sumTotal}`}>
                <span>Total</span>
                <span>{formatGBP(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              className={`btn btn--primary ${styles.placeBtn}`}
            >
              Place order
            </button>
            <p className={styles.asideHint}>
              By placing your order you agree to our terms. Cancel
              subscriptions anytime.
            </p>
          </aside>
        </form>
      </div>
    </section>
  );
}
