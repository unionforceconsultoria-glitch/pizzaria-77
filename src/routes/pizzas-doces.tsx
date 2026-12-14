import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Gift, UtensilsCrossed } from "lucide-react";
import {
  btnGold,
  btnMenu,
  Out,
  PageShell,
  ProductCard,
  SectionTitle,
  SubpageHero,
} from "@/components/SiteChrome";
import { HERO_IMG, LINKS, SWEETS } from "@/lib/menu";
import { buildRouteHead } from "@/lib/seo";

const SWEET_OG = SWEETS[0]?.img ?? HERO_IMG;

export const Route = createFileRoute("/pizzas-doces")({
  staticData: { sitemap: true },
  head: () =>
    buildRouteHead({
      path: "/pizzas-doces",
      title: "Pizzas Doces | Pizzaria 77 – São José do Rio Preto",
      description:
        "Peça pizzas doces irresistíveis na Pizzaria 77: Ninho com Nutella, Sensação, Prestígio e Banana Nevada. Confira fotos reais e peça pelo cardápio digital.",
      image: SWEET_OG,
    }),
  component: PizzasDocesPage,
});

function PizzasDocesPage() {
  return (
    <PageShell activePath="/pizzas-doces">
      <SubpageHero
        kicker="Sobremesa Perfeita · Fotos Reais"
        title="Pizzas Doces"
        highlight="Irresistíveis"
        description="Feche sua noite com chave de ouro: Ninho com Nutella, Sensação, Prestígio e Banana Nevada feitas com recheio caprichado e prontas para pedir online."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Out
            href={LINKS.menu}
            event="click_cardapio"
            label="sitelink_doces_hero"
            className={btnMenu}
          >
            <UtensilsCrossed className="h-5 w-5 shrink-0" />
            <span>Pedir pizza doce no cardápio</span>
            <ArrowRight className="h-5 w-5 shrink-0" />
          </Out>
          <Link
            to="/sabores"
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-border bg-card px-7 text-sm font-extrabold uppercase tracking-wide text-foreground transition-colors hover:border-secondary/60 hover:text-secondary"
          >
            Ver Pizzas Salgadas →
          </Link>
        </div>
      </SubpageHero>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <SectionTitle kicker="Direto do cardápio oficial" title="Escolha sua Pizza Doce" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SWEETS.map((sweet) => (
            <ProductCard key={sweet.name} item={sweet} />
          ))}
        </div>

        <div className="relative mt-12 overflow-hidden rounded-3xl border border-secondary/45 bg-festive p-7 shadow-2xl md:p-10">
          <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-secondary/45 bg-background/35 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-secondary">
                <Gift className="h-4 w-4" /> Pedido Completo
              </p>
              <h2 className="mt-3 font-display text-3xl uppercase leading-tight sm:text-4xl">
                Pizza salgada + doce + bebida gelada
              </h2>
              <p className="mt-2 max-w-2xl text-foreground/90">
                Monte seu pedido completo no cardápio digital: combine suas pizzas salgadas e doces
                com Coca-Cola, Guaraná, sucos naturais, cervejas e mais.
              </p>
            </div>
            <Out
              href={LINKS.menu}
              event="click_cardapio"
              label="sitelink_doces_combo"
              className={btnGold}
            >
              <UtensilsCrossed className="h-5 w-5" />
              <span>Montar meu pedido</span>
              <ArrowRight className="h-5 w-5" />
            </Out>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
