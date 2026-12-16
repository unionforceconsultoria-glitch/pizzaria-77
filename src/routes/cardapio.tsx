import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bike, CheckCircle2, Clock, Smartphone, UtensilsCrossed } from "lucide-react";
import {
  btnMenu,
  FaqSection,
  Out,
  PageShell,
  ProductCard,
  SectionTitle,
  SubpageHero,
} from "@/components/SiteChrome";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { HERO_IMG, LINKS, PIZZAS, SWEETS } from "@/lib/menu";
import { buildRouteHead, type FaqItem } from "@/lib/seo";

const CARDAPIO_FAQS: FaqItem[] = [
  {
    question: "Como acessar o cardápio digital da Pizzaria 77?",
    answer:
      "Basta tocar em qualquer botão 'Abrir cardápio e pedir' nesta página para abrir diretamente o cardápio digital oficial da Pizzaria 77 com todos os sabores atualizados.",
  },
  {
    question: "Quantos sabores estão disponíveis para pedir online?",
    answer:
      "Nosso cardápio digital conta com mais de 30 sabores entre pizzas salgadas, pizzas doces e bebidas geladas como refrigerantes, sucos naturais e cervejas.",
  },
  {
    question: "Posso escolher entre entrega e retirada pelo cardápio?",
    answer:
      "Sim! Ao finalizar seu pedido online, você escolhe se prefere entrega em São José do Rio Preto ou retirada na Av. Augusto Buffulin, 377 – Jardim Nunes.",
  },
  {
    question: "Qual o tempo estimado para entrega ou retirada?",
    answer:
      "O prazo médio estimado da Pizzaria 77 é de 40 a 90 minutos, variando conforme o movimento e a região de entrega em São José do Rio Preto.",
  },
];

export const Route = createFileRoute("/cardapio")({
  staticData: { sitemap: true },
  head: () =>
    buildRouteHead({
      path: "/cardapio",
      title: "Cardápio Digital | Pizzaria 77 – São José do Rio Preto",
      description:
        "Acesse o cardápio digital oficial da Pizzaria 77 em São José do Rio Preto. Mais de 30 sabores de pizzas salgadas, doces e bebidas para entrega ou retirada.",
      image: HERO_IMG,
      includeSchema: true,
      breadcrumbs: [
        { name: "Início", path: "/" },
        { name: "Cardápio Digital", path: "/cardapio" },
      ],
      faqs: CARDAPIO_FAQS,
    }),
  component: CardapioPage,
});

function CardapioPage() {
  const featured = [...PIZZAS.slice(0, 3), ...SWEETS.slice(0, 1)];

  return (
    <PageShell activePath="/cardapio">
      <SubpageHero
        kicker="Pedido Online Oficial"
        title="Cardápio Digital"
        highlight="Pizzaria 77"
        description="Escolha seus sabores favoritos entre mais de 30 opções de pizzas salgadas, pizzas doces e bebidas geladas. Pedido prático direto no cardápio digital oficial, sem filas."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Out
            href={LINKS.menu}
            event="click_cardapio"
            label="sitelink_cardapio_hero"
            className={btnMenu}
          >
            <UtensilsCrossed className="h-5 w-5 shrink-0" />
            <span>Abrir cardápio e pedir</span>
            <ArrowRight className="h-5 w-5 shrink-0" />
          </Out>
          <Out
            href={LINKS.whatsappMsg}
            event="click_whatsapp"
            label="sitelink_cardapio_hero"
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-whatsapp/40 bg-whatsapp/15 px-6 text-sm font-extrabold uppercase tracking-wide text-foreground transition-all hover:bg-whatsapp hover:text-whatsapp-foreground active:scale-95"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>Pedir pelo WhatsApp</span>
          </Out>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Bike className="h-4 w-4 text-secondary" /> Entrega e retirada
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-secondary" /> Tempo médio: 40–90 min
          </span>
        </div>
      </SubpageHero>

      {/* Como pedir em 3 passos */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <SectionTitle kicker="Rápido e sem complicação" title="Como fazer seu pedido online" />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              step: "01",
              icon: Smartphone,
              title: "Abra o cardápio digital",
              desc: "Toque no botão abaixo para ver todas as pizzas salgadas, doces e bebidas disponíveis.",
            },
            {
              step: "02",
              icon: CheckCircle2,
              title: "Monte sua pizza",
              desc: "Escolha os sabores favoritos, adicione pizzas doces e bebidas geladas ao seu pedido.",
            },
            {
              step: "03",
              icon: Bike,
              title: "Receba ou retire",
              desc: "Informe entrega em São José do Rio Preto ou retirada na Av. Augusto Buffulin, 377.",
            },
          ].map(({ step, icon: Icon, title, desc }) => (
            <div
              key={step}
              className="rounded-2xl border border-secondary/20 bg-card p-6 transition-all hover:border-secondary/50"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-secondary/30 bg-secondary/10 text-secondary">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-display text-3xl text-secondary/50">{step}</span>
              </div>
              <h3 className="mt-4 font-display text-2xl uppercase">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Prévia de sabores reais */}
      <section className="border-t border-secondary/15 bg-card/45 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle
            kicker="Fotos reais do cardápio"
            title="Alguns sabores que esperam por você"
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((item) => (
              <ProductCard key={item.name} item={item} compact />
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Out
              href={LINKS.menu}
              event="click_cardapio"
              label="sitelink_cardapio_footer"
              className={btnMenu}
            >
              <UtensilsCrossed className="h-5 w-5" />
              <span>Ver cardápio completo</span>
              <ArrowRight className="h-5 w-5" />
            </Out>
            <Link
              to="/sabores"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-border bg-card px-7 text-sm font-extrabold uppercase tracking-wide text-foreground transition-colors hover:border-secondary/60 hover:text-secondary"
            >
              Ver todas as salgadas
            </Link>
          </div>
        </div>
      </section>

      <FaqSection title="Dúvidas sobre o Cardápio Digital" items={CARDAPIO_FAQS} />
    </PageShell>
  );
}
