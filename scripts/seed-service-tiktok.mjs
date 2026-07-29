/**
 * Marketing audit (batch 2026-07): add TikTok video URLs to the `tiktokVideos`
 * array on 5 service documents. Only patches that field; everything else
 * (title/description/tagline/image/order) stays untouched.
 *
 * Run from project root (TLS bypass for the local MITM proxy):
 *   NODE_TLS_REJECT_UNAUTHORIZED=0 node --env-file=.env.local scripts/seed-service-tiktok.mjs
 *
 * Idempotent: safe to run more than once (replaces the array each time).
 */
import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_TOKEN;

if (!projectId || !dataset || !token) {
  console.error("Missing env (NEXT_PUBLIC_SANITY_PROJECT_ID / _DATASET / SANITY_API_TOKEN).");
  process.exit(1);
}

const client = createClient({ projectId, dataset, token, apiVersion: "2024-01-01", useCdn: false });

// Canonical tiktok.com/@user/video/ID URLs — resolved from the original
// vt.tiktok.com short links via redirect-follow, since embed.js sometimes
// fails to resolve short links inside the blockquote `cite` attribute.
const TIKTOK_VIDEOS = {
  "service-video": ["https://www.tiktok.com/@guard.dnipro/video/7648971570811096328"],
  "service-ajax": [
    "https://www.tiktok.com/@guard.dnipro/video/7638551988250103047",
    "https://www.tiktok.com/@guard.dnipro/video/7517613727353556229",
  ],
  "service-grupy": [
    "https://www.tiktok.com/@guard.dnipro/video/7635951494369529095",
    "https://www.tiktok.com/@guard.dnipro/video/7519394946411941126",
  ],
  "service-fizychna": ["https://www.tiktok.com/@guard.dnipro/video/7515346463841439032"],
  "service-pult": ["https://www.tiktok.com/@guard.dnipro/video/7428620181464780038"],
};

async function run() {
  console.log(`\nSeeding service TikTok videos → project ${projectId}/${dataset}\n`);
  let tx = client.transaction();
  for (const [id, tiktokVideos] of Object.entries(TIKTOK_VIDEOS)) {
    tx = tx.patch(id, (p) => p.set({ tiktokVideos }));
  }
  await tx.commit();
  console.log(`✓ Done (${Object.keys(TIKTOK_VIDEOS).length} services).\n`);
}

run().catch((err) => {
  console.error("\n✗ Failed:", err.message);
  process.exit(1);
});
