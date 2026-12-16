import { Link } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Snowflake, Sparkles, UtensilsCrossed } from "lucide-react";
import logo from "@/assets/pizzaria77-logo.png.asset.json";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { initAnalytics, track, trackPageView, type ConversionEvent } from "@/lib/analytics";
import { LINKS, type Item } from "@/lib/menu";
import type { FaqItem } from "@/lib/seo";

export const btnMenu =
  "btn-shimmer inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-fire px-8 text-base font-extrabold uppercase tracking-wide text-primary-foreground shadow-glow ring-2 ring-secondary/40 transition-transform hover:scale-[1.03] active:scale-95";

export const btnGold =
  "btn-shimmer inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-gold px-8 text-base font-extrabold uppercase tracking-wide text-secondary-foreground shadow-gold transition-transform hover:scale-[1.03] active:scale-95";

export const btnWa =
  "inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-whatsapp px-8 text-base font-extrabold uppercase tracking-wide text-whatsapp-foreground shadow-lg transition-transform hover:scale-[1.03] active:scale-95";

export function Out({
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

export function PageShell({
  children,
  activePath,
}: {
  children: ReactNode;
  activePath: "/" | "/cardapio" | "/sabores" | "/pizzas-doces" | "/localizacao" | "/whatsapp";
}) {
  useEffect(() => {
    initAnalytics();
    trackPageView(activePath);
  }, [activePath]);

  const navItems: {
    to: "/cardapio" | "/sabores" | "/pizzas-doces" | "/localizacao" | "/whatsapp";
    label: string;
  }[] = [
    { to: "/cardapio", label: "Cardápio" },
    { to: "/sabores", label: "Sabores" },
    { to: "/pizzas-doces", label: "Pizzas Doces" },
    { to: "/localizacao", label: "Localização" },
    { to: "/whatsapp", label: "WhatsApp" },
  ];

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
            <Link to="/" aria-label="Pizzaria 77 - início" className="flex items-center gap-2">
              <img
                src={logo.url}
                alt="Pizzaria 77"
                width={688}
                height={430}
                className="h-11 w-auto"
              />
            </Link>

            <nav className="hidden items-center gap-6 text-sm font-bold text-muted-foreground md:flex">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={
                    activePath === item.to
                      ? "text-secondary"
                      : "transition-colors hover:text-secondary"
                  }
                >
                  {item.label}
                </Link>
              ))}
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

      <main>{children}</main>

      {/* Footer with internal sitelink navigation */}
      <footer className="border-t border-secondary/15 py-10 text-center text-sm text-muted-foreground">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-bold uppercase tracking-wider">
            <Link to="/" className="transition-colors hover:text-secondary">
              Início
            </Link>
            <Link to="/cardapio" className="transition-colors hover:text-secondary">
              Cardápio Digital
            </Link>
            <Link to="/sabores" className="transition-colors hover:text-secondary">
              Sabores
            </Link>
            <Link to="/pizzas-doces" className="transition-colors hover:text-secondary">
              Pizzas Doces
            </Link>
            <Link to="/localizacao" className="transition-colors hover:text-secondary">
              Localização
            </Link>
            <Link to="/whatsapp" className="transition-colors hover:text-secondary">
              WhatsApp
            </Link>
          </div>
          <p>
            © {new Date().getFullYear()} Pizzaria 77 · São José do Rio Preto – SP · CEP 15046-800
          </p>
        </div>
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

export function SubpageHero({
  kicker,
  title,
  highlight,
  description,
  children,
}: {
  kicker: string;
  title: string;
  highlight?: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-secondary/20 pt-28 pb-12 md:pt-32 md:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,oklch(1_0_0_/_7%),transparent_55%),radial-gradient(ellipse_at_bottom_right,oklch(0.86_0.11_85_/_11%),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-6xl px-4">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:text-secondary"
        >
          <ArrowLeft className="h-4 w-4" /> Voltar para o início
        </Link>

        <div className="max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-secondary/45 bg-secondary/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-secondary">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{kicker}</span>
          </p>
          <h1 className="font-display text-5xl uppercase leading-[0.94] tracking-tight sm:text-6xl lg:text-7xl">
            {title} {highlight && <span className="text-secondary">{highlight}</span>}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/85 sm:text-lg">
            {description}
          </p>
          {children && <div className="mt-7">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function SectionTitle({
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

export function FaqSection({
  kicker = "Dúvidas frequentes",
  title,
  items,
}: {
  kicker?: string;
  title: string;
  items: FaqItem[];
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <SectionTitle kicker={kicker} title={title} />
      <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
        {items.map((item) => (
          <article
            key={item.question}
            className="rounded-2xl border border-secondary/20 bg-card p-6 transition-colors hover:border-secondary/45"
          >
            <h3 className="font-display text-xl uppercase tracking-wide text-foreground">
              {item.question}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ProductCard({ item, compact }: { item: Item; compact?: boolean }) {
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
