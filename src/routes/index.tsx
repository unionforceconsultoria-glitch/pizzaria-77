import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";
import {
  ArrowRight,
  Flame,
  Gift,
  Instagram,
  LayoutGrid,
  MapPin,
  Smartphone,
  Snowflake,
  Sparkles,
  Star,
  UtensilsCrossed,
  Wheat,
} from "lucide-react";
import logo from "@/assets/pizzaria77-logo.png.asset.json";
import { ChristmasHeroCarousel } from "@/components/ChristmasHeroCarousel";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { initAnalytics, track, type ConversionEvent } from "@/lib/analytics";
import { HERO_IMG, LINKS, PIZZAS, SWEETS, type Item } from "@/lib/menu";

const TITLE = "Pizzaria 77 | Peça sua Pizza em São José do Rio Preto";
const DESC =
  "Na Pizzaria 77 você encontra pizzas deliciosas, bem recheadas e uma variedade de sabores. Confira nosso cardápio digital e faça seu pedido!";

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Pizzaria 77",
  servesCuisine: "Pizza",
  telephone: "+55 17 99717-7977",
  priceRange: "R$",
  menu: LINKS.menu,
  sameAs: [LINKS.instagram, LINKS.maps],
  acceptsReservations: false,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Augusto Buffulin, 377 - Jardim Nunes",
    addressLocality: "São José do Rio Preto",
    addressRegion: "SP",
    postalCode: "15046-800",
    addressCountry: "BR",
  },
  areaServed: "São José do Rio Preto",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      {
        name: "keywords",
        content:
          "Pizzaria em São José do Rio Preto, Pizza no Jardim Nunes, Delivery de pizza em Rio Preto, Pizzaria Zona Norte Rio Preto, Pedir pizza online, Pizzaria 77",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: HERO_IMG },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO_IMG },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(SCHEMA) }],
  }),
  component: Index,
});

function Out({
  href,
  event,
  label,
  className,
  children,
  ariaLabel,
}: {
  href: string;
  event: ConversionEvent;
  label: string;
  className: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track(event, label)}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}

const btnMenu =
  "btn-shimmer inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-fire px-8 text-base font-extrabold uppercase tracking-wide text-primary-foreground shadow-glow ring-2 ring-secondary/40 transition-transform hover:scale-[1.03] active:scale-95";

const btnGold =
  "btn-shimmer inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-gold px-8 text-base font-extrabold uppercase tracking-wide text-secondary-foreground shadow-gold transition-transform hover:scale-[1.03] active:scale-95";

