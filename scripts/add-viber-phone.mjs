/**
 * Marketing audit (batch 2026-07): append the Viber contact number to the
 * site-wide phones list (siteSettings singleton), shown in header/footer
 * with a Viber icon.
 *
 * Run from project root (TLS bypass for the local MITM proxy):
 *   NODE_TLS_REJECT_UNAUTHORIZED=0 node --env-file=.env.local scripts/add-viber-phone.mjs
 *
 * Idempotent: skips if a phone with this `tel` already exists.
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

const NEW_PHONE = { display: "+38 (063) 347-79-44", tel: "+380633477944", viber: true };

async function run() {
  const doc = await client.fetch('*[_type == "siteSettings"][0]{_id, phones}');
  if (!doc) {
    console.error("No siteSettings document found.");
    process.exit(1);
  }
  const phones = doc.phones ?? [];
  if (phones.some((p) => p.tel === NEW_PHONE.tel)) {
    console.log("• already present, skipping:", NEW_PHONE.tel);
    return;
  }
  const key = `k${phones.length}`;
  await client
    .patch(doc._id)
    .setIfMissing({ phones: [] })
    .append("phones", [{ _key: key, ...NEW_PHONE }])
    .commit();
  console.log("✓ added:", NEW_PHONE.display);
}

run().catch((err) => {
  console.error("\n✗ Failed:", err.message);
  process.exit(1);
});
