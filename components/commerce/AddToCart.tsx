/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import { useState } from "react";
import { useCart, type Purchase } from "@/lib/cart";
import {
  getProduct,
  formatGBP,
  FREE_SHIPPING_THRESHOLD,
} from "@/lib/products";
import styles from "./commerce.module.css";

export function AddToCart({ slug }: { slug: string }) {
  const cart = useCart();
  const product = getProduct(slug);
  const [purchase, setPurchase] = useState<Purchase>("subscription");
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const unitPrice =
    purchase === "subscription"
      ? product.priceSubscription
      : product.priceOnce;
  const saving = product.priceOnce - product.priceSubscription;

  const handleAdd = () => {
    cart.add(
      {
        slug: product.slug,
        name: product.name,
        image: product.image,
        unitPrice,
        purchase,
      },
      qty,
    );
  };

  return (
    <div className={styles.purchase}>
      <div
        className={styles.optionGroup}
        role="radiogroup"
        aria-label="Purchase option"
      >
        <button
          type="button"
          role="radio"
          aria-checked={purchase === "subscription"}
          onClick={() => setPurchase("subscription")}
          className={`${styles.option} ${
            purchase === "subscription" ? styles.optionActive : ""
          }`}
        >
          <span className={styles.optionTop}>
            <span className={styles.optionLabel}>Subscribe &amp; save</span>
            <span className={styles.radio} aria-hidden="true" />
          </span>
          <span className={`${styles.optionPrice} mono`}>
            {formatGBP(product.priceSubscription)}
          </span>
          <span className={styles.optionSave}>
            Save {formatGBP(saving)} / delivery
          </span>
          <span className={styles.optionNote}>
            Delivered monthly. Pause or cancel anytime.
          </span>
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={purchase === "once"}
          onClick={() => setPurchase("once")}
          className={`${styles.option} ${
            purchase === "once" ? styles.optionActive : ""
          }`}
        >
          <span className={styles.optionTop}>
            <span className={styles.optionLabel}>One-time</span>
            <span className={styles.radio} aria-hidden="true" />
          </span>
          <span className={`${styles.optionPrice} mono`}>
            {formatGBP(product.priceOnce)}
          </span>
          <span className={styles.optionNote}>
            A single {product.supply.toLowerCase()}. No commitment.
          </span>
        </button>
      </div>

      <div className={styles.qtyRow}>
        <span className={styles.qtyLabel}>Quantity</span>
        <div
          className={styles.stepper}
          role="group"
          aria-label="Quantity stepper"
        >
          <button
            type="button"
            className={styles.stepBtn}
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={qty <= 1}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className={styles.stepValue} aria-live="polite">
            {qty}
          </span>
          <button
            type="button"
            className={styles.stepBtn}
            onClick={() => setQty((q) => Math.min(12, q + 1))}
            disabled={qty >= 12}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      <button
        type="button"
        className={`btn btn--primary ${styles.addBtn}`}
        onClick={handleAdd}
        disabled={!product.inStock}
      >
        {product.inStock ? "Add to cart" : "Out of stock"}
        {product.inStock && (
          <span className="mono"> · {formatGBP(unitPrice * qty)}</span>
        )}
      </button>

      <p className={styles.shipNote}>
        <strong>Free UK delivery</strong> on orders over{" "}
        <span className="mono">{formatGBP(FREE_SHIPPING_THRESHOLD)}</span>.
      </p>
    </div>
  );
}

export default AddToCart;
