import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import {
  ArrowRight,
  Flame,
  Gift,
  Instagram,
  LayoutGrid,
  MapPin,
  Smartphone,
  Sparkles,
  Star,
  UtensilsCrossed,
  Wheat,
} from "lucide-react";
import logo from "@/assets/pizzaria77-logo.png.asset.json";
import sharePhoto from "@/assets/pizza-calabresa-compartilhamento.jpg.asset.json";
import { ChristmasHeroCarousel } from "@/components/ChristmasHeroCarousel";
import {
  btnGold,
  btnMenu,
  FaqSection,
  Out,
  PageShell,
  ProductCard,
  SectionTitle,
} from "@/components/SiteChrome";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { track } from "@/lib/analytics";
import { LINKS, PIZZAS, SWEETS } from "@/lib/menu";
import { buildRouteHead, type FaqItem } from "@/lib/seo";

const TITLE = "Pizzaria 77 | Peça sua Pizza em São José do Rio Preto";
const DESC =
  "Na Pizzaria 77 você encontra pizzas deliciosas, bem recheadas e uma variedade de sabores. Confira nosso cardápio digital e faça seu pedido!";

const HOME_FAQS: FaqItem[] = [
  {
    question: "Onde fica a Pizzaria 77 em São José do Rio Preto?",
    answer:
      "A Pizzaria 77 está localizada na Av. Augusto Buffulin, 377, no bairro Jardim Nunes, Zona Norte de São José do Rio Preto – SP (CEP 15046-800).",
  },
  {
    question: "Como fazer meu pedido na Pizzaria 77?",
    answer:
      "Você pode montar e finalizar seu pedido online em poucos minutos pelo nosso cardápio digital oficial ou falar diretamente pelo WhatsApp (17) 99717-7977.",
  },
  {
    question: "A Pizzaria 77 faz entrega e retirada no balcão?",
    answer:
      "Sim! Trabalhamos com delivery em São José do Rio Preto e retirada no local. O tempo médio estimado de preparo e entrega é de 40 a 90 minutos.",
  },
  {
    question: "Quais sabores de pizza a Pizzaria 77 oferece?",
    answer:
      "São mais de 30 sabores no cardápio digital, incluindo pizzas salgadas como Carijó, Costela, Calabresa Top, 4 Queijos e Brócolis com Bacon, além de pizzas doces como Ninho com Nutella, Sensação, Prestígio e Banana Nevada.",
  },
];

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () =>
    buildRouteHead({
      path: "/",
      title: TITLE,
      description: DESC,
      image: new URL(sharePhoto.url, "https://pizzaria77.com.br").href,
      includeSchema: true,
      faqs: HOME_FAQS,
    }),
  component: Index,
});

function Index() {
  const productsRef = useRef<HTMLElement>(null);

  useEffect(() => {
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
    <PageShell activePath="/">
      {/* Christmas Hero Carousel */}
      <ChristmasHeroCarousel />

      {/* Diferenciais */}
      <section className="mx-auto max-w-6xl px-4 py-14 md:py-16">
        <SectionTitle
          kicker="Pizzaria no Jardim Nunes · Rio Preto"
          title="Por que pedir na Pizzaria 77"
        />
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
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-secondary/30 bg-secondary/10 text-secondary">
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
          title="Sabores de Pizzas Salgadas em Rio Preto"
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
        <div className="relative overflow-hidden rounded-3xl border border-border bg-fire p-8 text-center text-primary-foreground shadow-glow md:p-14">
          <Instagram className="mx-auto h-12 w-12 text-primary-foreground" />
          <h2 className="mt-4 font-display text-4xl uppercase sm:text-5xl">
            Acompanhe a Pizzaria 77 no Instagram
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-primary-foreground/80">
            Novidades, sabores e bastidores no @pizzaria77rp.
          </p>
          <Out
            href={LINKS.instagram}
            event="click_instagram"
            label="secao"
            className="mt-7 inline-flex min-h-14 items-center gap-2 rounded-full bg-background px-8 font-extrabold uppercase text-foreground transition-transform hover:scale-[1.03]"
          >
            <Instagram className="h-5 w-5 text-secondary" /> Siga a Pizzaria 77
          </Out>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-12">
        <SectionTitle
          kicker="Localização e atendimento"
          title="Delivery e Retirada no Jardim Nunes"
        />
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

      {/* FAQ SEO Local */}
      <FaqSection title="Perguntas frequentes sobre a Pizzaria 77" items={HOME_FAQS} />
    </PageShell>
  );
}
