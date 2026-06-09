/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this app (a stray lockfile lives one dir up).
  outputFileTracingRoot: path.join(__dirname),
  // Type-checking is the deploy gate; lint runs separately via `npm run lint`.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
