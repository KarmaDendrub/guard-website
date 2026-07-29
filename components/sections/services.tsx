import Link from "next/link";
import { getTranslations } from "next-intl/server";
import {
  MonitorCheck,
  Wifi,
  Cable,
  UserCheck,
  Fence,
  ScanLine,
  Home,
  Smartphone,
  Cctv,
  Flame,
  Car,
  MessageSquare,
  Satellite,
  Wrench,
  Radio,
  Bell,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { currentLang, getServicesGridContent } from "@/lib/content";

const ICONS: Record<string, LucideIcon> = {
  MonitorCheck,
  Wifi,
  Cable,
  UserCheck,
  Fence,
  ScanLine,
  Home,
  Smartphone,
  Cctv,
  Flame,
  Car,
  MessageSquare,
  Satellite,
  Wrench,
  Radio,
  Bell,
};

// Compact homepage teaser: icon + name + one benefit line, not the full
// description. Shows the top 8 services by their Sanity `order` field —
// sales can reprioritize which ones surface here just by editing `order`
// (or toggling `inGrid`) in Studio, no redeploy needed.
const HOMEPAGE_LIMIT = 8;

export async function ServicesSection() {
  const t = await getTranslations("services");
  const lang = await currentLang();
  const services = (await getServicesGridContent(lang)).slice(0, HOMEPAGE_LIMIT);

  return (
    <section id="services" className="bg-navy-dark py-16 sm:py-24">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-2xl font-extrabold text-ink sm:text-3xl">
            {t("title")}
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gold" />
          <p className="mt-4 text-base text-ink/70">{t("subtitle")}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = ICONS[service.icon] ?? MonitorCheck;
            return (
              <Link
                key={service.key}
                href={service.href}
                className="group flex flex-col items-center rounded-2xl border border-black/10 bg-white p-6 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-gold/20 bg-white text-gold-dark shadow-sm">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="font-heading text-base font-bold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-ink/70">{service.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark transition-transform group-hover:translate-x-1">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
