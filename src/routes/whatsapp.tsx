import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Bike, Clock, MessageCircle, UtensilsCrossed } from "lucide-react";
import { btnMenu, btnWa, FaqSection, Out, PageShell, SubpageHero } from "@/components/SiteChrome";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { HERO_IMG, LINKS } from "@/lib/menu";
import { buildRouteHead, type FaqItem } from "@/lib/seo";

const WHATSAPP_FAQS: FaqItem[] = [
  {
    question: "Qual é o WhatsApp oficial da Pizzaria 77?",
    answer:
      "O número oficial de atendimento da Pizzaria 77 em São José do Rio Preto é (17) 99717-7977. Basta clicar em 'Chamar no WhatsApp agora' para abrir a conversa.",
  },
  {
    question: "É melhor pedir pelo WhatsApp ou pelo Cardápio Digital?",
    answer:
      "Os dois canais são oficiais! Pelo Cardápio Digital você vê todas as fotos reais, mais de 30 sabores e finaliza o pedido na hora; pelo WhatsApp você tira dúvidas diretamente com nossa equipe.",
  },
  {
    question: "Posso pedir entrega ou retirada pelo WhatsApp?",
    answer:
      "Sim! Informando seu endereço em São José do Rio Preto ou escolhendo retirada na Av. Augusto Buffulin, 377 – Jardim Nunes, atendemos nas duas modalidades.",
  },
  {
    question: "Onde consulto o cardápio completo antes de chamar no WhatsApp?",
    answer:
      "Toque em 'Abrir Cardápio Digital' nesta página para visualizar todas as pizzas salgadas, doces e bebidas geladas disponíveis.",
  },
];

export const Route = createFileRoute("/whatsapp")({
  staticData: { sitemap: true },
  head: () =>
    buildRouteHead({
      path: "/whatsapp",
      title: "Pedir pelo WhatsApp | Pizzaria 77 – São José do Rio Preto",
      description:
        "Fale direto com a Pizzaria 77 pelo WhatsApp (17) 99717-7977 ou acesse nosso cardápio digital oficial para fazer seu pedido online em São José do Rio Preto.",
      image: HERO_IMG,
      breadcrumbs: [
        { name: "Início", path: "/" },
        { name: "Pedir pelo WhatsApp", path: "/whatsapp" },
      ],
      faqs: WHATSAPP_FAQS,
    }),
  component: WhatsAppPage,
});

function WhatsAppPage() {
  return (
    <PageShell activePath="/whatsapp">
      <SubpageHero
        kicker="Atendimento Direto · São José do Rio Preto"
        title="Peça pelo"
        highlight="WhatsApp"
        description="Prefere tirar uma dúvida ou fazer seu pedido direto com nossa equipe? Chame no WhatsApp oficial (17) 99717-7977 ou monte seu pedido em segundos pelo cardápio digital."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Out
            href={LINKS.whatsappMsg}
            event="click_whatsapp"
            label="sitelink_whatsapp_hero"
            className={btnWa}
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span>Chamar no WhatsApp agora</span>
            <ArrowRight className="h-5 w-5 shrink-0" />
          </Out>
          <Out
            href={LINKS.menu}
            event="click_cardapio"
            label="sitelink_whatsapp_cardapio"
            className={btnMenu}
          >
            <UtensilsCrossed className="h-5 w-5 shrink-0" />
            <span>Ir para o Cardápio Digital</span>
          </Out>
        </div>
      </SubpageHero>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl border border-whatsapp/35 bg-card p-8">
            <div>
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-whatsapp/20 text-whatsapp">
                <MessageCircle className="h-7 w-7" />
              </span>
              <h2 className="mt-5 font-display text-3xl uppercase">WhatsApp Oficial</h2>
              <p className="mt-2 text-2xl font-extrabold text-secondary">(17) 99717-7977</p>
              <p className="mt-3 text-muted-foreground">
                Clique abaixo para iniciar a conversa com mensagem pronta e falar direto com a
                equipe da Pizzaria 77.
              </p>
            </div>
            <div className="mt-7">
              <Out
                href={LINKS.whatsappMsg}
                event="click_whatsapp"
                label="sitelink_whatsapp_card"
                className={`${btnWa} w-full`}
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Iniciar conversa no WhatsApp</span>
              </Out>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-secondary/35 bg-festive p-8">
            <div>
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-secondary/40 bg-secondary/10 text-secondary">
                <UtensilsCrossed className="h-7 w-7" />
              </span>
              <h2 className="mt-5 font-display text-3xl uppercase">
                Mais rápido pelo Cardápio Digital
              </h2>
              <p className="mt-3 text-foreground/85">
                Veja todas as fotos reais, mais de 30 sabores de pizzas salgadas, doces e bebidas
                geladas e finalize seu pedido em 1 clique sem aguardar resposta.
              </p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Bike className="h-4 w-4 text-secondary" /> Entrega e retirada
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-secondary" /> 40–90 min
                </span>
              </div>
            </div>
            <div className="mt-7">
              <Out
                href={LINKS.menu}
                event="click_cardapio"
                label="sitelink_whatsapp_card_menu"
                className={`${btnMenu} w-full`}
              >
                <UtensilsCrossed className="h-5 w-5" />
                <span>Abrir Cardápio Digital</span>
                <ArrowRight className="h-5 w-5" />
              </Out>
            </div>
          </div>
        </div>
      </section>

      <FaqSection title="Dúvidas sobre pedidos pelo WhatsApp" items={WHATSAPP_FAQS} />
    </PageShell>
  );
}
