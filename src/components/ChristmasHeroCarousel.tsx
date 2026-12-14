import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowRight,
  Bike,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Gift,
  Snowflake,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { track } from "@/lib/analytics";
import { CHRISTMAS_SLIDES, LINKS, type ChristmasSlide } from "@/lib/menu";

const AUTOPLAY_MS = 5500;

const SNOW_PARTICLES = [
  { left: "6%", delay: "0s", duration: "11s", size: "h-1.5 w-1.5" },
  { left: "16%", delay: "2.4s", duration: "9.5s", size: "h-1 w-1" },
  { left: "28%", delay: "4.1s", duration: "12s", size: "h-2 w-2" },
  { left: "41%", delay: "1.2s", duration: "10.5s", size: "h-1 w-1" },
  { left: "54%", delay: "3.5s", duration: "11.5s", size: "h-1.5 w-1.5" },
  { left: "67%", delay: "0.7s", duration: "9.8s", size: "h-1 w-1" },
  { left: "79%", delay: "5.2s", duration: "12.5s", size: "h-2 w-2" },
  { left: "91%", delay: "2.1s", duration: "10.2s", size: "h-1.5 w-1.5" },
];

function SlideBadgeIcon({ icon }: { icon: ChristmasSlide["icon"] }) {
  switch (icon) {
    case "sparkles":
      return <Sparkles className="h-4 w-4 text-secondary" />;
    case "gift":
      return <Gift className="h-4 w-4 text-secondary" />;
    case "snowflake":
      return <Snowflake className="h-4 w-4 text-secondary" />;
    case "flame":
      return <Flame className="h-4 w-4 text-secondary" />;
  }
}

