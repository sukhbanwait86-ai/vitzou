/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import { Resend } from "resend";
import { escapeHtml } from "./agreement";

const apiKey = process.env.RESEND_API_KEY;
const resend = apiKey ? new Resend(apiKey) : null;

const WITNESS_EMAIL =
  process.env.CXLLAB_WITNESS_EMAIL || "sukh.banwait@panterex.com";
const FROM = process.env.CXLLAB_FROM_EMAIL || "CXLLAB LDN <pitch@cxllab.com>";

export type AgreementEmailInput = {
  reference: string;
  name: string;
  email: string;
  company: string;
  signatureDataUrl: string;
  ipAddress: string;
  userAgent: string;
  signedAt: string;
};

/**
 * Sends the signed-agreement record to the signer and CC's CXLLAB's witness
 * address. Never throws — a send failure must not block the signer (the DB
 * record, set elsewhere, is the legal artefact). Returns whether it sent.
 */
export async function sendAgreementEmail(
  input: AgreementEmailInput,
): Promise<{ sent: boolean; error?: string }> {
  if (!resend) {
    console.warn("[email] RESEND_API_KEY not set — skipping agreement email.");
    return { sent: false, error: "not_configured" };
  }

  const {
    reference,
    name,
    email,
    company,
    signatureDataUrl,
    ipAddress,
    userAgent,
    signedAt,
  } = input;
  const base64 = signatureDataUrl.split(",")[1] ?? "";

  const html = `
    <div style="font-family:-apple-system,system-ui,sans-serif;color:#1A1815;max-width:600px;margin:0 auto;">
      <h2 style="font-family:Georgia,serif;font-weight:400;">Confidentiality agreement signed</h2>
      <p>This email is the record of a signed confidentiality agreement between CXLLAB LDN and the individual named below, relating to the Vitzou pitch materials.</p>
      <table cellpadding="8" style="border-collapse:collapse;font-size:14px;">
        <tr><td><strong>Reference</strong></td><td>${escapeHtml(reference)}</td></tr>
        <tr><td><strong>Signed by</strong></td><td>${escapeHtml(name)}</td></tr>
        <tr><td><strong>Email</strong></td><td>${escapeHtml(email)}</td></tr>
        <tr><td><strong>Company / role</strong></td><td>${escapeHtml(company) || "—"}</td></tr>
        <tr><td><strong>Signed at</strong></td><td>${escapeHtml(signedAt)}</td></tr>
        <tr><td><strong>IP address</strong></td><td>${escapeHtml(ipAddress)}</td></tr>
        <tr><td><strong>Browser</strong></td><td>${escapeHtml(userAgent)}</td></tr>
      </table>
      <p>The signature is attached as a PNG. The full terms of the agreement are available on request.</p>
      <p style="color:#807A6F;font-size:12px;margin-top:24px;">CXLLAB LDN — confidential pitch material — ref. ${escapeHtml(reference)}</p>
    </div>`;

  try {
    const result = await resend.emails.send({
      from: FROM,
      to: [email],
      cc: [WITNESS_EMAIL],
      subject: `Confidentiality agreement signed — Vitzou pitch [${reference}]`,
      html,
      attachments: base64
        ? [{ filename: `signature-${reference}.png`, content: base64 }]
        : undefined,
    });
    if (result.error) {
      console.error("[email] Resend error", result.error);
      return { sent: false, error: String(result.error) };
    }
    return { sent: true };
  } catch (err) {
    console.error("[email] send threw", err);
    return { sent: false, error: String(err) };
  }
}
