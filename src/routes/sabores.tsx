import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, UtensilsCrossed } from "lucide-react";
import {
  btnMenu,
  Out,
  PageShell,
  ProductCard,
  SectionTitle,
  SubpageHero,
} from "@/components/SiteChrome";
import { HERO_IMG, LINKS, PIZZAS } from "@/lib/menu";
import { buildRouteHead } from "@/lib/seo";

export const Route = createFileRoute("/sabores")({
  staticData: { sitemap: true },
  head: () =>
    buildRouteHead({
      path: "/sabores",
      title: "Sabores de Pizzas Salgadas | Pizzaria 77 – São José do Rio Preto",
      description:
        "Confira os sabores de pizzas salgadas da Pizzaria 77: Carijó, Costela, Calabresa Top, 4 Queijos, Brócolis com Bacon e mais de 30 opções no cardápio digital.",
      image: HERO_IMG,
    }),
  component: SaboresPage,
});

function SaboresPage() {
  return (
    <PageShell activePath="/sabores">
      <SubpageHero
        kicker="Pizzas Salgadas · Fotos Reais"
        title="Escolha seu sabor"
        highlight="favorito"
        description="Pizzas bem recheadas, massa leve e sabor marcante em cada fatia. Toque em qualquer sabor abaixo para abrir diretamente o cardápio digital oficial da Pizzaria 77."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Out
            href={LINKS.menu}
            event="click_cardapio"
            label="sitelink_sabores_hero"
            className={btnMenu}
          >
            <UtensilsCrossed className="h-5 w-5 shrink-0" />
            <span>Ver todos os sabores e pedir</span>
            <ArrowRight className="h-5 w-5 shrink-0" />
          </Out>
          <Link
            to="/pizzas-doces"
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-secondary/40 bg-card px-7 text-sm font-extrabold uppercase tracking-wide text-secondary transition-colors hover:bg-secondary hover:text-secondary-foreground"
          >
            Ver Pizzas Doces →
          </Link>
        </div>
      </SubpageHero>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <SectionTitle
          kicker="Direto do cardápio oficial"
          title="Nossas Pizzas Salgadas"
          subtitle="Todas as fotos e ingredientes abaixo vêm diretamente do nosso cardápio digital."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PIZZAS.map((pizza) => (
            <ProductCard key={pizza.name} item={pizza} />
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-secondary/30 bg-card/85 p-7 text-center md:p-10">
          <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-secondary">
            <Sparkles className="h-4 w-4" /> Mais de 30 sabores no cardápio digital
          </p>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            Veja o cardápio completo com todos os sabores salgados, doces e bebidas geladas e
            finalize seu pedido em minutos.
          </p>
          <div className="mt-6 flex justify-center">
            <Out
              href={LINKS.menu}
              event="click_cardapio"
              label="sitelink_sabores_footer"
              className={btnMenu}
            >
              <UtensilsCrossed className="h-5 w-5" />
              <span>Abrir cardápio digital completo</span>
              <ArrowRight className="h-5 w-5" />
            </Out>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
