import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";
import { Flame, Wheat, LayoutGrid, Smartphone, MapPin, Instagram, UtensilsCrossed, Star, Clock, Bike } from "lucide-react";
import logo from "@/assets/pizzaria77-logo.png.asset.json";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { HERO_IMG, LINKS, PIZZAS, SWEETS, type Item } from "@/lib/menu";
import { initAnalytics, track, type ConversionEvent } from "@/lib/analytics";

const TITLE = "Pizzaria 77 | Peça sua Pizza em São José do Rio Preto";
const DESC =
  "Na Pizzaria 77 você encontra pizzas deliciosas, bem recheadas e uma variedade de sabores. Confira nosso cardápio digital e faça seu pedido pelo WhatsApp!";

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
      { name: "keywords", content: "Pizzaria em São José do Rio Preto, Pizza no Jardim Nunes, Delivery de pizza em Rio Preto, Pizzaria Zona Norte Rio Preto, Pedir pizza online, Pizzaria 77" },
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

function Out({ href, event, label, className, children, ariaLabel }: { href: string; event: ConversionEvent; label: string; className: string; children: ReactNode; ariaLabel?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => track(event, label)} className={className} aria-label={ariaLabel}>
      {children}
    </a>
  );
}

const btnMenu = "inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-fire px-7 text-base font-extrabold uppercase tracking-wide text-primary-foreground shadow-glow transition-transform hover:scale-[1.03] active:scale-95";
const btnWa = "inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-whatsapp px-7 text-base font-extrabold uppercase tracking-wide text-whatsapp-foreground transition-transform hover:scale-[1.03] active:scale-95";

