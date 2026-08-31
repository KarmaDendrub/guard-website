import { defineType, defineField } from "sanity";
import { TagIcon } from "@sanity/icons";

const PROMO_ICONS = [
  "Percent",
  "Tag",
  "Gift",
  "ShieldCheck",
  "Clock",
  "PhoneCall",
  "BadgePercent",
];

/** A promo/offer card shown on the "Акції" page. Anna manages these directly in Studio. */
export const promo = defineType({
  name: "promo",
  title: "Акція",
  type: "document",
  icon: TagIcon,
  fields: [
    defineField({
      name: "title",
      title: "Заголовок",
      type: "localeString",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "text",
      title: "Опис",
      type: "localeText",
    }),
    defineField({
      name: "badge",
      title: "Бейдж",
      description: 'Короткий ярлик у кутку картки, напр. «Хіт», «Подарунок», «Вигідно».',
      type: "localeString",
    }),
    defineField({
      name: "icon",
      title: "Іконка",
      type: "string",
      options: { list: PROMO_ICONS.map((v) => ({ title: v, value: v })) },
      initialValue: "Tag",
    }),
    defineField({
      name: "contactName",
      title: "Контактна особа / посада",
      description: 'Напр. «Керівник департаменту фізичної охорони, Анатолій Іванович».',
      type: "localeString",
    }),
    defineField({
      name: "contactPhone",
      title: "Контактний телефон",
      type: "phone",
    }),
    defineField({
      name: "active",
      title: "Показувати на сайті",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "order",
      title: "Порядок",
      type: "number",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "Порядок",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "title.uk", subtitle: "badge.uk", active: "active" },
    prepare: ({ title, subtitle, active }) => ({
      title: title || "Без назви",
      subtitle: [subtitle, active === false ? "(приховано)" : null]
        .filter(Boolean)
        .join(" · "),
    }),
  },
});
