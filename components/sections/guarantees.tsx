import { ShieldCheck, Radio, MapPin, BadgeCheck, type LucideIcon } from "lucide-react";
import { currentLang, getGuaranteesContent } from "@/lib/content";

const ICONS: Record<string, LucideIcon> = {
  ShieldCheck,
  Radio,
  MapPin,
  BadgeCheck,
};

export async function GuaranteesSection() {
  const lang = await currentLang();
  const { title, items } = await getGuaranteesContent(lang);

  return (
    <section className="bg-navy-dark py-16 sm:py-24">
      <div className="container-x">
        <h2 className="text-center font-heading text-2xl font-extrabold text-ink sm:text-3xl">
          {title}
        </h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gold" />

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const Icon = ICONS[item.icon] ?? ShieldCheck;
            return (
              <div
                key={i}
                className="flex flex-col items-center rounded-2xl border border-black/10 bg-white p-6 text-center shadow-card"
              >
                <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-gold/20 bg-white text-gold-dark shadow-sm">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="font-heading text-base font-bold text-ink">{item.title}</h3>
                {item.description ? (
                  <p className="mt-2 text-sm text-ink/70">{item.description}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
