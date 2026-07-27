/**
 * Marketing audit (batch 2026-07): seed the new "Гарантії" homepage section
 * (heroSection sibling singleton `guaranteesSection`) with 4 starter cards:
 * MVS license, own 24/7 monitoring desk, GPS crew tracking, operator QA.
 *
 * Run from project root (TLS bypass for the local MITM proxy):
 *   NODE_TLS_REJECT_UNAUTHORIZED=0 node --env-file=.env.local scripts/seed-guarantees.mjs
 *
 * Idempotent: safe to run more than once (createOrReplace on a fixed _id).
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
const T = (uk, ru) => ({ _type: "localeText", uk, ru: ru ?? uk });
const key = (i) => `item${i}`;

const ITEMS = [
  {
    icon: "ShieldCheck",
    titleUk: "Ліцензія МВС України",
    titleRu: "Лицензия МВД Украины",
    descUk: "Офіційна ліцензія на охоронну діяльність — працюємо легально та під контролем держави.",
    descRu: "Официальная лицензия на охранную деятельность — работаем легально и под контролем государства.",
  },
  {
    icon: "Radio",
    titleUk: "Власний цілодобовий пульт моніторингу",
    titleRu: "Собственный круглосуточный пульт мониторинга",
    descUk: "Пульт охорони працює 24/7 і миттєво реагує на будь-який сигнал тривоги.",
    descRu: "Пульт охраны работает 24/7 и мгновенно реагирует на любой сигнал тревоги.",
  },
  {
    icon: "MapPin",
    titleUk: "GPS-контроль екіпажів",
    titleRu: "GPS-контроль экипажей",
    descUk: "Місцезнаходження кожної мобільної групи відстежується в реальному часі.",
    descRu: "Местоположение каждой мобильной группы отслеживается в реальном времени.",
  },
  {
    icon: "BadgeCheck",
    titleUk: "Контроль якості роботи операторів",
    titleRu: "Контроль качества работы операторов",
    descUk:
      "Регулярні перевірки та аудит роботи диспетчерів і охоронців для стабільно високого рівня сервісу.",
    descRu:
      "Регулярные проверки и аудит работы диспетчеров и охранников для стабильно высокого уровня сервиса.",
  },
];

async function run() {
  console.log(`\nSeeding guaranteesSection → project ${projectId}/${dataset}\n`);
  await client
    .transaction()
    .createOrReplace({
      _id: "guaranteesSection",
      _type: "guaranteesSection",
      title: L("Наші гарантії", "Наши гарантии"),
      items: ITEMS.map((it, i) => ({
        _type: "guaranteeItem",
        _key: key(i),
        icon: it.icon,
        title: L(it.titleUk, it.titleRu),
        description: T(it.descUk, it.descRu),
      })),
    })
    .commit();
  console.log("✓ Done.\n");
}

run().catch((err) => {
  console.error("\n✗ Failed:", err.message);
  process.exit(1);
});
