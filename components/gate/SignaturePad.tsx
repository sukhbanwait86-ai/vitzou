/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import { useRef, useEffect, useCallback } from "react";
import SignaturePad from "signature_pad";
import styles from "./gate.module.css";

export function SignaturePadComponent({
  onChange,
}: {
  onChange: (dataUrl: string | null) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const padRef = useRef<SignaturePad | null>(null);

  // High-DPI aware resize that preserves the existing drawing.
  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    const pad = padRef.current;
    if (!canvas || !pad) return;
    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    const data = pad.toData();
    canvas.width = canvas.offsetWidth * ratio;
    canvas.height = canvas.offsetHeight * ratio;
    const ctx = canvas.getContext("2d");
    ctx?.scale(ratio, ratio);
    pad.clear();
    if (data.length) pad.fromData(data);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pad = new SignaturePad(canvas, {
      penColor: "#1A1815",
      backgroundColor: "#F6F2EA",
      minWidth: 0.8,
      maxWidth: 2.4,
    });
    padRef.current = pad;
    resize();

    const handleEnd = () =>
      onChange(pad.isEmpty() ? null : pad.toDataURL("image/png"));
    pad.addEventListener("endStroke", handleEnd);
    window.addEventListener("resize", resize);
    return () => {
      pad.removeEventListener("endStroke", handleEnd);
      window.removeEventListener("resize", resize);
      pad.off();
    };
  }, [onChange, resize]);

  return (
    <div className={styles.sigPad}>
      <canvas
        ref={canvasRef}
        className={styles.sigCanvas}
        aria-label="Sign here using your mouse or finger"
      />
      <button
        type="button"
        className={styles.sigClear}
        onClick={() => {
          padRef.current?.clear();
          onChange(null);
        }}
      >
        Clear signature
      </button>
    </div>
  );
}
