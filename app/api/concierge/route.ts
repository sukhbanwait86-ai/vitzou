/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import {
  anthropic,
  isAnthropicConfigured,
  CONCIERGE_MODEL,
} from "@/lib/anthropic";
import { CONCIERGE_SYSTEM } from "@/lib/concierge";

export const runtime = "nodejs";

type Role = "user" | "assistant";
interface IncomingMessage {
  role: Role;
  content: string;
}

const FALLBACK_MESSAGE =
  "The concierge needs an Anthropic API key to go live — add ANTHROPIC_API_KEY in Netlify. In the meantime: two sprays a day delivers 2000 IU D3 + 75µg K2. Ask the team at hello@vitzou.com.";

/** Stream an arbitrary string back as a plain-text body. */
function streamText(text: string): Response {
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(text));
      controller.close();
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

/** Keep only well-formed user/assistant turns. */
function sanitise(raw: unknown): IncomingMessage[] {
  if (!Array.isArray(raw)) return [];
  const cleaned: IncomingMessage[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const { role, content } = item as Record<string, unknown>;
    if (role !== "user" && role !== "assistant") continue;
    if (typeof content !== "string" || content.trim().length === 0) continue;
    cleaned.push({ role, content });
  }
  return cleaned;
}

export async function POST(req: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return streamText("Sorry — I couldn't read that. Try again?");
  }

  const messagesRaw = (body as { messages?: unknown } | null)?.messages;
  // Per-request guard: only ever forward the last 12 turns.
  const messages = sanitise(messagesRaw).slice(-12);

  if (messages.length === 0) {
    return streamText("What would you like to know about Vitzou?");
  }

  if (!isAnthropicConfigured || !anthropic) {
    return streamText(FALLBACK_MESSAGE);
  }

  const client = anthropic;
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const encoder = new TextEncoder();
      try {
        const claude = client.messages.stream({
          model: CONCIERGE_MODEL,
          max_tokens: 1024,
          system: CONCIERGE_SYSTEM,
          messages,
        });

        claude.on("text", (delta: string) => {
          controller.enqueue(encoder.encode(delta));
        });

        await claude.finalMessage();
        controller.close();
      } catch {
        controller.enqueue(
          encoder.encode(
            "Sorry — something went wrong reaching the concierge. Try again, or email hello@vitzou.com.",
          ),
        );
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
