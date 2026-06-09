/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import Anthropic from "@anthropic-ai/sdk";

const apiKey = process.env.ANTHROPIC_API_KEY;

export const anthropic = apiKey ? new Anthropic({ apiKey }) : null;
export const isAnthropicConfigured = Boolean(apiKey);

/** Customer-facing concierge model. */
export const CONCIERGE_MODEL = "claude-sonnet-4-6";
