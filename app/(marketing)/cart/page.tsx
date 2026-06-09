/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/cart";
import { formatGBP } from "@/lib/products";
import styles from "@/components/commerce/commerce.module.css";

const VOUCHER_CODE = "VITZOU10";
const VOUCHER_RATE = 0.1;

export default function CartPage() {
  const cart = useCart();
  const [codeInput, setCodeInput] = useState("");
  const [applied, setApplied] = useState(false);
  const [error, setError] = useState("");

  const discount = applied ? cart.subtotal * VOUCHER_RATE : 0;
  const total = cart.subtotal - discount + cart.shipping;

  const applyVoucher = () => {
    if (codeInput.trim().toUpperCase() === VOUCHER_CODE) {
      setApplied(true);
      setError("");
    } else {
      setApplied(false);
      setError("That code isn't valid. Try VITZOU10.");
    }
  };

  if (cart.lines.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div className={styles.successWrap}>
            <span className="eyebrow">Your cart</span>
            <h1 className="display-m" style={{ marginTop: 12 }}>
              Your cart is empty
            </h1>
            <p className="body-l" style={{ margin: "16px 0 28px" }}>
              Nothing here yet. Find the protocol that fits your daylight.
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
        <div className={styles.pageHead}>
          <span className="eyebrow">Your cart</span>
          <h1 className="display-m">Review your order</h1>
        </div>

        <div className={styles.cartLayout}>
          <div className={styles.cartTable}>
            {cart.lines.map((line) => (
              <div
                key={`${line.slug}:${line.purchase}`}
                className={styles.cartRow}
              >
                <div className={styles.cartRowImg}>
                  <Image
                    src={line.image}
                    alt={line.name}
                    width={84}
                    height={84}
                  />
                </div>
                <div className={styles.cartRowInfo}>
                  <Link
                    href={`/product/${line.slug}`}
                    className={`${styles.cartRowName} link-underline`}
                  >
                    {line.name}
                  </Link>
                  <span className={styles.cartRowMeta}>
                    {line.purchase === "subscription"
                      ? "Subscribe & save · delivered monthly"
                      : "One-time purchase"}
                  </span>
                  <div className={styles.cartRowControls}>
                    <div
                      className={styles.lineStepper}
                      role="group"
                      aria-label={`Quantity for ${line.name}`}
                    >
                      <button
                        type="button"
                        className={styles.lineStepBtn}
                        onClick={() =>
                          cart.setQty(line.slug, line.purchase, line.qty - 1)
                        }
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className={styles.lineQty}>{line.qty}</span>
                      <button
                        type="button"
                        className={styles.lineStepBtn}
                        onClick={() =>
                          cart.setQty(line.slug, line.purchase, line.qty + 1)
                        }
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className={styles.removeBtn}
                      onClick={() => cart.remove(line.slug, line.purchase)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className={styles.cartRowRight}>
                  <span className={styles.cartRowPrice}>
                    {formatGBP(line.unitPrice * line.qty)}
                  </span>
                  <span className={styles.cartRowMeta}>
                    <span className="mono">{formatGBP(line.unitPrice)}</span>{" "}
                    each
                  </span>
                </div>
              </div>
            ))}
          </div>

          <aside className={styles.aside}>
            <h2 className={`${styles.asideTitle} heading`}>Order summary</h2>

            <div className={styles.voucher}>
              {applied ? (
                <div className={styles.voucherApplied}>
                  <span className={styles.voucherTag}>
                    ✓ {VOUCHER_CODE} applied
                  </span>
                  <button
                    type="button"
                    className={styles.removeBtn}
                    onClick={() => {
                      setApplied(false);
                      setCodeInput("");
                    }}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <>
                  <div className={styles.voucherRow}>
                    <div className="field">
                      <input
                        id="voucher"
                        placeholder=" "
                        value={codeInput}
                        onChange={(e) => setCodeInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            applyVoucher();
                          }
                        }}
                      />
                      <label htmlFor="voucher">Voucher code</label>
                    </div>
                    <button
                      type="button"
                      className={`btn btn--secondary ${styles.voucherApply}`}
                      onClick={applyVoucher}
                    >
                      Apply
                    </button>
                  </div>
                  {error && <p className={styles.voucherError}>{error}</p>}
                </>
              )}
            </div>

            <div className={styles.summaryRows}>
              <div className={styles.sumRow}>
                <span>Subtotal</span>
                <span>{formatGBP(cart.subtotal)}</span>
              </div>
              {applied && (
                <div className={styles.sumRow}>
                  <span>Discount (10%)</span>
                  <span className={styles.free}>−{formatGBP(discount)}</span>
                </div>
              )}
              <div className={styles.sumRow}>
                <span>Shipping</span>
                {cart.shipping === 0 ? (
                  <span className={styles.free}>Free</span>
                ) : (
                  <span>{formatGBP(cart.shipping)}</span>
                )}
              </div>
              <div className={`${styles.sumRow} ${styles.sumTotal}`}>
                <span>Total</span>
                <span>{formatGBP(total)}</span>
              </div>
            </div>

            <Link
              href="/cart/checkout"
              className={`btn btn--primary ${styles.asideCta}`}
            >
              Continue to checkout
            </Link>
            <p className={styles.asideHint}>
              Free UK delivery over{" "}
              <span className="mono">{formatGBP(30)}</span> · cancel
              subscriptions anytime
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
