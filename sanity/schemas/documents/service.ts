import { defineType, defineField } from "sanity";
import { CaseIcon } from "@sanity/icons";

/** A security service shown in the "Послуги" grid and on its own detail page. */
export const service = defineType({
  name: "service",
  title: "Послуга",
  type: "document",
  icon: CaseIcon,
  fields: [
    defineField({
      name: "title",
      title: "Назва",
      type: "localeString",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "URL (slug)",
      type: "slug",
      description: "Шлях сторінки, напр. pultova-oxorona",
      options: { source: "title.uk", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "description",
      title: "Опис",
      type: "localePortableText",
      description:
        "Форматований текст: абзаци, підзаголовки, списки, жирний/курсив.",
    }),
    defineField({
      name: "tagline",
      title: "Коротка вигода (для картки на головній)",
      type: "localeString",
      description:
        "Один короткий рядок з вигодою для клієнта — показується в компактній сітці послуг на головній сторінці замість повного опису.",
    }),
    defineField({
      name: "icon",
      title: "Іконка (lucide)",
      type: "string",
      description: "Назва іконки lucide-react, напр. MonitorCheck",
    }),
    defineField({
      name: "image",
      title: "Фото / зображення",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "tiktokVideos",
      title: "TikTok відео",
      type: "array",
      of: [{ type: "url" }],
      description:
        "Посилання на TikTok-відео (напр. https://vt.tiktok.com/XXXXXXX/) — показуються в кінці опису послуги.",
    }),
    defineField({
      name: "inGrid",
      title: "Показувати в сітці послуг",
      type: "boolean",
      description:
        "Увімкнено — послуга у головній сітці «Послуги». Вимкнено — лише окрема сторінка.",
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
    select: { title: "title.uk", subtitle: "slug.current", media: "image" },
  },
});
