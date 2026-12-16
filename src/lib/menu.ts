// Real data and photos from the official digital menu (alivhub.com.br/app/pizzaria77).
// Never replace these photos with generated or stock images.
const B =
  "https://objectstorage.sa-vinhedo-1.oraclecloud.com/n/axbirghaetgo/b/aliv-storage/o/menu/pizzaria77/";

export const LINKS = {
  menu: "https://alivhub.com.br/app/pizzaria77",
  whatsapp: "https://wa.me/5517997177977",
  whatsappMsg:
    "https://wa.me/5517997177977?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20Pizzaria%2077%20e%20gostaria%20de%20fazer%20um%20pedido.%20%F0%9F%8D%95",
  instagram: "https://www.instagram.com/pizzaria77rp/",
  maps: "https://maps.app.goo.gl/fZBhTsXVq4yNa77X9",
  reviews: "https://maps.app.goo.gl/fZBhTsXVq4yNa77X9",
} as const;

export const HERO_IMG = `${B}1790961538_Carij%C3%B3_(6).webp`;

export type Item = { name: string; desc: string; img: string };

const CARIJO: Item = {
  name: "Carijó",
  desc: "Frango, Bacon, Tomate, Muçarela, Cheddar e Batata Palha.",
  img: `${B}1790961538_Carij%C3%B3_(6).webp`,
};
const CALABRESA_TOP: Item = {
  name: "Calabresa Top",
  desc: "Muçarela, Calabresa, Parmesão, Provolone, Molho de Tomate, Orégano e Azeitonas Verdes.",
  img: `${B}1790890985_Calabressa_Top_(1).webp`,
};
const COSTELA: Item = {
  name: "Costela",
  desc: "Muçarela, Costela, Cebola, Tomate, Cheiro Verde e Alho Frito.",
  img: `${B}1790961813_Costela_(6).webp`,
};
const NINHO_NUTELLA: Item = {
  name: "Ninho com Nutella",
  desc: "Nutella com cobertura de Creme de Leite Ninho.",
  img: `${B}1791738111_ninho_com_nutell.webp`,
};

export const PIZZAS: Item[] = [
  CARIJO,
  CALABRESA_TOP,
  {
    name: "4 Queijos",
    desc: "Muçarela, Parmesão, Cheddar e Requeijão. Acompanha Molho de Tomate, Orégano e Azeitonas.",
    img: `${B}1790889743_4_Queijos_(1).webp`,
  },
  {
    name: "Brócolis com Bacon",
    desc: "Muçarela, Brócolis, Bacon, Tomate Seco e Requeijão.",
    img: `${B}1790890268_Brocolis_com_Bacon_(1).webp`,
  },
  COSTELA,
  {
    name: "Americana",
    desc: "Presunto, Ovo, Bacon, Cebola e Muçarela.",
    img: `${B}1790889805_Americana_(3).webp`,
  },
  {
    name: "Calabresa",
    desc: "Muçarela, Calabresa e Cebola. Acompanha Molho de Tomate, Orégano e Azeitonas.",
    img: `${B}1790890398_Calabressa_(1).webp`,
  },
  {
    name: "Cheese Palmito",
    desc: "Palmito, Cream Cheese, Muçarela e Tomate.",
    img: `${B}1790961609_Chesse_Palmito_(3).webp`,
  },
  {
    name: "Baiana",
    desc: "Muçarela, Calabresa, Pimenta Calabresa, Ovo, Cebola e Pimenta Biquinho.",
    img: `${B}1790890066_Baiana_(1).webp`,
  },
  {
    name: "3 Queijos",
    desc: "Muçarela, Requeijão, Provolone, Molho de Tomate e Azeitonas Verdes.",
    img: `${B}1790027618_3_Queijos_(2).webp`,
  },
  {
    name: "Calafrango",
    desc: "Muçarela, Calabresa e Frango.",
    img: `${B}1790961415_Calafrango_(1).webp`,
  },
  {
    name: "Brasileira",
    desc: "Muçarela, Calabresa, Milho, Palmito, Ovos e Cebola.",
    img: `${B}1790890128_Brasileira_(1).webp`,
  },
];

export const SWEETS: Item[] = [
  NINHO_NUTELLA,
  {
    name: "Sensação",
    desc: "Chocolate ao Leite e delicioso Creme de Morango.",
    img: `${B}1790964358_Esfirella_Sensa%C3%A7%C3%A3o_(2).webp`,
  },
  {
    name: "Prestígio",
    desc: "Chocolate ao Leite e Coco.",
    img: `${B}1790964254_Esfirella_Prestigio_(2).webp`,
  },
  {
    name: "Banana Nevada",
    desc: "Banana, Açúcar de Confeiteiro, Canela e cobertura de chocolate branco.",
    img: `${B}1791737541_banana_nevada.webp`,
  },
];

export type ChristmasSlide = {
  id: string;
  tabLabel: string;
  badge: string;
  icon: "sparkles" | "gift" | "snowflake" | "flame";
  titleStart: string;
  titleHighlight: string;
  subtitle: string;
  ctaLabel: string;
  flavorName: string;
  flavorDesc: string;
  img: string;
};

export const CHRISTMAS_SLIDES: ChristmasSlide[] = [
  {
    id: "natal-pizza-77",
    tabLabel: "Especial de Natal",
    badge: "Especial de Natal · Pizzaria em São José do Rio Preto",
    icon: "sparkles",
    titleStart: "Natal com sabor de",
    titleHighlight: "Pizzaria 77!",
    subtitle:
      "Reúna a família e os amigos sem trabalho na cozinha. Pizzas bem recheadas, quentinhas e prontas para pedir em 1 clique.",
    ctaLabel: "Ver cardápio e pedir",
    flavorName: CARIJO.name,
    flavorDesc: CARIJO.desc,
    img: CARIJO.img,
  },
  {
    id: "confraternizacao",
    tabLabel: "Confraternização",
    badge: "Fim de Ano & Confraternizações",
    icon: "gift",
    titleStart: "Recheio caprichado",
    titleHighlight: "pra sua festa!",
    subtitle:
      "Da Costela à Calabresa Top: mais de 30 sabores no cardápio digital para agradar toda a mesa nas festas de dezembro.",
    ctaLabel: "Escolher sabores agora",
    flavorName: COSTELA.name,
    flavorDesc: COSTELA.desc,
    img: COSTELA.img,
  },
  {
    id: "doces-natal",
    tabLabel: "Pizzas Doces",
    badge: "Sobremesa Perfeita de Natal",
    icon: "snowflake",
    titleStart: "Feche a noite com",
    titleHighlight: "pizza doce!",
    subtitle:
      "Ninho com Nutella, Sensação, Prestígio e Banana Nevada: o toque doce irresistível para sua noite de fim de ano.",
    ctaLabel: "Pedir pizza doce",
    flavorName: NINHO_NUTELLA.name,
    flavorDesc: NINHO_NUTELLA.desc,
    img: NINHO_NUTELLA.img,
  },
  {
    id: "pedido-rapido",
    tabLabel: "Peça Online",
    badge: "Entrega e Retirada · Jardim Nunes",
    icon: "flame",
    titleStart: "Hoje é dia de",
    titleHighlight: "Pizza 77!",
    subtitle:
      "Escolha sua pizza salgada, adicione uma doce e bebidas geladas direto no nosso cardápio digital em poucos minutos.",
    ctaLabel: "Abrir cardápio digital",
    flavorName: CALABRESA_TOP.name,
    flavorDesc: CALABRESA_TOP.desc,
    img: CALABRESA_TOP.img,
  },
];
