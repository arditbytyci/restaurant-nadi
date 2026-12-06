import type { Category } from "@/types/menu";

export const categories: Record<string, Category> = {
  antipasti: {
    id: "cat-01",
    title: "ANTIPASTI: L’INIZIO DEL VIAGGIO",
    desc: "I nostri antipasti sono le colonne portanti della tradizione: portiamo in tavola l'autenticità della cucina balcanica, fatta per essere condivisa. Godetevi questo inizio del viaggio.",
  },
  griglia: {
    id: "gri-01",
    title: "LA GRIGLIA",
    desc: "Il viaggio continua... portandovi a tavola i nostri piatti forti: carni selezionate e succose, con sapori intensi e il valore della condivisione.",
  },
  segreti: {
    id: "seg-01",
    title: "I SEGRETI DEL VILLAGGIO",
    desc: "Piatti tradizionali cotti al forno, serviti in terracotta calda. Perfetti da abbinare alla carne per un'esperienza completa.",
    sides: [
      { name: "PATATE FRITTE", price: 4.5 },
      { name: "DIPPERS", price: 5 },
      { name: "VERDURE GRIGLIATE", price: 5 },
    ],
  },
  hamburger: {
    id: "hm-01",
    title: "I NOSTRI HAMBURGER",
    desc: "Un viaggio tra i classici, con il tocco autentico della nostra cucina.",
  },
  pite: {
    id: "pite-01",
    title: "IL PITE",
    desc: "Più di una torta salata: sottili strati di sfoglia tirata a mano e fatta in casa.",
    note: "(Pite artigianale: disponibilità fino ad esaurimento).",
  },
  stufati: {
    id: "stf-01",
    title: "STUFATI (I TESORI DELLA COTTURA LENTA)",
    desc: "Il fuoco lento trasforma ingredienti semplici in capolavori di sapore. Piatti caldi e avvolgenti.",
  },
  bambini: {
    id: "bmb-01",
    title: "MENÙ BAMBINI",
    extras: [
      { name: "SALSA NADI", price: 1.5 },
      { name: "SALSA AJVAR", price: 1.5 },
    ],
  },
  salads: {
    id: "sld-01",
    title: "LE NOSTRE INSALATE: IL RESPIRO DELL'ORTO",
  },
  desserts: {
    id: "dsrt-01",
    title: "DOLCI",
  },

  draftBeer: {
    id: "dbeer-01",
    title: "LE NOSTRE BIRRE ALLA SPINA",
    desc: "Fresche, dissetanti e perfette per accompagnare i sapori decisi della nostra griglia.",
  },
  bottleBeer: {
    id: "bbeer-02",
    title: "LE NOSTRE BIRRE IN BOTTIGLIA",
    desc: "Birre bionde (33 cl)",
  },
  drinks: {
    id: "drk-01",
    title: "LE BIBITE",
  },
  aperitivi: {
    id: "appr-01",
    title: "APERITIVI & DRINK",
  },
  caffe: {
    id: "cffe-01",
    title: "CAFFETTERIA",
  },
  grappe: {
    id: "grpp-01",
    title: "GRAPPE & DISTILLATI",
  },
  vinoSDC: {
    id: "vsdc-01",
    title: "VINO SFUSO DELLA CASA",
    desc: "Bianco, Rosso o Frizzante",
  },
  vinoRossi: {
    id: "vr-01",
    title: "I NOSTRI VINI ROSSI",
  },
  vinoBianchi: {
    id: "vb-01",
    title: "I NOSTRI VINI BIANCHI",
  },
  bollicine: {
    id: "bol-01",
    title: "LE NOSTRE BOLLICINE",
  },
};
