"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CallbackModal } from "@/components/callback-modal";
import type { HeroContent } from "@/lib/content";

// Some slides uploaded via Studio are old promo banners with text baked
// directly into the photo (headlines, product labels) — those clash with
// the HTML heading on narrow screens. Identified by the Sanity asset hash
// embedded in the image URL, so this survives re-ordering/re-uploading.
const BAKED_TEXT_HASHES = [
  "40a7ee8c4fefdc67938f063d82cad1d177d804a0", // Ajax product infographic labels across the frame
  "da8db17d075350c0a9e2122195726b5fd4496f50", // old banner with a full headline baked into the top
  "fc11c5aa8d3df4a3afda940f86e559b01f25cef7", // gym photo with a baked-in slogan top-right
];

function hasBakedInText(src: string) {
  return BAKED_TEXT_HASHES.some((hash) => src.includes(hash));
}

export function Hero({ content }: { content: HeroContent }) {
  const t = useTranslations("hero");
  const SLIDES = content.slides;
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);
  const [selected, setSelected] = useState(0);

  const scrollTo = useCallback(
    (i: number) => emblaApi?.scrollTo(i),
    [emblaApi]
  );

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="relative min-h-[600px] w-full overflow-hidden bg-[#0d1a35] lg:min-h-[88vh]">
      {/* Slider background */}
      <div className="absolute inset-0" ref={emblaRef}>
        <div className="flex h-full">
          {SLIDES.map((src, i) => (
            <div className="relative h-full min-w-0 flex-[0_0_100%]" key={src}>
              <Image
                src={src}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className={cn(
                  "object-cover",
                  // Slides with text baked into the photo fight with the HTML
                  // heading on mobile widths — mute them there; full clarity
                  // returns from sm: up, where there's room for both.
                  hasBakedInText(src) && "opacity-30 grayscale sm:opacity-100 sm:grayscale-0"
                )}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Overlays — shading concentrated behind the text column (left side,
          full height) so baked-in photo text and busy backgrounds never
          fight the HTML heading, while the right side of the photo stays
          visible on wider screens. A thin bottom band keeps the slide
          controls legible regardless of how bright the photo is there. */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.75)_0%,rgba(0,0,0,0.5)_55%,rgba(0,0,0,0.2)_85%,transparent_100%)] lg:bg-[linear-gradient(to_right,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.4)_35%,transparent_62%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/60 to-transparent" />
      {/* subtle shield grid */}
      <div className="absolute inset-0 bg-shield-grid opacity-50" />

      {/* Content */}
      <div className="container-x relative flex min-h-[600px] flex-col justify-center py-20 lg:min-h-[88vh]">
        <div className="max-w-3xl animate-fade-in-up">
          <span className="mb-5 hidden items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-light min-[400px]:inline-flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
            24/7 · Дніпро
          </span>
          <h1 className="font-heading text-4xl font-extrabold leading-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] sm:text-5xl lg:text-6xl">
            {content.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-medium text-white/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)] sm:text-xl">
            {content.subtitle}
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <CallbackModal
              triggerLabel={content.cta}
              variant="danger"
              size="lg"
              withIcon={false}
            />
            <Button asChild variant="outlineGold" size="lg">
              <Link href="#services">
                {t("more")}
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-6 left-0 right-0 z-10">
        <div className="container-x flex items-center justify-between">
          <div className="flex gap-2">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollTo(i)}
                aria-label={`Слайд ${i + 1}`}
                className={cn(
                  "h-2 rounded-full transition-all",
                  selected === i ? "w-8 bg-gold" : "w-2 bg-white/40 hover:bg-white/70"
                )}
              />
            ))}
          </div>
          <div className="hidden gap-2 sm:flex">
            <button
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Попередній слайд"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-gold hover:text-gold"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Наступний слайд"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-gold hover:text-gold"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
