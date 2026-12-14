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
    let ro: ResizeObserver | undefined;

    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !el.current) return;

      map = L.map(el.current, {
        scrollWheelZoom: false, // don't hijack page scroll
        zoomControl: false,
        minZoom: 8,
        maxZoom: 17,
      });
      L.control.zoom({ position: "topright" }).addTo(map);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap",
      }).addTo(map);

      const bounds = L.latLngBounds([]);

      // 1) coverage glow — overlapping circles merge into one covered area
      const coverage = L.layerGroup().addTo(map);
      points.forEach((p) => {
        L.circle([p.lat, p.lng], {
          radius: 900,
          stroke: false,
          fillColor: "#C9A84C",
          fillOpacity: 0.13,
          interactive: false,
        }).addTo(coverage);
        bounds.extend([p.lat, p.lng]);
      });

      // 2) crew dots with a soft pulse
      points.forEach((p) => {
        const icon = L.divIcon({
          className: "mg-dot",
          html: `<i style="animation-delay:${(p.id % 10) * 0.28}s"></i><b></b>`,
          iconSize: [16, 16],
          iconAnchor: [8, 8],
        });
        L.marker([p.lat, p.lng], { icon, keyboard: false })
          .bindTooltip(`${t.zone}${p.id}`, {
            direction: "top",
            offset: [0, -8],
            className: "mg-tip",
          })
          .addTo(map!);
      });

      const fit = () =>
        map?.fitBounds(bounds, { paddingTopLeft: [40, 40], paddingBottomRight: [40, 130] });
      fit();
      // re-fit once layout settles / on resize (before the user starts interacting)
      let touched = false;
      map.on("movestart zoomstart", (e) => {
        if ((e as unknown as { originalEvent?: unknown }).originalEvent) touched = true;
      });
      ro = new ResizeObserver(() => {
        map?.invalidateSize();
        if (!touched) fit();
      });
      ro.observe(el.current);

      map.once("focus", () => map?.scrollWheelZoom.enable());
      map.on("click", () => map?.scrollWheelZoom.enable());
      map.on("mouseout", () => map?.scrollWheelZoom.disable());
      setReady(true);
    })();

    return () => {
      cancelled = true;
      ro?.disconnect();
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

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#3a3a1a] bg-[#14170a] shadow-card-hover">
          <div
            ref={el}
            role="region"
            aria-label={t.title}
            className="h-[480px] w-full sm:h-[620px] lg:h-[720px]"
          />
          {!ready && (
            <div className="absolute inset-0 flex items-center justify-center text-[#DBC078]">
              {t.loading}
            </div>
          )}

          {/* stats overlay */}
          <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-[500] grid grid-cols-3 gap-2 sm:bottom-5 sm:left-5 sm:right-auto sm:w-[460px] sm:gap-3">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="rounded-xl border border-[#C9A84C]/40 bg-[#14170a]/85 p-2.5 text-center backdrop-blur sm:p-3"
              >
                <Icon className="mx-auto h-4 w-4 text-gold sm:h-5 sm:w-5" />
                <div className="font-heading text-xl font-extrabold text-[#DBC078] sm:text-2xl">
                  {value}
                </div>
                <div className="text-[10px] leading-tight text-white/70 sm:text-xs">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-4 flex items-start justify-center gap-2 text-center text-sm text-ink-light">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
          {t.note}
        </p>
      </div>

      <style>{`
        .mg-dot{position:relative}
        .mg-dot b{position:absolute;left:3px;top:3px;width:10px;height:10px;border-radius:9999px;background:#DBC078;border:2px solid #fff;box-shadow:0 0 8px #C9A84C}
        .mg-dot i{position:absolute;left:0;top:0;width:16px;height:16px;border-radius:9999px;background:#C9A84C;opacity:.0;animation:mgpulse 2.8s ease-out infinite}
        .mg-dot:hover b{background:#fff;transform:scale(1.35)}
        @keyframes mgpulse{0%{transform:scale(.6);opacity:.65}100%{transform:scale(2.6);opacity:0}}
        @media (prefers-reduced-motion:reduce){.mg-dot i{animation:none}}
        .mg-tip{background:#14170a;color:#DBC078;border:1px solid #C9A84C;font-weight:600;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,.4)}
        .mg-tip:before{border-top-color:#C9A84C!important}
        .leaflet-tile-pane{filter:invert(1) hue-rotate(195deg) saturate(.55) brightness(.95) contrast(.9)}
        .leaflet-container{font-family:inherit;background:#14170a}
        .leaflet-bar a,.leaflet-bar a:hover{background:#14170a;color:#DBC078;border-bottom-color:#3a3a1a}
        .leaflet-bar a:hover{background:#23290b}
        .leaflet-control-attribution{background:rgba(20,23,10,.7)!important;color:#aaa!important}
        .leaflet-control-attribution a{color:#DBC078!important}
      `}</style>
    </section>
  );
}