function Index() {
  const productsRef = useRef<HTMLElement>(null);
  useEffect(() => {
    initAnalytics();
    const el = productsRef.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => {
      if (e[0]?.isIntersecting) { track("view_produtos"); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background pb-24 text-foreground md:pb-0">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <a href="#topo" aria-label="Pizzaria 77 - início"><img src={logo.url} alt="Pizzaria 77" width={688} height={430} className="h-11 w-auto" /></a>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-muted-foreground md:flex">
            <a href="#sabores" className="hover:text-foreground">Sabores</a>
            <a href="#destaques" className="hover:text-foreground">Destaques</a>
            <a href="#avaliacoes" className="hover:text-foreground">Avaliações</a>
            <a href="#contato" className="hover:text-foreground">Localização</a>
          </nav>
          <Out href={LINKS.menu} event="click_cardapio" label="header" className="rounded-full bg-fire px-5 py-2.5 text-sm font-extrabold uppercase text-primary-foreground">Pedir agora</Out>
        </div>
      </header>

      {/* Hero */}
      <section id="topo" className="relative flex min-h-[100svh] items-end overflow-hidden pt-16 md:items-center">
        <img src={HERO_IMG} alt="Pizza Carijó da Pizzaria 77 com batata palha" fetchPriority="high" loading="eager" className="absolute inset-0 h-full w-full scale-105 object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/75 to-background/20 md:bg-linear-to-r md:from-background md:via-background/80 md:to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-14 md:pb-0">
          <div className="max-w-2xl animate-rise">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-background/50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              <Flame className="h-4 w-4" /> São José do Rio Preto
            </p>
            <h1 className="font-display text-6xl uppercase leading-[0.92] sm:text-7xl lg:text-8xl">
              Hoje é dia de <span className="text-primary">Pizza 77!</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-foreground/85 sm:text-xl">
              Pizzas deliciosas, recheio caprichado e aquele sabor que transforma qualquer momento em uma ocasião especial.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Out href={LINKS.menu} event="click_cardapio" label="hero" className={btnMenu}><UtensilsCrossed className="h-5 w-5" /> Ver cardápio e pedir</Out>
              <Out href={LINKS.whatsappMsg} event="click_whatsapp" label="hero" className={btnWa}><WhatsAppIcon className="h-5 w-5" /> Pedir pelo WhatsApp</Out>
            </div>
            <p className="mt-4 text-sm font-semibold text-secondary">Escolha seu sabor favorito e faça seu pedido! 🍕</p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><Bike className="h-4 w-4 text-secondary" /> Entrega e retirada</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-secondary" /> 40–90 min</span>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {[
            { i: Flame, t: "Bem recheadas", d: "Pizzas saborosas e caprichadas no recheio." },
            { i: Wheat, t: "Massa leve", d: "Massa leve e saborosa em cada fatia." },
            { i: LayoutGrid, t: "Muitos sabores", d: "Salgadas, doces e bebidas para todos." },
            { i: Smartphone, t: "Peça online", d: "Cardápio digital prático, pedido em minutos." },
          ].map(({ i: Icon, t, d }) => (
            <div key={t} className="rounded-2xl border border-border bg-card p-5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary"><Icon className="h-6 w-6" /></span>
              <h3 className="mt-4 font-display text-xl uppercase tracking-wide">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sabores */}
      <section id="sabores" ref={productsRef} className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12">
        <SectionTitle kicker="Direto do nosso cardápio" title="Escolha seu sabor" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PIZZAS.map((p) => <ProductCard key={p.name} item={p} />)}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">E mais de 30 outros sabores no cardápio digital.</p>
        <div className="mt-6 flex justify-center">
          <Out href={LINKS.menu} event="click_cardapio" label="galeria" className={btnMenu}>Quero ver todos os sabores</Out>
        </div>
      </section>

      {/* Destaques / doces */}
      <section id="destaques" className="scroll-mt-20 bg-card/60 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle kicker="Para fechar com chave de ouro" title="Pizzas doces irresistíveis" />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {SWEETS.map((p) => <ProductCard key={p.name} item={p} compact />)}
          </div>
          <div className="mt-10 grid items-center gap-6 rounded-3xl border border-secondary/30 bg-background p-6 md:grid-cols-[1fr_auto] md:p-10">
            <div>
              <h3 className="font-display text-3xl uppercase sm:text-4xl">Pizza salgada + doce + bebida gelada</h3>
              <p className="mt-2 text-muted-foreground">Monte seu pedido completo no cardápio: Coca-Cola, Guaraná, sucos naturais, cervejas e mais.</p>
            </div>
            <Out href={LINKS.menu} event="click_cardapio" label="combo" className={btnMenu}>Montar meu pedido</Out>
          </div>
        </div>
      </section>

      {/* Prova social */}
      <section id="avaliacoes" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 text-center">
        <SectionTitle kicker="Avaliações" title="Quem experimenta, recomenda!" />
        <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-border bg-card p-8">
          <div className="flex gap-1 text-secondary">{[0, 1, 2, 3, 4].map((n) => <Star key={n} className="h-7 w-7 fill-current" />)}</div>
          <p className="mt-4 text-lg">Veja o que os clientes falam sobre o sabor, o recheio e o atendimento da Pizzaria 77 no Google.</p>
          <a href={LINKS.reviews} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center rounded-full border border-secondary px-6 font-bold uppercase text-secondary hover:bg-secondary hover:text-secondary-foreground">Ver avaliações no Google</a>
        </div>
      </section>

      {/* Instagram */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="relative overflow-hidden rounded-3xl bg-fire p-8 text-center text-primary-foreground md:p-14">
          <Instagram className="mx-auto h-12 w-12" />
          <h2 className="mt-4 font-display text-4xl uppercase sm:text-5xl">Acompanhe a Pizzaria 77 no Instagram</h2>
          <p className="mx-auto mt-3 max-w-lg text-primary-foreground/90">Novidades, sabores e bastidores no @pizzaria77rp.</p>
          <Out href={LINKS.instagram} event="click_instagram" label="secao" className="mt-7 inline-flex min-h-14 items-center gap-2 rounded-full bg-background px-8 font-extrabold uppercase text-foreground transition-transform hover:scale-[1.03]">
            <Instagram className="h-5 w-5" /> Siga a Pizzaria 77
          </Out>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-16">
        <div className="grid overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-2">
          <div className="p-8 md:p-10">
            <img src={logo.url} alt="Pizzaria 77" width={688} height={430} loading="lazy" className="h-20 w-auto" />
            <address className="mt-6 not-italic text-lg leading-relaxed">
              Av. Augusto Buffulin, 377<br />Jardim Nunes<br />São José do Rio Preto – SP · CEP 15046-800
            </address>
            <p className="mt-2 text-muted-foreground">WhatsApp: (17) 99717-7977</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Out href={LINKS.maps} event="click_localizacao" label="contato" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-muted px-5 font-bold"><MapPin className="h-5 w-5 text-primary" /> Abrir no Maps</Out>
              <Out href={LINKS.whatsappMsg} event="click_whatsapp" label="contato" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-5 font-bold text-whatsapp-foreground"><WhatsAppIcon className="h-5 w-5" /> WhatsApp</Out>
              <Out href={LINKS.instagram} event="click_instagram" label="contato" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-muted px-5 font-bold"><Instagram className="h-5 w-5 text-primary" /> Instagram</Out>
              <Out href={LINKS.menu} event="click_cardapio" label="contato" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-fire px-5 font-bold text-primary-foreground"><UtensilsCrossed className="h-5 w-5" /> Cardápio</Out>
            </div>
          </div>
          <Out href={LINKS.maps} event="click_localizacao" label="mapa" className="group relative flex min-h-80 flex-col items-center justify-center gap-4 border-t border-border bg-muted p-8 text-center md:border-l md:border-t-0">
            <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:scale-110"><MapPin className="h-10 w-10" /></span>
            <span className="font-display text-3xl uppercase">Como chegar</span>
            <span className="text-muted-foreground">Toque para abrir a rota no Google Maps</span>
          </Out>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Pizzaria 77 · São José do Rio Preto – SP · CEP 15046-800
      </footer>

      {/* Floating WhatsApp (desktop) */}
      <Out href={LINKS.whatsappMsg} event="click_whatsapp" label="flutuante" ariaLabel="Pedir pelo WhatsApp" className="fixed bottom-6 right-6 z-50 hidden md:inline-flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-glow transition-transform hover:scale-110">
        <WhatsAppIcon className="h-8 w-8" />
      </Out>

      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-background/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <Out href={LINKS.menu} event="click_cardapio" label="barra_mobile" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-fire font-extrabold uppercase text-primary-foreground"><UtensilsCrossed className="h-5 w-5" /> Cardápio</Out>
        <Out href={LINKS.whatsappMsg} event="click_whatsapp" label="barra_mobile" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-whatsapp font-extrabold uppercase text-whatsapp-foreground"><WhatsAppIcon className="h-5 w-5" /> WhatsApp</Out>
      </div>
    </div>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-10 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-secondary">{kicker}</p>
      <h2 className="mt-2 font-display text-4xl uppercase sm:text-5xl">{title}</h2>
    </div>
  );
}

function ProductCard({ item, compact }: { item: Item; compact?: boolean }) {
  return (
    <a href={LINKS.menu} target="_blank" rel="noopener noreferrer" onClick={() => track("click_cardapio", item.name)} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/60">
      <div className="aspect-square overflow-hidden bg-muted">
        <img src={item.img} alt={`Pizza ${item.name} - Pizzaria 77`} loading="lazy" decoding="async" width={800} height={800} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className={compact ? "flex flex-1 flex-col p-3" : "flex flex-1 flex-col p-5"}>
        <h3 className={compact ? "font-display text-lg uppercase" : "font-display text-2xl uppercase tracking-wide"}>{item.name}</h3>
        <p className={compact ? "mt-1 line-clamp-2 text-xs text-muted-foreground" : "mt-1 text-sm text-muted-foreground"}>{item.desc}</p>
        <div className="mt-auto pt-4">
          <span className={compact ? "inline-flex w-full items-center justify-center rounded-full bg-primary py-2 text-xs font-extrabold uppercase text-primary-foreground" : "inline-flex w-full items-center justify-center rounded-full bg-primary py-3 text-sm font-extrabold uppercase tracking-wide text-primary-foreground transition-transform group-hover:scale-[1.02]"}>Quero essa! Pedir agora →</span>
        </div>
      </div>
    </a>
  );
}
