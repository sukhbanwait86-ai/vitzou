/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import { useEffect, useRef, useState } from "react";
import s from "./portal.module.css";

type Props = {
  /** Next delivery date as shown elsewhere (mono). */
  nextDelivery: string;
  /** Show the cancel + retention flow (subscription page) or just pause/skip (overview). */
  variant?: "compact" | "full";
};

type Status = "active" | "paused";

/**
 * One-tap subscription controls — optimistic local state only (pitch mock).
 * Demonstrates the frictionless story: pause, resume, skip next, cancel-with-care.
 */
export function MySubscriptionControls({
  nextDelivery,
  variant = "compact",
}: Props) {
  const [status, setStatus] = useState<Status>("active");
  const [skipNext, setSkipNext] = useState(false);
  const [showRetention, setShowRetention] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const [toast, setToast] = useState<{ text: string; honey?: boolean } | null>(
    null,
  );
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function flash(text: string, honey = false) {
    setToast({ text, honey });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 3600);
  }

  function togglePause() {
    if (status === "active") {
      setStatus("paused");
      flash("Subscription paused. Resume any time — nothing is lost.", true);
    } else {
      setStatus("active");
      setCancelled(false);
      flash("Welcome back. Your subscription is active again.");
    }
  }

  function toggleSkip() {
    const next = !skipNext;
    setSkipNext(next);
    flash(
      next
        ? `Next delivery skipped. We'll resume after ${nextDelivery}.`
        : "Skip undone — your next delivery is back on.",
      next,
    );
  }

  function confirmCancel() {
    setShowRetention(false);
    setStatus("paused");
    setCancelled(true);
    flash("Subscription cancelled. No charge from here — come back whenever.");
  }

  const statusDotClass =
    cancelled || status === "paused"
      ? skipNext && !cancelled
        ? s.statusDotSkip
        : s.statusDotPaused
      : "";

  const statusLabel = cancelled
    ? "Cancelled"
    : status === "paused"
      ? "Paused"
      : skipNext
        ? "Active — next delivery skipped"
        : "Active";

  return (
    <div className={s.controls}>
      <div className={s.statusLine} aria-live="polite">
        <span className={`${s.statusDot} ${statusDotClass}`} aria-hidden />
        <span className={s.statusText}>{statusLabel}</span>
        {!cancelled && status === "active" && !skipNext && (
          <span className={s.statusMeta}>· renews {nextDelivery}</span>
        )}
      </div>

      {toast && (
        <p className={`${s.toast} ${toast.honey ? s.toastHoney : ""}`} role="status">
          <span className={s.toastIcon} aria-hidden>
            ✓
          </span>
          {toast.text}
        </p>
      )}

      {showRetention ? (
        <div className={s.retention} role="group" aria-label="Before you go">
          <p className={s.retentionTitle}>Before you go —</p>
          <p className={s.cardText}>
            How about we pause instead? Keep your 6-month streak and your price
            locked. No charge while paused, and you can resume in one tap.
          </p>
          <div className={s.btnRow}>
            <button
              type="button"
              className={`${s.btnSm} ${s.btnSmHoney}`}
              onClick={() => {
                setShowRetention(false);
                setStatus("paused");
                flash(
                  "Paused instead — smart move. Resume any time.",
                  true,
                );
              }}
            >
              Pause instead
            </button>
            <button
              type="button"
              className={`${s.btnSm} ${s.btnDanger}`}
              onClick={confirmCancel}
            >
              Cancel anyway
            </button>
            <button
              type="button"
              className={`${s.btnSm} ${s.btnGhost}`}
              onClick={() => setShowRetention(false)}
            >
              Never mind
            </button>
          </div>
        </div>
      ) : (
        <div className={s.btnRow}>
          <button
            type="button"
            className={`${s.btnSm} ${s.btnSmPrimary}`}
            onClick={togglePause}
            disabled={cancelled}
          >
            {status === "paused" ? "Resume" : "Pause"}
          </button>

          <button
            type="button"
            className={s.btnSm}
            onClick={toggleSkip}
            disabled={status === "paused" || cancelled}
          >
            {skipNext ? "Un-skip next" : "Skip next"}
          </button>

          {variant === "full" && !cancelled && (
            <button
              type="button"
              className={`${s.btnSm} ${s.btnDanger}`}
              onClick={() => setShowRetention(true)}
            >
              Cancel
            </button>
          )}

          {cancelled && (
            <button
              type="button"
              className={`${s.btnSm} ${s.btnSmHoney}`}
              onClick={togglePause}
            >
              Reactivate
            </button>
          )}
        </div>
      )}
    </div>
  );
}
