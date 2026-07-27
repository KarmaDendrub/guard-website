/**
 * Marketing audit (batch 2026-07): add a short one-line "tagline" (benefit,
 * not the full description) to the services that surface in the new compact
 * homepage teaser grid — the top 8 by existing `order`. Only patches the new
 * `tagline` field; titles/descriptions/images/order are untouched.
 *
 * Run from project root (TLS bypass for the local MITM proxy):
 *   NODE_TLS_REJECT_UNAUTHORIZED=0 node --env-file=.env.local scripts/seed-service-taglines.mjs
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

const TAGLINES = {
  "service-pult": L(
    "Сигнал тривоги — миттєвий виїзд мобільної групи",
    "Сигнал тревоги — мгновенный выезд мобильной группы"
  ),
  "service-fizychna": L(
    "Досвідчені охоронці на вашому об'єкті цілодобово",
    "Опытные охранники на вашем объекте круглосуточно"
  ),
  "service-ajax": L(
    "Розумна сигналізація без проводів і штроблення стін",
    "Умная сигнализация без проводов и штробления стен"
  ),
  "service-provodna": L(
    "Надійне проводове рішення для будь-якого об'єкта",
    "Надёжное проводное решение для любого объекта"
  ),
  "service-klaviatura": L(
    "Керуйте охороною об'єкта одним дотиком",
    "Управляйте охраной объекта одним касанием"
  ),
  "service-pozhezhna": L(
    "Раннє виявлення задимлення рятує майно та життя",
    "Раннее обнаружение задымления спасает имущество и жизни"
  ),
  "service-video": L(
    "Онлайн-відео з об'єкта у вашому смартфоні",
    "Онлайн-видео с объекта в вашем смартфоне"
  ),
  "service-satelit": L(
    "GPS-контроль транспорту та цінних вантажів",
    "GPS-контроль транспорта и ценных грузов"
  ),
};

async function run() {
  console.log(`\nSeeding service taglines → project ${projectId}/${dataset}\n`);
  let tx = client.transaction();
  for (const [id, tagline] of Object.entries(TAGLINES)) {
    tx = tx.patch(id, (p) => p.set({ tagline }));
  }
  await tx.commit();
  console.log(`✓ Done (${Object.keys(TAGLINES).length} services).\n`);
}

run().catch((err) => {
  console.error("\n✗ Failed:", err.message);
  process.exit(1);
});
