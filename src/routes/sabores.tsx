import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, UtensilsCrossed } from "lucide-react";
import {
  btnMenu,
  FaqSection,
  Out,
  PageShell,
  ProductCard,
  SectionTitle,
  SubpageHero,
} from "@/components/SiteChrome";
import { HERO_IMG, LINKS, PIZZAS } from "@/lib/menu";
import { buildRouteHead, type FaqItem } from "@/lib/seo";

const SABORES_FAQS: FaqItem[] = [
  {
    question: "As fotos dos sabores de pizza são reais?",
    answer:
      "Sim! Todas as fotografias exibidas no site vêm diretamente do cardápio digital oficial da Pizzaria 77 em São José do Rio Preto.",
  },
  {
    question: "Existem outros sabores salgados além dos 12 desta página?",
    answer:
      "Sim. No cardápio digital oficial você encontra mais de 30 sabores de pizzas salgadas, além de pizzas doces e bebidas geladas.",
  },
  {
    question: "Como faço para ver os ingredientes e valores atualizados?",
    answer:
      "Clique em qualquer pizza desta página ou no botão 'Abrir cardápio digital completo' para conferir os tamanhos, ingredientes e valores atualizados em tempo real.",
  },
  {
    question: "A Pizzaria 77 entrega na Zona Norte de São José do Rio Preto?",
    answer:
      "Sim! Nossa sede fica na Av. Augusto Buffulin, 377 – Jardim Nunes, com opção de entrega em São José do Rio Preto e retirada no balcão.",
  },
];

export const Route = createFileRoute("/sabores")({
  staticData: { sitemap: true },
  head: () =>
    buildRouteHead({
      path: "/sabores",
      title: "Sabores de Pizza | Pizzaria 77 em São José do Rio Preto",
      description:
        "Confira os sabores de pizzas salgadas da Pizzaria 77: Carijó, Costela, Calabresa Top, 4 Queijos, Brócolis com Bacon e mais de 30 opções no cardápio digital.",
      image: HERO_IMG,
      includeSchema: true,
      breadcrumbs: [
        { name: "Início", path: "/" },
        { name: "Sabores de Pizza", path: "/sabores" },
      ],
      faqs: SABORES_FAQS,
    }),
  component: SaboresPage,
});

function SaboresPage() {
  return (
    <PageShell activePath="/sabores">
      <SubpageHero
        kicker="Pizzas Salgadas · Fotos Reais"
        title="Sabores de Pizza"
        highlight="Pizzaria 77"
        description="Pizzas bem recheadas, massa leve e sabor marcante em São José do Rio Preto. Toque em qualquer sabor abaixo para abrir diretamente o cardápio digital oficial."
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

      <FaqSection title="Dúvidas sobre nossos sabores salgados" items={SABORES_FAQS} />
    </PageShell>
  );
}