function Index() {
  const productsRef = useRef<HTMLElement>(null);
  useEffect(() => {
    initAnalytics();
    const el = productsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (e) => {
        if (e[0]?.isIntersecting) {
          track("view_produtos");
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background pb-24 text-foreground md:pb-0">
      {/* Top Festive Announcement Strip + Sticky Header */}
      <div className="fixed inset-x-0 top-0 z-40">
        <Out
          href={LINKS.menu}
          event="click_cardapio"
          label="faixa_natal"
          className="flex min-h-9 w-full items-center justify-center gap-2 border-b border-secondary/35 bg-festive px-3 py-1.5 text-center text-xs font-extrabold uppercase tracking-wider text-foreground transition-opacity hover:opacity-95"
        >
          <Snowflake className="h-3.5 w-3.5 shrink-0 text-secondary" />
          <span className="truncate">
            Especial de Natal Pizzaria 77 · Peça agora no Cardápio Digital
          </span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-secondary" />
        </Out>

        <header className="border-b border-border bg-background/85 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
            <a href="#topo" aria-label="Pizzaria 77 - início" className="flex items-center gap-2">
              <img
                src={logo.url}
                alt="Pizzaria 77"
                width={688}
                height={430}
                className="h-11 w-auto"
              />
            </a>
            <nav className="hidden items-center gap-7 text-sm font-bold text-muted-foreground md:flex">
              <a href="#sabores" className="transition-colors hover:text-secondary">
                Sabores
              </a>
              <a href="#destaques" className="transition-colors hover:text-secondary">
                Pizzas Doces
              </a>
              <a href="#avaliacoes" className="transition-colors hover:text-secondary">
                Avaliações
              </a>
              <a href="#contato" className="transition-colors hover:text-secondary">
                Localização
              </a>
            </nav>
            <Out
              href={LINKS.menu}
              event="click_cardapio"
              label="header"
              className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-fire px-5 py-2.5 text-sm font-extrabold uppercase tracking-wide text-primary-foreground shadow-glow ring-1 ring-secondary/45 transition-transform hover:scale-[1.03] active:scale-95"
            >
              <UtensilsCrossed className="h-4 w-4" />
              <span>Pedir agora</span>
            </Out>
          </div>
        </header>
      </div>

      {/* Christmas Hero Carousel */}
      <ChristmasHeroCarousel />

      {/* Diferenciais */}
      <section className="mx-auto max-w-6xl px-4 py-14 md:py-16">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {[
            { i: Flame, t: "Bem recheadas", d: "Pizzas saborosas e caprichadas no recheio." },
            { i: Wheat, t: "Massa leve", d: "Massa leve e saborosa em cada fatia." },
            { i: LayoutGrid, t: "Muitos sabores", d: "Salgadas, doces e bebidas para todos." },
            { i: Smartphone, t: "Peça online", d: "Cardápio digital prático, pedido em minutos." },
          ].map(({ i: Icon, t, d }) => (
            <div
              key={t}
              className="group rounded-2xl border border-secondary/20 bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-secondary/50 hover:shadow-gold"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-secondary/30 bg-primary/20 text-secondary">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-xl uppercase tracking-wide text-foreground">
                {t}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sabores */}
      <section
        id="sabores"
        ref={productsRef}
        className="mx-auto max-w-6xl scroll-mt-28 px-4 py-10 md:py-14"
      >
        <SectionTitle
          kicker="Direto do nosso cardápio digital"
          title="Escolha seu sabor favorito"
          subtitle="Clique em qualquer pizza abaixo para ir direto ao cardápio oficial da Pizzaria 77 e montar seu pedido."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PIZZAS.map((p) => (
            <ProductCard key={p.name} item={p} />
          ))}
        </div>
        <div className="mt-10 rounded-3xl border border-secondary/30 bg-card/80 p-6 text-center md:p-8">
          <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-secondary">
            <Sparkles className="h-4 w-4" /> Cardápio completo online
          </p>
          <p className="mt-2 text-base text-muted-foreground">
            E mais de 30 outros sabores de pizzas salgadas, doces e bebidas esperando por você.
          </p>
          <div className="mt-5 flex justify-center">
            <Out href={LINKS.menu} event="click_cardapio" label="galeria" className={btnMenu}>
              <UtensilsCrossed className="h-5 w-5" />
              <span>Quero ver todos os sabores</span>
              <ArrowRight className="h-5 w-5" />
            </Out>
          </div>
        </div>
      </section>

      {/* Destaques / Doces & Mesa de Natal */}
      <section
        id="destaques"
        className="scroll-mt-28 border-y border-secondary/15 bg-card/55 py-16"
      >
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle
            kicker="Para fechar sua noite de Natal"
            title="Pizzas doces irresistíveis"
          />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {SWEETS.map((p) => (
              <ProductCard key={p.name} item={p} compact />
            ))}
          </div>

          <div className="relative mt-12 overflow-hidden rounded-3xl border border-secondary/45 bg-festive p-7 shadow-2xl md:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-secondary/15 blur-3xl"
            />
            <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto]">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-secondary/45 bg-background/35 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-secondary">
                  <Gift className="h-4 w-4" /> Especial de Fim de Ano
                </p>
                <h3 className="mt-3 font-display text-3xl uppercase leading-tight sm:text-4xl">
                  Pizza salgada + doce + bebida gelada
                </h3>
                <p className="mt-2 max-w-2xl text-foreground/90">
                  Monte seu pedido completo direto no cardápio digital: pizzas salgadas, doces,
                  Coca-Cola, Guaraná, sucos naturais, cervejas e muito mais.
                </p>
              </div>
              <Out href={LINKS.menu} event="click_cardapio" label="combo_natal" className={btnGold}>
                <UtensilsCrossed className="h-5 w-5" />
                <span>Montar meu pedido</span>
                <ArrowRight className="h-5 w-5" />
              </Out>
            </div>
          </div>
        </div>
      </section>

      {/* Prova social */}
      <section id="avaliacoes" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 text-center">
        <SectionTitle kicker="Avaliações reais" title="Quem experimenta, recomenda!" />
        <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-secondary/25 bg-card p-8 shadow-lg">
          <div className="flex gap-1.5 text-secondary">
            {[0, 1, 2, 3, 4].map((n) => (
              <Star key={n} className="h-7 w-7 fill-current" />
            ))}
          </div>
          <p className="mt-4 text-lg text-foreground/90">
            Veja o que os clientes falam sobre o sabor, o recheio e o atendimento da Pizzaria 77 no
            Google.
          </p>
          <a
            href={LINKS.reviews}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center rounded-full border border-secondary px-7 text-sm font-extrabold uppercase tracking-wide text-secondary transition-colors hover:bg-secondary hover:text-secondary-foreground"
          >
            Ver avaliações no Google
          </a>
        </div>
      </section>

      {/* Instagram */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="relative overflow-hidden rounded-3xl border border-secondary/40 bg-fire p-8 text-center text-primary-foreground shadow-glow md:p-14">
          <Instagram className="mx-auto h-12 w-12 text-secondary" />
          <h2 className="mt-4 font-display text-4xl uppercase sm:text-5xl">
            Acompanhe a Pizzaria 77 no Instagram
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-primary-foreground/90">
            Novidades, sabores e bastidores no @pizzaria77rp.
          </p>
          <Out
            href={LINKS.instagram}
            event="click_instagram"
            label="secao"
            className="mt-7 inline-flex min-h-14 items-center gap-2 rounded-full bg-background px-8 font-extrabold uppercase text-foreground ring-2 ring-secondary/50 transition-transform hover:scale-[1.03]"
          >
            <Instagram className="h-5 w-5 text-secondary" /> Siga a Pizzaria 77
          </Out>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-16">
        <div className="grid overflow-hidden rounded-3xl border border-secondary/20 bg-card md:grid-cols-2">
          <div className="p-8 md:p-10">
            <img
              src={logo.url}
              alt="Pizzaria 77"
              width={688}
              height={430}
              loading="lazy"
              className="h-20 w-auto"
            />
            <address className="mt-6 not-italic text-lg leading-relaxed">
              Av. Augusto Buffulin, 377
              <br />
              Jardim Nunes
              <br />
              São José do Rio Preto – SP · CEP 15046-800
            </address>
            <p className="mt-2 font-semibold text-secondary">WhatsApp: (17) 99717-7977</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Out
                href={LINKS.menu}
                event="click_cardapio"
                label="contato"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-fire px-5 font-extrabold uppercase text-primary-foreground shadow-glow"
              >
                <UtensilsCrossed className="h-5 w-5" /> Cardápio
              </Out>
              <Out
                href={LINKS.whatsappMsg}
                event="click_whatsapp"
                label="contato"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-5 font-extrabold uppercase text-whatsapp-foreground"
              >
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp
              </Out>
              <Out
                href={LINKS.maps}
                event="click_localizacao"
                label="contato"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-muted px-5 font-bold transition-colors hover:border-secondary/50"
              >
                <MapPin className="h-5 w-5 text-secondary" /> Abrir no Maps
              </Out>
              <Out
                href={LINKS.instagram}
                event="click_instagram"
                label="contato"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-muted px-5 font-bold transition-colors hover:border-secondary/50"
              >
                <Instagram className="h-5 w-5 text-secondary" /> Instagram
              </Out>
            </div>
          </div>
          <Out
            href={LINKS.maps}
            event="click_localizacao"
            label="mapa"
            className="group relative flex min-h-80 flex-col items-center justify-center gap-4 border-t border-border bg-muted/60 p-8 text-center md:border-l md:border-t-0"
          >
            <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-fire text-primary-foreground shadow-glow ring-4 ring-secondary/30 transition-transform group-hover:scale-110">
              <MapPin className="h-10 w-10" />
            </span>
            <span className="font-display text-3xl uppercase">Como chegar</span>
            <span className="text-muted-foreground">Toque para abrir a rota no Google Maps</span>
          </Out>
        </div>
      </section>

      <footer className="border-t border-secondary/15 py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Pizzaria 77 · São José do Rio Preto – SP · CEP 15046-800
      </footer>

      {/* Floating WhatsApp (desktop) */}
      <Out
        href={LINKS.whatsappMsg}
        event="click_whatsapp"
        label="flutuante"
        ariaLabel="Pedir pelo WhatsApp"
        className="fixed bottom-6 right-6 z-50 hidden h-16 w-16 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-2xl transition-transform hover:scale-110 md:inline-flex"
      >
        <WhatsAppIcon className="h-8 w-8" />
      </Out>

      {/* Mobile sticky bar — Digital Menu as primary ad CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1.5fr_1fr] gap-2 border-t border-secondary/30 bg-background/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <Out
          href={LINKS.menu}
          event="click_cardapio"
          label="barra_mobile"
          className="btn-shimmer inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-fire px-4 text-sm font-extrabold uppercase tracking-wide text-primary-foreground shadow-glow ring-1 ring-secondary/50"
        >
          <UtensilsCrossed className="h-5 w-5 shrink-0" />
          <span>Ver Cardápio</span>
        </Out>
        <Out
          href={LINKS.whatsappMsg}
          event="click_whatsapp"
          label="barra_mobile"
          className="inline-flex min-h-13 items-center justify-center gap-1.5 rounded-full bg-whatsapp px-3 text-sm font-extrabold uppercase text-whatsapp-foreground"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span>WhatsApp</span>
        </Out>
      </div>
    </div>
  );
}

function SectionTitle({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-10 text-center">
      <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.25em] text-secondary">
        <Sparkles className="h-3.5 w-3.5" />
        <span>{kicker}</span>
        <Sparkles className="h-3.5 w-3.5" />
      </p>
      <h2 className="mt-2 font-display text-4xl uppercase sm:text-5xl">{title}</h2>
      {subtitle && (
        <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function ProductCard({ item, compact }: { item: Item; compact?: boolean }) {
  return (
    <a
      href={LINKS.menu}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("click_cardapio", item.name)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-secondary/60 hover:shadow-gold"
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={item.img}
          alt={`Pizza ${item.name} - Pizzaria 77`}
          loading="lazy"
          decoding="async"
          width={800}
          height={800}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full border border-secondary/45 bg-background/80 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-secondary backdrop-blur-sm">
          No cardápio
        </span>
      </div>
      <div className={compact ? "flex flex-1 flex-col p-3.5" : "flex flex-1 flex-col p-5"}>
        <h3
          className={
            compact
              ? "font-display text-lg uppercase text-foreground"
              : "font-display text-2xl uppercase tracking-wide text-foreground"
          }
        >
          {item.name}
        </h3>
        <p
          className={
            compact
              ? "mt-1 line-clamp-2 text-xs text-muted-foreground"
              : "mt-1 text-sm text-muted-foreground"
          }
        >
          {item.desc}
        </p>
        <div className="mt-auto pt-4">
          <span
            className={
              compact
                ? "inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-fire py-2.5 text-xs font-extrabold uppercase text-primary-foreground shadow-glow transition-transform group-hover:scale-[1.02]"
                : "inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-fire py-3 text-sm font-extrabold uppercase tracking-wide text-primary-foreground shadow-glow transition-transform group-hover:scale-[1.02]"
            }
          >
            <span>Quero essa! Pedir →</span>
          </span>
        </div>
      </div>
    </a>
  );
}