export function ChristmasHeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 28 });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi || isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      emblaApi.scrollNext();
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [emblaApi, isPaused, selectedIndex]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((idx: number) => emblaApi?.scrollTo(idx), [emblaApi]);

  return (
    <section
      id="topo"
      aria-label="Destaques de Natal da Pizzaria 77"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative overflow-hidden border-b border-secondary/20 pt-24 md:pt-28"
    >
      {/* Festive atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,oklch(0.55_0.23_25_/_28%),transparent_58%),radial-gradient(ellipse_at_bottom_right,oklch(0.84_0.16_84_/_16%),transparent_55%),radial-gradient(ellipse_at_top_right,oklch(0.42_0.13_152_/_18%),transparent_50%)]"
      />

      {/* Subtle Christmas snow / golden dust */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {SNOW_PARTICLES.map((p, i) => (
          <span
            key={i}
            style={{ left: p.left, animationDelay: p.delay, animationDuration: p.duration }}
            className={`animate-snowfall absolute -top-4 rounded-full ${i % 2 === 0 ? "bg-secondary/65" : "bg-white/55"} ${p.size}`}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-4 md:pb-12 md:pt-6">
        {/* Carousel Viewport */}
        <div
          ref={emblaRef}
          className="overflow-hidden rounded-3xl border border-secondary/25 bg-card/85 shadow-2xl backdrop-blur-sm"
        >
          <div className="flex">
            {CHRISTMAS_SLIDES.map((slide, idx) => (
              <div key={slide.id} className="min-w-0 shrink-0 grow-0 basis-full">
                <div className="relative grid min-h-[540px] items-center overflow-hidden lg:min-h-[560px] lg:grid-cols-[1.1fr_0.9fr]">
                  {/* Ambient blurred photo glow behind content */}
                  <img
                    src={slide.img}
                    alt=""
                    aria-hidden="true"
                    loading={idx === 0 ? "eager" : "lazy"}
                    className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-linear-to-br from-background/95 via-background/88 to-primary/25"
                  />

                  {/* Mobile visual banner on top, desktop right showcase */}
                  <a
                    href={LINKS.menu}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("click_cardapio", `banner_foto_${slide.id}`)}
                    className="group relative order-1 block aspect-[4/3] w-full overflow-hidden lg:order-2 lg:h-full lg:aspect-auto"
                    aria-label={`Pedir ${slide.flavorName} no cardápio digital`}
                  >
                    <img
                      src={slide.img}
                      alt={`Pizza ${slide.flavorName} - Pizzaria 77`}
                      fetchPriority={idx === 0 ? "high" : "auto"}
                      loading={idx === 0 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-background via-background/25 to-transparent lg:bg-linear-to-r lg:from-background/85 lg:via-transparent lg:to-transparent" />

                    {/* Top festive tag on image */}
                    <div className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-secondary/50 bg-background/85 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-secondary backdrop-blur-md">
                      <Snowflake className="h-3.5 w-3.5" /> Clima de Natal
                    </div>

                    {/* Real flavor card overlay */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-2xl border border-secondary/35 bg-background/85 p-3 backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-5 sm:p-4">
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-secondary">
                          Foto real do cardápio
                        </p>
                        <p className="truncate font-display text-xl uppercase tracking-wide text-foreground sm:text-2xl">
                          {slide.flavorName}
                        </p>
                        <p className="line-clamp-1 text-xs text-muted-foreground">
                          {slide.flavorDesc}
                        </p>
                      </div>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-fire text-primary-foreground shadow-glow transition-transform group-hover:scale-110">
                        <ArrowRight className="h-5 w-5" />
                      </span>
                    </div>
                  </a>

                  {/* Copy & High-Conversion CTAs */}
                  <div className="relative order-2 flex flex-col justify-center p-6 sm:p-8 lg:order-1 lg:p-12">
                    <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-secondary/45 bg-primary/20 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-secondary shadow-gold">
                      <SlideBadgeIcon icon={slide.icon} />
                      <span>{slide.badge}</span>
                    </div>

                    {idx === 0 ? (
                      <h1 className="font-display text-5xl uppercase leading-[0.94] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                        {slide.titleStart}{" "}
                        <span className="text-secondary drop-shadow-[0_2px_18px_oklch(0.84_0.16_84_/_35%)]">
                          {slide.titleHighlight}
                        </span>
                      </h1>
                    ) : (
                      <h2 className="font-display text-5xl uppercase leading-[0.94] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                        {slide.titleStart}{" "}
                        <span className="text-secondary drop-shadow-[0_2px_18px_oklch(0.84_0.16_84_/_35%)]">
                          {slide.titleHighlight}
                        </span>
                      </h2>
                    )}

                    <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground/85 sm:text-lg">
                      {slide.subtitle}
                    </p>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <a
                        href={LINKS.menu}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => track("click_cardapio", `hero_${slide.id}`)}
                        className="btn-shimmer inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-fire px-6 text-center text-sm font-extrabold uppercase tracking-wide text-primary-foreground shadow-glow ring-2 ring-secondary/45 transition-transform hover:scale-[1.03] active:scale-95 sm:px-7 sm:text-base"
                      >
                        <UtensilsCrossed className="h-5 w-5 shrink-0" />
                        <span>{slide.ctaLabel}</span>
                        <ArrowRight className="h-5 w-5 shrink-0" />
                      </a>

                      <a
                        href={LINKS.whatsappMsg}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => track("click_whatsapp", `hero_${slide.id}`)}
                        className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-whatsapp/40 bg-whatsapp/15 px-6 text-sm font-extrabold uppercase tracking-wide text-foreground transition-all hover:bg-whatsapp hover:text-whatsapp-foreground active:scale-95"
                      >
                        <WhatsAppIcon className="h-5 w-5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-muted-foreground sm:text-sm">
                      <span className="inline-flex items-center gap-1.5">
                        <Bike className="h-4 w-4 text-secondary" /> Entrega e retirada
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-secondary" /> 40–90 min
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-secondary">
                        <Sparkles className="h-4 w-4" /> Pedido direto no cardápio digital
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Navigation & Festive Slide Tabs */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 md:pr-20">
          <div
            className="flex flex-1 flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Banners do carrossel"
          >
            {CHRISTMAS_SLIDES.map((slide, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => scrollTo(idx)}
                  className={`group relative overflow-hidden rounded-full border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                    active
                      ? "border-secondary bg-primary/25 text-secondary shadow-gold"
                      : "border-border bg-card/70 text-muted-foreground hover:border-secondary/40 hover:text-foreground"
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span
                      className={`h-2 w-2 rounded-full ${active ? "bg-secondary" : "bg-muted-foreground/50"}`}
                    />
                    <span className="hidden sm:inline">{slide.tabLabel}</span>
                    <span className="sm:hidden">0{idx + 1}</span>
                  </span>
                  {active && !isPaused && (
                    <span
                      key={`progress-${selectedIndex}`}
                      style={{ animation: `slideProgress ${AUTOPLAY_MS}ms linear forwards` }}
                      className="pointer-events-none absolute inset-y-0 left-0 w-full origin-left bg-secondary/15"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Banner anterior"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-secondary/35 bg-card text-foreground transition-colors hover:border-secondary hover:bg-primary hover:text-primary-foreground"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Próximo banner"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-secondary/35 bg-card text-foreground transition-colors hover:border-secondary hover:bg-primary hover:text-primary-foreground"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
