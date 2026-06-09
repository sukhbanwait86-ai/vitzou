/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/products";
import { ARTICLES } from "@/lib/learn";

const BASE = "https://www.vitzou.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/shop",
    "/about",
    "/why",
    "/faq",
    "/contact",
    "/learn",
    "/quiz",
    "/privacy",
    "/terms",
    "/returns",
  ];
  return [
    ...staticPaths.map((p) => ({ url: `${BASE}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...PRODUCTS.map((p) => ({ url: `${BASE}/product/${p.slug}`, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...ARTICLES.map((a) => ({ url: `${BASE}/learn/${a.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
