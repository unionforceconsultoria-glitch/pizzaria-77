import { HERO_IMG, LINKS, PIZZAS, SWEETS } from "@/lib/menu";

const DEFAULT_SITE_URL = "https://pizzaria77.com.br";

export const OG_MAIN_IMAGE = "/og-pizzaria77.jpg?v=2";
export const OG_DOCES_IMAGE = "/og-pizzas-doces.jpg?v=2";

export type FaqItem = {
  question: string;
  answer: string;
};

export type BreadcrumbItem = {
  name: string;
  path: string;
};

function resolveUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const rawBase =
    (import.meta.env["VITE_SITE_URL"] as string | undefined)?.trim() || DEFAULT_SITE_URL;
  const base = rawBase.replace(/\/+$/, "");
  return path === "/" ? `${base}/` : `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export const SITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${DEFAULT_SITE_URL}/#restaurant`,
  name: "Pizzaria 77",
  url: `${DEFAULT_SITE_URL}/`,
  image: [`${DEFAULT_SITE_URL}/og-pizzaria77.jpg`, HERO_IMG],
  logo: `${DEFAULT_SITE_URL}/favicon.png`,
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
  areaServed: {
    "@type": "City",
    name: "São José do Rio Preto",
  },
  hasMenu: {
    "@type": "Menu",
    name: "Cardápio Digital Pizzaria 77",
    url: LINKS.menu,
    hasMenuSection: [
      {
        "@type": "MenuSection",
        name: "Pizzas Salgadas",
        hasMenuItem: PIZZAS.map((item) => ({
          "@type": "MenuItem",
          name: item.name,
          description: item.desc,
          image: item.img,
        })),
      },
      {
        "@type": "MenuSection",
        name: "Pizzas Doces",
        hasMenuItem: SWEETS.map((item) => ({
          "@type": "MenuItem",
          name: item.name,
          description: item.desc,
          image: item.img,
        })),
      },
    ],
  },
};

function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: resolveUrl(item.path),
    })),
  };
}

function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

const BASE_KEYWORDS =
  "Pizzaria em São José do Rio Preto, Pizza no Jardim Nunes, Delivery de pizza em Rio Preto, Pizzaria Zona Norte Rio Preto, Pedir pizza online, Pizzaria 77";

export function buildRouteHead({
  path,
  title,
  description,
  image = OG_MAIN_IMAGE,
  imageAlt = "Pizzaria 77 – Pizzas bem recheadas em São José do Rio Preto",
  includeSchema = false,
  breadcrumbs,
  faqs,
}: {
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  includeSchema?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  faqs?: FaqItem[];
}) {
  const url = resolveUrl(path);
  const imageUrl = resolveUrl(image);
  const scripts: { type: string; children: string }[] = [];

  if (includeSchema) {
    scripts.push({ type: "application/ld+json", children: JSON.stringify(SITE_SCHEMA) });
  }
  if (breadcrumbs && breadcrumbs.length > 0) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify(buildBreadcrumbSchema(breadcrumbs)),
    });
  }
  if (faqs && faqs.length > 0) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify(buildFaqSchema(faqs)),
    });
  }

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: BASE_KEYWORDS },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: imageUrl },
      { property: "og:image:secure_url", content: imageUrl },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: imageUrl },
      { name: "twitter:image:alt", content: imageAlt },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts,
  };
}
