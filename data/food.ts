import type { MenuItem } from "@/types/menu";
import { categories } from "./categories";

export const menuItems: MenuItem[] = [
  {
    id: "ant-01",
    name: "PEPERONI CON GJIZË",
    price: 7.5,
    allergen: [7],
    vegetarian: true,
    description: "Ricotta e panna amalgamate con formaggio tipico e peperoni dolci arrostiti.",
    category: categories.antipasti,
  },
  {
    id: "ant-02",
    name: "PEPERONI CON KAJMAK",
    price: 8,
    allergen: [7],
    vegetarian: true,
    description: "Ricotta e panna con Philadelphia amalgamate con peperoni dolci arrostiti.",
    category: categories.antipasti,
  },
  {
    id: "ant-03",
    name: "FLIJA",
    price: 8.5,
    allergen: [1, 7],
    vegetarian: true,
    description:
      "Strati sottili di pastella, spennellati con crema di yogurt e spezie. Accompagnata da yogurt bianco e mix di sottaceti.",
    category: categories.antipasti,
  },
  {
    id: "ant-07",
    name: "POGAQE (PANE TRADIZIONALE)",
    price: 7,
    allergen: [1, 7],
    vegetarian: true,
    description: "Pane tradizionale servito con Gjizë, Ajvar e Salsa Nadi.",
    category: categories.antipasti,
  },
  {
    id: "ant-04",
    name: "TARATOR",
    price: 5.5,
    allergen: [7],
    vegetarian: true,
    description: "Zuppa fredda con yogurt, cetrioli, aglio e aneto.",
    category: categories.antipasti,
  },
  {
    id: "ant-05",
    name: "BRUSCHETTA NADI",
    price: 7.5,
    allergen: [1, 6, 7, 8, 9, 10],
    description:
      "Fette di pane tostato accompagnate da peperoni con Gjizë, salsa Ajvar, Qebapa, Suxhuk e prosciutto affumicato di manzo.",
    category: categories.antipasti,
  },
  {
    id: "ant-06",
    name: "L'ORTO E IL PASCOLO (TURSHI)",
    price: 6.5,
    allergen: [7],
    vegetarian: true,
    description: "Verdure sottaceto accompagnate da formaggi tipici.",
    category: categories.antipasti,
  },
  {
    id: "ant-08",
    name: "ANTIPASTO NADI (PER DUE PERSONE)",
    price: 15,
    allergen: [1, 6, 7, 8, 9, 10],
    description:
      "Pensato per essere condiviso per due: un tagliere che racchiude le nostre specialità: Pite, Flija, Bruschette Nadi e Pogaqe. Accompagnato da Ajvar, Gjizë, Salsa Nadi, formaggi e sottaceti tipici.",
    category: categories.antipasti,
  },

  {
    id: "gri-01",
    name: "NADI GRILL MIX",
    price: 18,
    allergen: [1, 6, 7, 8, 9, 10],
    frozen: true,
    description:
      "5 Qebapa/Cevapcici artigianali, Suxhuk, Virshlle e petto di pollo serviti con patate fritte e salsa Ajvar.",
    category: categories.griglia,
  },
  {
    id: "gri-02",
    name: "QEBAPA / CEVAPCICI",
    size: {
      id: "sz-gri-02",
      sizes: [
        { label: "PORZIONE DA 7 PZ", price: 11.5 },
        { label: "PORZIONE DA 10 PZ", price: 14.5 },
      ],
    },
    allergen: [1, 6, 7, 9, 10],
    description:
      "Salsiccette tradizionali preparate artigianalmente, con due tagli selezionati di carne di manzo. Accompagnate da insalata di cappuccio e salsa Ajvar.",
    category: categories.griglia,
  },
  {
    id: "gri-04",
    name: "SALSICCIA DI CASA (SUXHUK)",
    price: 13.5,
    allergen: [1, 8, 9, 10],
    description:
      "Salsiccia balcanica sapientemente speziata e leggermente affumicata, accompagnata da insalata di cappuccio e salsa Ajvar.",
    category: categories.griglia,
  },
  {
    id: "gri-05",
    name: "PLJESKAVICA SHARRI (MEZZALUNA)",
    price: 15,
    allergen: [1, 6, 7, 9, 10],
    description:
      "Specialità artigianale di carne di manzo modellata a mano a forma di mezzaluna, ripiena di mozzarella e ricoperta da formaggio tipico grattugiato. Accompagnata da insalata di cappuccio e salsa Ajvar.",
    category: categories.griglia,
  },
  {
    id: "gri-06",
    name: "PLJESKAVICA",
    price: 13,
    allergen: [1, 6, 7, 9, 10],
    description:
      "Hamburger artigianale di manzo speziato, accompagnato da insalata di cappuccio e salsa Ajvar.",
    category: categories.griglia,
  },
  {
    id: "gri-07",
    name: "VIRSHLLE",
    price: 12.5,
    description:
      "Tipico Würstel di manzo leggermente piccante accompagnato da insalata di cappuccio e salsa Ajvar.",
    category: categories.griglia,
  },
  {
    id: "gri-08",
    name: "SCAMONE DI MANZO",
    price: 19.5,
    description: "Tagliata di scamone servita con patate fritte e salsa Ajvar.",
    category: categories.griglia,
  },
  {
    id: "gri-09",
    name: "TAGLIATA DI POLLO",
    price: 13.5,
    frozen: true,
    description: "Tenero petto di pollo alla griglia servito con patate fritte e salsa Ajvar.",
    category: categories.griglia,
  },
  {
    id: "gri-10",
    name: "TEGAMINO NADI",
    price: 14.5,
    allergen: [7],
    frozen: true,
    description:
      "Straccetti di pollo grigliati con un letto di salsa Gjizë, ultimati al forno accompagnato da patate fritte.",
    category: categories.griglia,
  },
  {
    id: "gri-11",
    name: "POLLETTO",
    size: {
      id: "sz-gri-11",
      sizes: [
        { price: 15.5 },
        { label: "MEZZA PORZIONE", price: 9.9 },
      ],
    },
    frozen: true,
    description: "Marinato e cotto lentamente al forno, accompagnato da patate fritte.",
    category: categories.griglia,
  },
  {
    id: "gri-12",
    name: "SOFRA NADI GRILL (PER DUE PERSONE)",
    price: 45,
    allergen: [1, 6, 7, 8, 9, 10],
    frozen: true,
    description:
      "La nostra selezione più ricca: 10 Qebapa artigianali, 2 Suxhuk, 2 Virshlle, 2 filetti di pollo e 2 tagli di scamone. Il tutto servito con verdure grigliate, Dippers e salse Gjizë, Ajvar e Nadi.",
    category: categories.griglia,
  },

  {
    id: "seg-01",
    name: "LA DOLCEZZA DEI POMODORI (TAVË ME DOMATE)",
    price: 5.5,
    vegetarian: true,
    description: "Pomodori, peperoni, riso, stufati al forno.",
    category: categories.segreti,
  },
  {
    id: "seg-02",
    name: "LA GENUINITÀ DELLE PATATE (TAVË ME KOMPIRA)",
    price: 5.5,
    vegetarian: true,
    description: "Patate, riso con spezie stufati al forno.",
    category: categories.segreti,
  },
  {
    id: "seg-03",
    name: "LA CREMOSITÀ DEL KAJMAK",
    price: 5,
    allergen: [7],
    vegetarian: true,
    description: "Ricotta e panna con Philadelphia amalgamate.",
    category: categories.segreti,
  },
  {
    id: "seg-04",
    name: "L'INTENSITÀ DEL GJIZË",
    price: 5,
    allergen: [7],
    vegetarian: true,
    description: "Ricotta e formaggio tipico amalgamato con panna.",
    category: categories.segreti,
  },

  {
    id: "bur-01",
    name: "NADI BURGER",
    price: 15.5,
    allergen: [1, 3, 6, 7, 9, 10],
    description:
      "Doppio hamburger di manzo preparato artigianalmente da noi, cheddar, peperoni e cipolla grigliata, uovo, pomodoro, insalata. Servito con patate Dippers e salsa Nadi.",
    category: categories.hamburger,
  },
  {
    id: "bur-02",
    name: "CLASSIC BURGER",
    price: 13.5,
    allergen: [1, 3, 6, 7, 9, 10],
    description:
      "Hamburger di manzo preparato artigianalmente da noi, cheddar fuso, insalata, pomodoro. Servito con patate fritte e salsa Nadi.",
    category: categories.hamburger,
  },
  {
    id: "bur-03",
    name: "PLJESKAVICA BURGER",
    price: 14.5,
    allergen: [1, 3, 6, 7, 9, 10],
    description:
      "Pane Lipinja con salsa Ajvar, hamburger di manzo preparato artigianalmente da noi, cavolo cappuccio, pomodoro, cetriolo e cipolla - verdure condite con aceto di mele - con salsa Nadi e patate fritte.",
    category: categories.hamburger,
  },
  {
    id: "bur-04",
    name: "PULBURGER",
    price: 13,
    allergen: [1, 3, 7],
    frozen: true,
    description:
      "Petto di pollo, cheddar, insalata, pomodoro, salsa maionese, salsa Nadi. Servito con patate fritte.",
    category: categories.hamburger,
  },
  {
    id: "bur-05",
    name: "CHICKEN BURGER",
    price: 12.5,
    allergen: [1, 3, 7],
    frozen: true,
    description:
      "Cotoletta di pollo, cheddar fuso, insalata, pomodoro, salsa Nadi. Servito con patate fritte.",
    category: categories.hamburger,
  },

  {
    id: "pit-01",
    name: "PITE CON RICOTTA (GJIZË)",
    price: 11.5,
    allergen: [1, 7],
    vegetarian: true,
    description: "Farcitura ricca a base di ricotta tipica.",
    category: categories.pite,
  },
  {
    id: "pit-02",
    name: "PITE CON SPINACI",
    price: 11.9,
    allergen: [1, 7],
    vegetarian: true,
    description: "Spinaci freschi con cipolla soffritta e Gjizë.",
    category: categories.pite,
  },
  {
    id: "pit-03",
    name: "PITE CON CARNE (MISH)",
    price: 13.5,
    allergen: [1, 7],
    description: "Manzo macinato con cipolla e spezie.",
    category: categories.pite,
  },
  {
    id: "pit-04",
    name: "PITE CON PORRI",
    price: 11.9,
    allergen: [1, 7],
    vegetarian: true,
    description: "Porri freschi stufati, cipolla soffritta e Gjizë.",
    category: categories.pite,
  },

  {
    id: "stu-01",
    name: "PASUL",
    price: 13,
    allergen: [1],
    description:
      "Lo stufato della tradizione familiare. Fagioli bianchi e carne affumicata artigianale cotti a fuoco lento. Un piatto genuino, dal sapore morbido.",
    category: categories.stufati,
  },
  {
    id: "stu-02",
    name: "GULLASH",
    price: 12.5,
    allergen: [1],
    description: "Carne di manzo stufata a fuoco lento tra spezie e aromi intensi.",
    category: categories.stufati,
  },

  {
    id: "kid-01",
    name: "MINI NADI (4 QEBAPA)",
    price: 7,
    allergen: [1, 6, 7, 9, 10],
    description: "Quattro piccoli cevapcici grigliati, serviti con patatine fritte.",
    category: categories.bambini,
  },
  {
    id: "kid-04",
    name: "MINI ITALIAN CHICKEN",
    price: 6.5,
    allergen: [1, 3, 7, 9],
    frozen: true,
    description:
      "Panino con cotoletta di pollo impanata, pomodoro, lattuga e maionese, accompagnato da patatine fritte.",
    category: categories.bambini,
  },
  {
    id: "kid-02",
    name: "MINI NUGGETS (5 PEZZI)",
    price: 6.5,
    allergen: [1, 3, 9],
    frozen: true,
    description: "Cinque croccanti nuggets di pollo serviti con patatine fritte.",
    category: categories.bambini,
  },
  {
    id: "kid-03",
    name: "MINI HAMBURGER",
    price: 6.5,
    allergen: [1, 6, 7, 9, 10],
    description:
      "Hamburger di manzo preparato artigianalmente da noi, formaggio fuso e patatine fritte.",
    category: categories.bambini,
  },

  {
    id: "sld-01",
    name: "INSALATA RUSTICA",
    size: {
      id: "sz-01",
      sizes: [
        { label: "SINGOLA", price: 5.5 },
        { label: "GRANDE", price: 11.5 },
      ],
    },
    allergen: [7, 9],
    description:
      "Una base ricca di pomodoro, cetriolo, lattuga, cipolla, peperoni e mais, completata da cubetti di formaggio saporito.",
    category: categories.salads,
  },
  {
    id: "sld-02",
    name: "SHOPE",
    size: {
      id: "sz-02",
      sizes: [
        { label: "SINGOLA", price: 5 },
        { label: "GRANDE", price: 10.8 },
      ],
    },
    allergen: [7, 9],
    description:
      "La classica insalata balcanica con pomodori, cetrioli, e una generosa pioggia di formaggio tipico grattugiato.",
    category: categories.salads,
  },
  {
    id: "sld-03",
    name: "CAVOLO CAPPUCCIO",
    size: {
      id: "sz-03",
      sizes: [
        { label: "SINGOLA", price: 5 },
        { label: "GRANDE", price: 10.5 },
      ],
    },
    allergen: [9, 12],
    description:
      "Cavolo bianco tagliato finemente, pomodori freschi e il condimento della tradizione con olio EVO e aceto.",
    category: categories.salads,
  },
  {
    id: "sld-04",
    name: "INSALATA COME A CASA",
    size: {
      id: "sz-04",
      sizes: [
        { label: "SINGOLA", price: 5 },
        { label: "GRANDE", price: 11.5 },
      ],
    },
    allergen: [9, 12],
    description:
      "Ortaggi freschi serviti al naturale, proprio come sulle tavole di una volta: pomodori, cetrioli, cipolla di Tropea, porro e peperoni. Servita senza condimento, con una ciotolina di sale.",
    category: categories.salads,
  },
  {
    id: "sld-05",
    name: "PETSALAT",
    price: 12.5,
    allergen: [3, 7, 10],
    frozen: true,
    description:
      "Un’insalata mista completa con tenero petto di pollo grigliato e l'accompagnamento con la salsa French.",
    category: categories.salads,
  },

  {
    id: "dsrt-01",
    name: "BAKLAVA",
    price: 6,
    allergen: [1, 3, 7, 8],
    description:
      "Sottili strati di pasta fillo artigianale, noci e miele. Un classico croccante e senza tempo.",
    category: categories.desserts,
  },
  {
    id: "dsrt-02",
    name: "TRILEQE",
    price: 5,
    allergen: [1, 3, 7],
    description:
      "Soffice pan di spagna bagnato ai tre latti con un goloso strato di caramello. Una nuvola vellutata.",
    category: categories.desserts,
  },
  {
    id: "dsrt-03",
    name: "DOLCE DELLA SETTIMANA",
    price: 5,
    allergen: [1, 3, 7, 8],
    description:
      "Dolce semplice e genuino che profuma di casa. Il calore della tradizione in ogni morso.",
    category: categories.desserts,
  },
];
