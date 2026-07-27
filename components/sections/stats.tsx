"use client";

import {
  Car,
  Award,
  Building2,
  Clock,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { StatContent } from "@/lib/content";

const ICONS: Record<string, LucideIcon> = {
  Car,
  Award,
  Building2,
  Clock,
  ShieldCheck,
  Users,
};

// Real values render immediately, in the server HTML — no count-up-from-zero,
// so crawlers and users with no/slow JS never see "0" before a client-side
// animation kicks in.
function StatItem({ stat }: { stat: StatContent }) {
  const Icon = ICONS[stat.icon] ?? Car;
  return (
    <div className="flex flex-col items-center text-center">
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gold/15 text-ink">
        <Icon className="h-7 w-7" />
      </span>
      <span className="font-heading text-4xl font-extrabold text-ink sm:text-5xl">
        {stat.value.toLocaleString("uk-UA")}
        <span className="text-gold-dark">{stat.suffix}</span>
      </span>
      <span className="mt-2 text-base font-medium uppercase tracking-wide text-ink">
        {stat.label}
      </span>
    </div>
  );
}

export function StatsSection({ items }: { items: StatContent[] }) {
  return (
    <section className="bg-navy-dark py-16">
      <div className="absolute inset-x-0 bg-shield-grid" />
      <div className="container-x grid grid-cols-2 gap-8 lg:grid-cols-4">
        {items.map((stat, i) => (
          <StatItem key={i} stat={stat} />
        ))}
      </div>
    </section>
  );
}
