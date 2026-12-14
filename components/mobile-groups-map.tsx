"use client";

import { useEffect, useRef, useState } from "react";
import { Car, Clock, ShieldCheck, Timer } from "lucide-react";
import "leaflet/dist/leaflet.css";

type Point = { id: number; lat: number; lng: number };

const L10N = {
  uk: {
    title: "Де зараз працюють наші мобільні групи",
    lead: "Екіпажі «ГУАРД» цілодобово чергують у всіх районах Дніпра та найближчих населених пунктах. Кожна позначка — зона чергування мобільної групи.",
    groups: "мобільних груп",
    arrival: "3–7 хв",
    arrivalLabel: "час прибуття",
    round: "24/7",
    roundLabel: "цілодобово",
    note: "Розташування груп умовне і змінюється протягом доби залежно від ситуації.",
    zone: "Зона чергування групи №",
    loading: "Завантаження карти…",
    zoomIn: "Збільшити",
    zoomOut: "Зменшити",
  },
  ru: {
    title: "Где сейчас работают наши мобильные группы",
    lead: "Экипажи «ГУАРД» круглосуточно дежурят во всех районах Днепра и ближайших населённых пунктах. Каждая отметка — зона дежурства мобильной группы.",
    groups: "мобильных групп",
    arrival: "3–7 мин",
    arrivalLabel: "время прибытия",
    round: "24/7",
    roundLabel: "круглосуточно",
    note: "Расположение групп условное и меняется в течение суток в зависимости от ситуации.",
    zone: "Зона дежурства группы №",
    loading: "Загрузка карты…",
    zoomIn: "Приблизить",
    zoomOut: "Отдалить",
  },
} as const;

export function MobileGroupsMap({
  points,
  lang,
}: {
  points: Point[];
  lang: "uk" | "ru";
}) {
  const t = L10N[lang] ?? L10N.uk;
  const el = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let map: import("leaflet").Map | undefined;
    let cancelled = false;

    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !el.current) return;

      map = L.map(el.current, {
        scrollWheelZoom: false, // don't hijack page scroll
        zoomControl: true,
      });
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: "&copy; OpenStreetMap",
      }).addTo(map);

      const bounds = L.latLngBounds([]);
      points.forEach((p) => {
        const icon = L.divIcon({
          className: "mg-marker",
          html: `<span>${p.id}</span>`,
          iconSize: [22, 22],
          iconAnchor: [11, 11],
        });
        L.marker([p.lat, p.lng], { icon, keyboard: false })
          .bindTooltip(`${t.zone}${p.id}`, { direction: "top", offset: [0, -9] })
          .addTo(map!);
        bounds.extend([p.lat, p.lng]);
      });
      map.fitBounds(bounds, { padding: [24, 24] });

      // Enable wheel zoom only after the user interacts with the map
      map.once("focus", () => map?.scrollWheelZoom.enable());
      map.on("click", () => map?.scrollWheelZoom.enable());
      map.on("mouseout", () => map?.scrollWheelZoom.disable());
      setReady(true);
    })();

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [points, t.zone]);

  const stats = [
    { icon: Car, value: String(points.length), label: t.groups },
    { icon: Timer, value: t.arrival, label: t.arrivalLabel },
    { icon: Clock, value: t.round, label: t.roundLabel },
  ];

  return (
    <section id="map" className="bg-light py-14 sm:py-20">
      <div className="container-x">
        <h2 className="section-title text-center">{t.title}</h2>
        <div className="gold-divider" />
        <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-[#1a1a1a]">{t.lead}</p>

        <div className="mx-auto mt-8 grid max-w-3xl grid-cols-3 gap-3 sm:gap-5">
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="rounded-xl border border-border bg-white p-3 text-center shadow-card sm:p-5"
            >
              <Icon className="mx-auto h-5 w-5 text-gold sm:h-6 sm:w-6" />
              <div className="mt-1 font-heading text-2xl font-extrabold text-ink sm:text-3xl">
                {value}
              </div>
              <div className="text-xs text-ink-light sm:text-sm">{label}</div>
            </div>
          ))}
        </div>

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-border shadow-card-hover">
          <div
            ref={el}
            role="region"
            aria-label={t.title}
            className="h-[420px] w-full bg-[#e8e6d9] sm:h-[560px] lg:h-[640px]"
          />
          {!ready && (
            <div className="absolute inset-0 flex items-center justify-center text-ink-light">
              {t.loading}
            </div>
          )}
        </div>

        <p className="mt-4 flex items-start justify-center gap-2 text-center text-sm text-ink-light">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
          {t.note}
        </p>
      </div>

      <style>{`
        .mg-marker span{display:flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:9999px;background:#23290b;color:#DBC078;border:1.5px solid #C9A84C;font:700 10px/1 system-ui,sans-serif;box-shadow:0 2px 6px rgba(0,0,0,.35);transition:transform .15s,background .15s}
        .mg-marker:hover{z-index:9999!important}.mg-marker:hover span{transform:scale(1.5);background:#C9A84C;color:#23290b}
        .leaflet-container{font-family:inherit}
      `}</style>
    </section>
  );
}
