/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */

/** Crypto-random reference code, no ambiguous characters. e.g. VTZ-7K9PQR2M */
export function generateReference(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const buf = new Uint8Array(8);
  crypto.getRandomValues(buf);
  let code = "";
  for (let i = 0; i < 8; i++) code += alphabet[buf[i] % alphabet.length];
  return `VTZ-${code}`;
}

export const AGREE_COOKIE = "cxllab_pitch_agreed";

export type AgreementInput = {
  name: string;
  email: string;
  company: string;
  signatureDataUrl: string;
  agreedTerms: boolean;
  agreedAuthorized: boolean;
};

export type ValidationResult = { ok: true } | { ok: false; error: string };

export function validateAgreement(input: AgreementInput): ValidationResult {
  if (!input.name || input.name.trim().length < 2)
    return { ok: false, error: "Please enter your full name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email))
    return { ok: false, error: "Please enter a valid email address." };
  if (!input.signatureDataUrl.startsWith("data:image/png"))
    return { ok: false, error: "A signature is required." };
  if (!input.agreedTerms)
    return { ok: false, error: "You must accept the terms to continue." };
  return { ok: true };
}

export function escapeHtml(s: string): string {
  return s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );
}
