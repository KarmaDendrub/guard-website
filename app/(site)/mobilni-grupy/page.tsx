import type { Metadata } from "next";
import { ServiceDetail } from "@/components/service-detail";
import { MobileGroupsMap } from "@/components/mobile-groups-map";
import { currentLang } from "@/lib/content";
import points from "@/data/mobile-groups.json";

export const metadata: Metadata = {
  title: "Мобільні групи",
  description:
    "70 мобільних груп Корпорації «ГУАРД» цілодобово чергують у всіх районах Дніпра. Карта розташування, час прибуття 3–7 хвилин.",
};

export default async function Page() {
  const lang = await currentLang();
  return (
    <ServiceDetail
      serviceKey="grupy"
      afterHeader={<MobileGroupsMap points={points} lang={lang} />}
    />
  );
}
