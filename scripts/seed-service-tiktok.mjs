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

const TIKTOK_VIDEOS = {
  "service-video": ["https://vt.tiktok.com/ZS41g4y2X/"],
  "service-ajax": ["https://vt.tiktok.com/ZS41paQg7/", "https://vt.tiktok.com/ZS41sLMq9/"],
  "service-grupy": ["https://vt.tiktok.com/ZS41p6Vaq/", "https://vt.tiktok.com/ZS41svFLR/"],
  "service-fizychna": ["https://vt.tiktok.com/ZS41pwp26/"],
  "service-pult": ["https://vt.tiktok.com/ZS41G33SY/"],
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
