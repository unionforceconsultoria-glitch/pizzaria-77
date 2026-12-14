import { HERO_IMG, LINKS } from "@/lib/menu";

export const SITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Pizzaria 77",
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
  areaServed: "São José do Rio Preto",
};

const BASE_KEYWORDS =
  "Pizzaria em São José do Rio Preto, Pizza no Jardim Nunes, Delivery de pizza em Rio Preto, Pizzaria Zona Norte Rio Preto, Pedir pizza online, Pizzaria 77";

const DEFAULT_SITE_URL = "https://pizzaria77.com.br";

function resolveUrl(path: string): string {
  const rawBase =
    (import.meta.env["VITE_SITE_URL"] as string | undefined)?.trim() || DEFAULT_SITE_URL;
  const base = rawBase.replace(/\/+$/, "");
  return path === "/" ? `${base}/` : `${base}${path}`;
}

export function buildRouteHead({
  path,
  title,
  description,
  image = HERO_IMG,
  includeSchema = false,
}: {
  path: string;
  title: string;
  description: string;
  image?: string;
  includeSchema?: boolean;
}) {
  const url = resolveUrl(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: BASE_KEYWORDS },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: includeSchema
      ? [{ type: "application/ld+json", children: JSON.stringify(SITE_SCHEMA) }]
      : [],
  };
}
