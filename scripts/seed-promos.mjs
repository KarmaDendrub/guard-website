/**
 * Migrate the "Акції" page from hardcoded content to the new `promo` document
 * type, and add the new "1 місяць тривожної кнопки в подарунок" offer.
 *
 * Run from project root (TLS bypass for the local MITM proxy):
 *   NODE_TLS_REJECT_UNAUTHORIZED=0 node --env-file=.env.local scripts/seed-promos.mjs
 *
 * Idempotent: createOrReplace on fixed _ids.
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

const PROMOS = [
  {
    _id: "promo-fizychna-trivozhna",
    icon: "Gift",
    badge: L("Подарунок", "Подарок"),
    title: L(
      "Замовте фізичну охорону — 1 місяць тривожної кнопки в подарунок",
      "Закажите физическую охрану — 1 месяц тревожной кнопки в подарок"
    ),
    text: T(
      "Укладіть договір на фізичну охорону та отримайте 1 місяць безкоштовного користування послугою «Тривожна кнопка». Додатковий рівень захисту для вашого об'єкта — без додаткових витрат.",
      "Заключите договор на физическую охрану и получите 1 месяц бесплатного пользования услугой «Тревожная кнопка». Дополнительный уровень защиты для вашего объекта — без дополнительных затрат."
    ),
    contactName: L(
      "Керівник департаменту фізичної охорони — Анатолій Іванович",
      "Руководитель департамента физической охраны — Анатолий Иванович"
    ),
    contactPhone: { display: "+38 (067) 611-21-02", tel: "+380676112102", viber: false },
    active: true,
    order: 0,
  },
  {
    _id: "promo-ajax-starter",
    icon: "Percent",
    badge: L("Хіт", "Хит"),
    title: L(
      "Стартовий набір AJAX + монтаж у Дніпрі — 14 999 грн замість 19 000 грн",
      "Стартовый набор AJAX + монтаж в Днепре — 14 999 грн вместо 19 000 грн"
    ),
    text: T(
      "Комплект бездротової сигналізації AJAX з монтажем у Дніпрі за спеціальною ціною при укладенні договору на пультову охорону.",
      "Комплект беспроводной сигнализации AJAX с монтажом в Днепре по специальной цене при заключении договора на пультовую охрану."
    ),
    active: true,
    order: 1,
  },
  {
    _id: "promo-video-signalizaciya",
    icon: "Tag",
    badge: L("Вигідно", "Выгодно"),
    title: L(
      "Знижка 20% на комплекс «Відео + Сигналізація»",
      "Скидка 20% на комплекс «Видео + Сигнализация»"
    ),
    text: T(
      "Замовляйте відеоспостереження разом з охоронною сигналізацією та економте на комплексному рішенні безпеки.",
      "Заказывайте видеонаблюдение вместе с охранной сигнализацией и экономьте на комплексном решении безопасности."
    ),
    active: true,
    order: 2,
  },
];

async function run() {
  console.log(`\nSeeding promo documents → project ${projectId}/${dataset}\n`);
  const tx = client.transaction();
  for (const p of PROMOS) {
    tx.createOrReplace({ _type: "promo", ...p });
  }
  await tx.commit();
  console.log(`✓ Done — ${PROMOS.length} promo(s) seeded.\n`);
}

run().catch((err) => {
  console.error("\n✗ Failed:", err.message);
  process.exit(1);
});
