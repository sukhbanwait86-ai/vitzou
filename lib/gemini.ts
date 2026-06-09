/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GOOGLE_GEMINI_API_KEY;
const client = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export const isGeminiConfigured = Boolean(apiKey);

/** Backend AI (social drafts, research, news summaries) — free-tier Flash. */
export function geminiModel() {
  if (!client) return null;
  return client.getGenerativeModel({ model: "gemini-1.5-flash" });
}
