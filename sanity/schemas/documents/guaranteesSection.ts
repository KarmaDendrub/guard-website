import { defineType, defineField } from "sanity";
import { CheckmarkCircleIcon } from "@sanity/icons";

const GUARANTEE_ICONS = ["ShieldCheck", "Radio", "MapPin", "BadgeCheck"];

/** Singleton: the homepage "Гарантії" strip — a fixed list of guarantee cards. */
export const guaranteesSection = defineType({
  name: "guaranteesSection",
  title: "Блок «Гарантії»",
  type: "document",
  icon: CheckmarkCircleIcon,
  fields: [
    defineField({
      name: "title",
      title: "Заголовок блоку",
      type: "localeString",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "items",
      title: "Гарантії",
      description: "Картки-гарантії, що показуються на головній сторінці.",
      type: "array",
      of: [
        {
          type: "object",
          name: "guaranteeItem",
          fields: [
            defineField({
              name: "icon",
              title: "Іконка",
              type: "string",
              options: { list: GUARANTEE_ICONS.map((v) => ({ title: v, value: v })) },
            }),
            defineField({
              name: "title",
              title: "Текст гарантії",
              type: "localeString",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "description",
              title: "Опис (необов'язково)",
              type: "localeText",
            }),
          ],
          preview: {
            select: { title: "title.uk" },
            prepare: ({ title }) => ({ title: title || "Гарантія" }),
          },
        },
      ],
      validation: (r) => r.min(1),
    }),
  ],
  preview: {
    select: { title: "title.uk" },
    prepare: ({ title }) => ({ title: title || "Блок «Гарантії»" }),
  },
});
