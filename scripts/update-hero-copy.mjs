/**
 * Marketing audit (batch 2026-07): update hero title/subtitle/CTA to a
 * benefit-led, speed-of-response framing (3–7 min) instead of a company
 * self-description. Only patches title/subtitle/cta — slides untouched.
 *
 * Run from project root (TLS bypass for the local MITM proxy):
 *   NODE_TLS_REJECT_UNAUTHORIZED=0 node --env-file=.env.local scripts/update-hero-copy.mjs
 *
 * Idempotent: safe to run more than once.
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

const L = (uk, ru) => ({ _type: "localeString", uk, ru: ru ?? uk });

async function run() {
  console.log(`\nUpdating heroSection copy → project ${projectId}/${dataset}\n`);
  await client
    .patch("heroSection")
    .set({
      title: L(
        "Тривога — і охорона вже за 3–7 хвилин на місці",
        "Тревога — и охрана уже через 3–7 минут на месте"
      ),
      subtitle: L(
        "Цілодобовий захист вашого дому чи бізнесу: 70 мобільних груп у Дніпрі готові виїхати щохвилини",
        "Круглосуточная защита вашего дома или бизнеса: 70 мобильных групп в Днепре готовы выехать ежеминутно"
      ),
      cta: L(
        "Залишити заявку — передзвонимо за 5 хв",
        "Оставить заявку — перезвоним за 5 мин"
      ),
    })
    .commit();
  console.log("✓ Done.\n");
}

run().catch((err) => {
  console.error("\n✗ Failed:", err.message);
  process.exit(1);
});
