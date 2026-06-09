/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import { NextResponse } from "next/server";
import { geminiModel, isGeminiConfigured } from "@/lib/gemini";

type Caption = { body: string; hashtags: string; schedule: string };

const SCHEDULE = [
  "Next Tuesday 9:00am",
  "Next Thursday 12:30pm",
  "Next Saturday 10:00am",
  "Following Monday 8:00am",
  "Following Wednesday 5:30pm",
];

/** On-brand fallback captions so the demo always works without an API key. */
function fallbackCaptions(topic: string): Caption[] {
  const t = topic || "vegan liposomal vitamin D3 + K2";
  const drafts: Omit<Caption, "schedule">[] = [
    {
      body: `Most vitamin D never makes it past digestion. Ours is liposomal — wrapped in tiny phospholipid bubbles and sprayed straight into the inner cheek. Built to absorb. (On ${t}.)`,
      hashtags: "#vitaminD #liposomal #veganwellness #madeintheUK #D3K2",
    },
    {
      body: `D3 helps you absorb calcium. K2 (MK-7) helps direct it to your bones rather than your arteries. That's why we never sell one without the other. ☀️🌿`,
      hashtags: "#D3K2 #bonehealth #vitaminK2 #plantbased #supplements",
    },
    {
      body: `UK winters are short on sunlight — and short on the vitamin D your body makes from it. A two-second spray with breakfast keeps your levels topped up through the dark months.`,
      hashtags: "#winterwellness #vitaminD #UKhealth #vegan #dailyhabit",
    },
    {
      body: `No horse pills. No alcohol. No animal-derived anything. Just algae-sourced D3, MK-7 K2, a gentle berry note and a spray pump. That's the whole bottle.`,
      hashtags: "#cleanlabel #veganfriendly #freefrom #liposomalspray #vitzou",
    },
    {
      body: `"First D3 where my levels actually came up." — the absorption story isn't marketing, it's the format. Liposomal + buccal delivery, formulated in the UK.`,
      hashtags: "#review #vitaminD #absorption #veganhealth #D3K2spray",
    },
  ];
  return drafts.map((d, i) => ({ ...d, schedule: SCHEDULE[i] }));
}

export async function POST(request: Request) {
  let topic = "";
  try {
    const body = await request.json();
    topic = String(body?.topic || "").slice(0, 280);
  } catch {
    /* empty body is fine */
  }

  const model = geminiModel();
  if (!isGeminiConfigured || !model) {
    return NextResponse.json({ source: "fallback", captions: fallbackCaptions(topic) });
  }

  const prompt = `You are the social media assistant for Vitzou, a UK vegan brand selling a liposomal vitamin D3 + K2 oral spray (algae-derived D3, MK-7 K2, made in the UK, free from alcohol/soy/dairy/sugar/fillers).
Write 4 short, on-brand Instagram captions about: "${topic || "the product in general"}".
Rules: British English; warm, confident, never hypey; no medical/therapeutic claims (no "cures", "treats", "prevents disease"); stick to permitted nutrition claims (absorption, contributes to normal bone/immune function). Each caption under 60 words.
Return ONLY valid JSON: an array of objects with keys "body" (the caption) and "hashtags" (a single space-separated string of 4-6 relevant hashtags). No markdown, no commentary.`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();
    const json = text.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
    const parsed = JSON.parse(json) as { body: string; hashtags: string }[];
    if (!Array.isArray(parsed) || parsed.length === 0) throw new Error("bad shape");
    const captions: Caption[] = parsed.slice(0, 5).map((c, i) => ({
      body: String(c.body || "").trim(),
      hashtags: String(c.hashtags || "").trim(),
      schedule: SCHEDULE[i] ?? SCHEDULE[SCHEDULE.length - 1],
    }));
    return NextResponse.json({ source: "ai", captions });
  } catch {
    return NextResponse.json({ source: "fallback", captions: fallbackCaptions(topic) });
  }
}
