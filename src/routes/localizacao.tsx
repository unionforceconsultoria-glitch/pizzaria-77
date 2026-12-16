import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Bike, Clock, Instagram, MapPin, Star, UtensilsCrossed } from "lucide-react";
import logo from "@/assets/pizzaria77-logo.png.asset.json";
import {
  btnMenu,
  FaqSection,
  Out,
  PageShell,
  SectionTitle,
  SubpageHero,
} from "@/components/SiteChrome";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { HERO_IMG, LINKS } from "@/lib/menu";
import { buildRouteHead, type FaqItem } from "@/lib/seo";

const LOCALIZACAO_FAQS: FaqItem[] = [
  {
    question: "Qual é o endereço completo da Pizzaria 77?",
    answer:
      "Estamos na Av. Augusto Buffulin, 377 – Jardim Nunes, São José do Rio Preto – SP, CEP 15046-800.",
  },
  {
    question: "Posso retirar meu pedido diretamente na pizzaria?",
    answer:
      "Sim! Você pode fazer o pedido online pelo cardápio digital ou pelo WhatsApp (17) 99717-7977 e escolher a opção de retirada no balcão.",
  },
  {
    question: "Qual é o tempo médio de entrega em São José do Rio Preto?",
    answer:
      "O tempo estimado de preparo e entrega é de 40 a 90 minutos, dependendo do movimento do dia e do endereço informado no pedido.",
  },
  {
    question: "Como abrir a rota até a Pizzaria 77 no celular?",
    answer:
      "Toque em 'Abrir rota no Google Maps' nesta página para traçar o trajeto exato até a Av. Augusto Buffulin, 377 no Jardim Nunes.",
  },
];

export const Route = createFileRoute("/localizacao")({
  staticData: { sitemap: true },
  head: () =>
    buildRouteHead({
      path: "/localizacao",
      title: "Endereço e Delivery | Pizzaria 77 – Jardim Nunes, Rio Preto",
      description:
        "Visite ou peça na Pizzaria 77: Av. Augusto Buffulin, 377 – Jardim Nunes, São José do Rio Preto – SP. Entrega e retirada rápida. Veja a rota no Google Maps.",
      image: HERO_IMG,
      includeSchema: true,
      breadcrumbs: [
        { name: "Início", path: "/" },
        { name: "Endereço e Entrega", path: "/localizacao" },
      ],
      faqs: LOCALIZACAO_FAQS,
    }),
  component: LocalizacaoPage,
});

function LocalizacaoPage() {
  return (
    <PageShell activePath="/localizacao">
      <SubpageHero
        kicker="Jardim Nunes · São José do Rio Preto – SP"
        title="Endereço e"
        highlight="Entrega"
        description="Estamos localizados na Av. Augusto Buffulin, 377 – Jardim Nunes, Zona Norte de São José do Rio Preto. Peça pelo cardápio digital para entrega na região ou retirada diretamente no balcão."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Out
            href={LINKS.maps}
            event="click_localizacao"
            label="sitelink_localizacao_hero"
            className={btnMenu}
          >
            <MapPin className="h-5 w-5 shrink-0" />
            <span>Abrir rota no Google Maps</span>
            <ArrowRight className="h-5 w-5 shrink-0" />
          </Out>
          <Out
            href={LINKS.menu}
            event="click_cardapio"
            label="sitelink_localizacao_cardapio"
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-secondary/45 bg-card px-7 text-sm font-extrabold uppercase tracking-wide text-secondary transition-colors hover:bg-secondary hover:text-secondary-foreground"
          >
            <UtensilsCrossed className="h-5 w-5" />
            <span>Pedir no cardápio</span>
          </Out>
        </div>
      </SubpageHero>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <SectionTitle
          kicker="Como chegar e pedir"
          title="Endereço Oficial no Jardim Nunes"
          subtitle="Confira nossos canais oficiais de atendimento, delivery e retirada em São José do Rio Preto."
        />
        <div className="grid overflow-hidden rounded-3xl border border-secondary/25 bg-card md:grid-cols-2">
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
              <strong>Pizzaria 77</strong>
              <br />
              Av. Augusto Buffulin, 377
              <br />
              Jardim Nunes · São José do Rio Preto – SP
              <br />
              CEP 15046-800
            </address>

            <div className="mt-5 space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <Bike className="h-4 w-4 text-secondary" /> Entrega e retirada no local
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-secondary" /> Tempo estimado: 40–90 min
              </p>
              <p className="font-semibold text-secondary">WhatsApp: (17) 99717-7977</p>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <Out
                href={LINKS.menu}
                event="click_cardapio"
                label="sitelink_localizacao_card"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-fire px-5 font-extrabold uppercase text-primary-foreground shadow-glow"
              >
                <UtensilsCrossed className="h-5 w-5" /> Cardápio
              </Out>
              <Out
                href={LINKS.whatsappMsg}
                event="click_whatsapp"
                label="sitelink_localizacao_card"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-5 font-extrabold uppercase text-whatsapp-foreground"
              >
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp
              </Out>
              <Out
                href={LINKS.maps}
                event="click_localizacao"
                label="sitelink_localizacao_card"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-muted px-5 font-bold transition-colors hover:border-secondary/50"
              >
                <MapPin className="h-5 w-5 text-secondary" /> Google Maps
              </Out>
              <Out
                href={LINKS.instagram}
                event="click_instagram"
                label="sitelink_localizacao_card"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-muted px-5 font-bold transition-colors hover:border-secondary/50"
              >
                <Instagram className="h-5 w-5 text-secondary" /> Instagram
              </Out>
            </div>
          </div>

          <div className="flex flex-col justify-between border-t border-border bg-muted/45 p-8 md:border-l md:border-t-0 md:p-10">
            <Out
              href={LINKS.maps}
              event="click_localizacao"
              label="sitelink_localizacao_mapa"
              className="group flex flex-1 flex-col items-center justify-center gap-4 py-8 text-center"
            >
              <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-fire text-primary-foreground shadow-glow ring-4 ring-secondary/30 transition-transform group-hover:scale-110">
                <MapPin className="h-10 w-10" />
              </span>
              <span className="font-display text-3xl uppercase">Como chegar</span>
              <span className="max-w-xs text-sm text-muted-foreground">
                Toque para abrir a localização exata da Pizzaria 77 no Google Maps
              </span>
            </Out>

            <div className="mt-6 rounded-2xl border border-secondary/25 bg-card p-5 text-center">
              <div className="flex justify-center gap-1 text-secondary">
                {[0, 1, 2, 3, 4].map((n) => (
                  <Star key={n} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Veja as avaliações reais dos clientes da Pizzaria 77 no Google.
              </p>
              <a
                href={LINKS.reviews}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex text-xs font-extrabold uppercase tracking-wider text-secondary hover:underline"
              >
                Ver avaliações no Google →
              </a>
            </div>
          </div>
        </div>
      </section>

      <FaqSection title="Dúvidas sobre localização e delivery" items={LOCALIZACAO_FAQS} />
    </PageShell>
  );
}
