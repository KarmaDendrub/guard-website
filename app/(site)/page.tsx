import { Hero } from "@/components/sections/hero";
import { StatsSection } from "@/components/sections/stats";
import { GuaranteesSection } from "@/components/sections/guarantees";
import { AboutSection } from "@/components/sections/about";
import { ServicesSection } from "@/components/sections/services";
import { TikTokPromoSection } from "@/components/sections/tiktok-promo";
import { NewsSection } from "@/components/sections/news";
import { InstallationsSection } from "@/components/sections/installations";
import { ReviewsSection } from "@/components/sections/reviews";
import { currentLang, getHeroContent, getStatsContent } from "@/lib/content";

export default async function HomePage() {
  const lang = await currentLang();
  const [hero, stats] = await Promise.all([
    getHeroContent(lang),
    getStatsContent(lang),
  ]);

  return (
    <>
      <Hero content={hero} />
      <StatsSection items={stats} />
      <GuaranteesSection />
      <AboutSection />
      <ServicesSection />
      <TikTokPromoSection />
      <NewsSection />
      <InstallationsSection />
      <ReviewsSection />
    </>
  );
}
