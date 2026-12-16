import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Gift, UtensilsCrossed } from "lucide-react";
import {
  btnGold,
  btnMenu,
  FaqSection,
  Out,
  PageShell,
  ProductCard,
  SectionTitle,
  SubpageHero,
} from "@/components/SiteChrome";
import { LINKS, SWEETS } from "@/lib/menu";
import { buildRouteHead, OG_DOCES_IMAGE, type FaqItem } from "@/lib/seo";

const DOCES_FAQS: FaqItem[] = [
  {
    question: "Quais sabores de pizzas doces a Pizzaria 77 oferece?",
    answer:
      "Entre os destaques do cardápio digital estão Ninho com Nutella, Sensação (chocolate ao leite com creme de morango), Prestígio (chocolate ao leite e coco) e Banana Nevada (banana, canela, açúcar de confeiteiro e chocolate branco).",
  },
  {
    question: "Posso pedir pizza doce junto com pizza salgada e bebida?",
    answer:
      "Sim! No cardápio digital oficial você monta o pedido completo adicionando pizzas salgadas, pizzas doces e bebidas geladas em um único carrinho.",
  },
  {
    question: "As pizzas doces estão disponíveis para delivery em Rio Preto?",
    answer:
      "Sim, todas as pizzas doces do cardápio digital podem ser pedidas para entrega em São José do Rio Preto ou retirada na Av. Augusto Buffulin, 377 – Jardim Nunes.",
  },
  {
    question: "Onde confiro os tamanhos e valores das pizzas doces?",
    answer:
      "Basta clicar em qualquer sabor acima ou no botão 'Pedir pizza doce no cardápio' para acessar o cardápio digital atualizado da Pizzaria 77.",
  },
];

export const Route = createFileRoute("/pizzas-doces")({
  staticData: { sitemap: true },
  head: () =>
    buildRouteHead({
      path: "/pizzas-doces",
      title: "Pizzas Doces | Pizzaria 77 – São José do Rio Preto",
      description:
        "Peça pizzas doces irresistíveis na Pizzaria 77: Ninho com Nutella, Sensação, Prestígio e Banana Nevada. Confira fotos reais e peça pelo cardápio digital.",
      image: OG_DOCES_IMAGE,
      imageAlt: "Pizzas Doces da Pizzaria 77 – Ninho com Nutella em São José do Rio Preto",
      breadcrumbs: [
        { name: "Início", path: "/" },
        { name: "Pizzas Doces", path: "/pizzas-doces" },
      ],
      faqs: DOCES_FAQS,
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
        description="Feche sua noite com chave de ouro em São José do Rio Preto: Ninho com Nutella, Sensação, Prestígio e Banana Nevada feitas com recheio caprichado e prontas para pedir online."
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

      <FaqSection title="Dúvidas sobre nossas Pizzas Doces" items={DOCES_FAQS} />
    </PageShell>
  );
}
