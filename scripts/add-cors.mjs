/**
 * Allow the Studio (/studio) to authenticate from these origins.
 *   node --env-file=.env.local scripts/add-cors.mjs
 */
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const token = process.env.SANITY_API_TOKEN;
const base = `https://api.sanity.io/v2021-06-07/projects/${projectId}`;
const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

const ORIGINS = [
  "http://localhost:3000",
  "https://guard.ua",
  "https://www.guard.ua",
  "https://guard-website.vercel.app",
  "http://new.guard.ua",
  "https://new.guard.ua",
];

const existing = await fetch(`${base}/cors`, { headers }).then((r) => r.json());
if (!Array.isArray(existing)) {
  console.log("Could not list CORS (token may lack permission):", JSON.stringify(existing));
}
const have = new Set((Array.isArray(existing) ? existing : []).map((c) => c.origin));
console.log("existing origins:", [...have].join(", ") || "(none)");

for (const origin of ORIGINS) {
  if (have.has(origin)) {
    console.log("• already allowed:", origin);
    continue;
  }
  const res = await fetch(`${base}/cors`, {
    method: "POST",
    headers,
    body: JSON.stringify({ origin, allowCredentials: true }),
  });
  console.log(res.ok ? "✓ added:" : `✗ failed (${res.status}):`, origin);
}
