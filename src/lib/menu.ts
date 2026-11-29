// Real data and photos from the official digital menu (alivhub.com.br/app/pizzaria77).
// Never replace these photos with generated or stock images.
const B = "https://objectstorage.sa-vinhedo-1.oraclecloud.com/n/axbirghaetgo/b/aliv-storage/o/menu/pizzaria77/";

export const LINKS = {
  menu: "https://alivhub.com.br/app/pizzaria77",
  whatsapp: "https://wa.me/5517997177977",
  whatsappMsg:
    "https://wa.me/5517997177977?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20Pizzaria%2077%20e%20gostaria%20de%20fazer%20um%20pedido.%20%F0%9F%8D%95",
  instagram: "https://www.instagram.com/pizzaria77rp/",
  maps: "https://maps.app.goo.gl/fZBhTsXVq4yNa77X9",
  mapsEmbed:
    "https://www.google.com/maps?q=Av.+Augusto+Buffulin,+377+-+Jardim+Nunes,+S%C3%A3o+Jos%C3%A9+do+Rio+Preto+-+SP&output=embed",
  reviews: "https://maps.app.goo.gl/fZBhTsXVq4yNa77X9",
} as const;

export const HERO_IMG = `${B}1790961538_Carij%C3%B3_(6).webp`;

export type Item = { name: string; desc: string; price: string; img: string };

export const PIZZAS: Item[] = [
  { name: "Carijó", desc: "Frango, Bacon, Tomate, Muçarela, Cheddar e Batata Palha.", price: "A partir de R$ 42,00", img: `${B}1790961538_Carij%C3%B3_(6).webp` },
  { name: "Calabresa Top", desc: "Muçarela, Calabresa, Parmesão, Provolone, Molho de Tomate, Orégano e Azeitonas Verdes.", price: "A partir de R$ 42,00", img: `${B}1790890985_Calabressa_Top_(1).webp` },
  { name: "4 Queijos", desc: "Muçarela, Parmesão, Cheddar e Requeijão. Acompanha Molho de Tomate, Orégano e Azeitonas.", price: "A partir de R$ 40,00", img: `${B}1790889743_4_Queijos_(1).webp` },
  { name: "Brócolis com Bacon", desc: "Muçarela, Brócolis, Bacon, Tomate Seco e Requeijão.", price: "A partir de R$ 48,00", img: `${B}1790890268_Brocolis_com_Bacon_(1).webp` },
  { name: "Costela", desc: "Muçarela, Costela, Cebola, Tomate, Cheiro Verde e Alho Frito.", price: "A partir de R$ 42,00", img: `${B}1790961813_Costela_(6).webp` },
  { name: "Americana", desc: "Presunto, Ovo, Bacon, Cebola e Muçarela.", price: "A partir de R$ 42,00", img: `${B}1790889805_Americana_(3).webp` },
  { name: "Calabresa", desc: "Muçarela, Calabresa e Cebola. Acompanha Molho de Tomate, Orégano e Azeitonas.", price: "A partir de R$ 40,00", img: `${B}1790890398_Calabressa_(1).webp` },
  { name: "Cheese Palmito", desc: "Palmito, Cream Cheese, Muçarela e Tomate.", price: "A partir de R$ 40,00", img: `${B}1790961609_Chesse_Palmito_(3).webp` },
  { name: "Baiana", desc: "Muçarela, Calabresa, Pimenta Calabresa, Ovo, Cebola e Pimenta Biquinho.", price: "A partir de R$ 40,00", img: `${B}1790890066_Baiana_(1).webp` },
  { name: "3 Queijos", desc: "Muçarela, Requeijão, Provolone, Molho de Tomate e Azeitonas Verdes.", price: "A partir de R$ 40,00", img: `${B}1790027618_3_Queijos_(2).webp` },
  { name: "Calafrango", desc: "Muçarela, Calabresa e Frango.", price: "A partir de R$ 40,00", img: `${B}1790961415_Calafrango_(1).webp` },
  { name: "Brasileira", desc: "Muçarela, Calabresa, Milho, Palmito, Ovos e Cebola.", price: "A partir de R$ 40,00", img: `${B}1790890128_Brasileira_(1).webp` },
];

export const SWEETS: Item[] = [
  { name: "Ninho com Nutella", desc: "Nutella com cobertura de Creme de Leite Ninho.", price: "A partir de R$ 20,00", img: `${B}1791738111_ninho_com_nutell.webp` },
  { name: "Sensação", desc: "Chocolate ao Leite e delicioso Creme de Morango.", price: "A partir de R$ 20,00", img: `${B}1790964358_Esfirella_Sensa%C3%A7%C3%A3o_(2).webp` },
  { name: "Prestígio", desc: "Chocolate ao Leite e Coco.", price: "A partir de R$ 20,00", img: `${B}1790964254_Esfirella_Prestigio_(2).webp` },
  { name: "Banana Nevada", desc: "Banana, Açúcar de Confeiteiro, Canela e cobertura de chocolate branco.", price: "A partir de R$ 20,00", img: `${B}1791737541_banana_nevada.webp` },
];
