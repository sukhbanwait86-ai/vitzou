/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/cart";
import {
  formatGBP,
  FREE_SHIPPING_THRESHOLD,
} from "@/lib/products";
import styles from "./commerce.module.css";

export function CartDrawer() {
  const cart = useCart();
  const { drawerOpen, closeDrawer } = cart;
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Esc to close + lock body scroll while open.
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Move focus into the drawer for keyboard users.
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [drawerOpen, closeDrawer]);

  // Simple focus-trap: keep Tab within the drawer.
  const onKeyDownTrap = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !drawerRef.current) return;
    const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cart.subtotal);
  const progress = Math.min(
    100,
    (cart.subtotal / FREE_SHIPPING_THRESHOLD) * 100,
  );

  return (
    <>
      <div
        className={`${styles.overlay} ${drawerOpen ? styles.overlayOpen : ""}`}
        onClick={closeDrawer}
        aria-hidden="true"
        style={{ pointerEvents: drawerOpen ? "auto" : "none" }}
      />
      <div
        ref={drawerRef}
        className={`${styles.drawer} ${drawerOpen ? styles.drawerOpen : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        aria-hidden={!drawerOpen}
        onKeyDown={onKeyDownTrap}
        inert={!drawerOpen}
      >
        <div className={styles.drawerHead}>
          <div className={styles.drawerTitle}>
            <span className="heading">Your cart</span>
            <span className={styles.drawerCount}>
              ({cart.count} {cart.count === 1 ? "item" : "items"})
            </span>
          </div>
          <button
            ref={closeRef}
            type="button"
            className={styles.closeBtn}
            onClick={closeDrawer}
            aria-label="Close cart"
          >
            ×
          </button>
        </div>

        <div className={styles.drawerBody}>
          {cart.lines.length === 0 ? (
            <div className={styles.empty}>
              <p className="heading">Your cart is empty</p>
              <p className={styles.emptyText}>
                Two daily sprays. One UK-made bottle. Let&apos;s find your
                protocol.
              </p>
              <Link
                href="/shop"
                className="btn btn--primary"
                onClick={closeDrawer}
              >
                Shop Vitzou
              </Link>
            </div>
          ) : (
            <ul className={styles.lines}>
              {cart.lines.map((line) => (
                <li
                  key={`${line.slug}:${line.purchase}`}
                  className={styles.line}
                >
                  <div className={styles.lineImg}>
                    <Image
                      src={line.image}
                      alt={line.name}
                      width={64}
                      height={64}
                    />
                  </div>
                  <div className={styles.lineMain}>
                    <div className={styles.lineTop}>
                      <span className={styles.lineName}>{line.name}</span>
                      <span className={`${styles.linePrice} mono`}>
                        {formatGBP(line.unitPrice * line.qty)}
                      </span>
                    </div>
                    <span className={styles.linePurchase}>
                      {line.purchase === "subscription"
                        ? "Subscribe & save"
                        : "One-time"}
                    </span>
                    <div className={styles.lineBottom}>
                      <div
                        className={styles.lineStepper}
                        role="group"
                        aria-label={`Quantity for ${line.name}`}
                      >
                        <button
                          type="button"
                          className={styles.lineStepBtn}
                          onClick={() =>
                            cart.setQty(
                              line.slug,
                              line.purchase,
                              line.qty - 1,
                            )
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
                            cart.setQty(
                              line.slug,
                              line.purchase,
                              line.qty + 1,
                            )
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
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.lines.length > 0 && (
          <div className={styles.drawerFoot}>
            <p className={styles.progressNote}>
              {remaining > 0 ? (
                <>
                  You&apos;re{" "}
                  <span className="mono">{formatGBP(remaining)}</span> away from
                  free UK delivery.
                </>
              ) : (
                <>You&apos;ve unlocked free UK delivery.</>
              )}
            </p>
            <div
              className={styles.progressTrack}
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
            >
              <div
                className={styles.progressFill}
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className={styles.summaryRows} style={{ marginTop: 16 }}>
              <div className={styles.sumRow}>
                <span>Subtotal</span>
                <span>{formatGBP(cart.subtotal)}</span>
              </div>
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
                <span>{formatGBP(cart.total)}</span>
              </div>
            </div>

            <div className={styles.drawerBtns}>
              <Link
                href="/cart"
                className="btn btn--secondary"
                onClick={closeDrawer}
              >
                View cart
              </Link>
              <Link
                href="/cart/checkout"
                className="btn btn--primary"
                onClick={closeDrawer}
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default CartDrawer;
