/**
 * Marketing audit (batch 2026-07): append the "охоронні функції" numbered
 * list and "штат співробітників" bullet list to the end of the existing
 * Мобільні групи (service-grupy) description. Does not touch the image —
 * the current photo is one of the flagged baked-in-text ones and stays
 * untouched here; no new photos are added.
 *
 * Run from project root (TLS bypass for the local MITM proxy):
 *   NODE_TLS_REJECT_UNAUTHORIZED=0 node --env-file=.env.local scripts/add-grupy-content.mjs
 *
 * Idempotent: skips if the "Охоронні функції" heading is already present.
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

const FUNCTIONS = [
  "Швидке прибуття на об'єкти, що охороняються за сигналом «Тривога»",
  "Патрулювання об'єкта (групи об'єктів)",
  "Охорона об'єкта до прибуття відповідальної особи Замовника",
  "Тимчасове або постійне посилення охорони об'єкта",
  "Супровід Замовника або його представників",
  "Оперативне прибуття до автотранспорту (ДТП, технічна несправність, фізичне нездужання), що знаходиться під охороною послуги «Супутникове спостереження»",
  "Супровід осіб, що перевозять грошові, матеріальні цінності або цінні папери",
  "Охорона майна при виникненні позаштатних ситуацій: аварія, пожежа, підтоплення, злом",
];

const STAFF = [
  "Фізично підготовлені чоловіки, що постійно підтримують навички рукопашного бою",
  "Пройшли навчання в учбовому центрі Корпорації «ГУАРД»",
  "Не мають судимості",
  "У форменому обмундируванні, з дозволеними спеціальними засобами оборони",
];

function heading(key, text) {
  return {
    _key: key,
    _type: "block",
    style: "h3",
    markDefs: [],
    children: [{ _key: `${key}s`, _type: "span", marks: [], text }],
  };
}

function listBlock(key, text, listItem) {
  return {
    _key: key,
    _type: "block",
    style: "normal",
    listItem,
    level: 1,
    markDefs: [],
    children: [{ _key: `${key}s`, _type: "span", marks: [], text }],
  };
}

async function run() {
  const doc = await client.fetch('*[_id == "service-grupy"][0]{description}');
  if (!doc) {
    console.error("service-grupy not found.");
    process.exit(1);
  }
  const uk = doc.description?.uk ?? [];
  if (uk.some((b) => b.children?.some((c) => c.text?.includes("Охоронні функції")))) {
    console.log("• already present, skipping.");
    return;
  }

  let n = uk.length + 40; // start well past existing _key indices (u0..u30)
  const newBlocks = [
    heading(`g${n++}`, "Охоронні функції мобільних груп в цілодобовому режимі:"),
    ...FUNCTIONS.map((text) => listBlock(`g${n++}`, text, "number")),
    heading(`g${n++}`, "Штат співробітників мобільних груп:"),
    ...STAFF.map((text) => listBlock(`g${n++}`, text, "bullet")),
  ];

  await client
    .patch("service-grupy")
    .set({ "description.uk": [...uk, ...newBlocks] })
    .commit();
  console.log(`✓ Added ${newBlocks.length} blocks to service-grupy description.uk`);
}

run().catch((err) => {
  console.error("\n✗ Failed:", err.message);
  process.exit(1);
});
