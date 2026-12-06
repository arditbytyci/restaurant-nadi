import type { MenuItem } from "@/types/menu";
import { categories } from "./categories";

export const drinkItems: MenuItem[] = [
  {
    id: "beer-01",
    name: "FORST PILS",
    size: {
      id: "sz-beer-01",
      sizes: [
        { label: "0.2L", price: 3.5 },
        { label: "0.4L", price: 5 },
        { label: "CARAFFA (1.5L)", price: 17 },
      ],
    },
    category: categories.draftBeer,
  },
  {
    id: "beer-02",
    name: "ICHNUSA NON FILTRATA",
    size: {
      id: "sz-beer-02",
      sizes: [
        { label: "0.2L", price: 4 },
        { label: "0.4L", price: 5.5 },
        { label: "CARAFFA (1.5L)", price: 19.5 },
      ],
    },
    category: categories.draftBeer,
  },
  {
    id: "beer-03",
    name: "FORST SIXTUS (ROSSA)",
    size: {
      id: "sz-beer-03",
      sizes: [
        { label: "0.2L", price: 4 },
        { label: "0.4L", price: 5.5 },
        { label: "CARAFFA (1.5L)", price: 19.5 },
      ],
    },
    category: categories.draftBeer,
  },
  {
    id: "beer-04",
    name: "KELLER BARCH (ARTIGIANALE)",
    size: {
      id: "sz-beer-04",
      sizes: [
        { label: "0.3L", price: 4.5 },
        { label: "0.5L", price: 6.5 },
        { label: "CARAFFA (1.5L)", price: 20.5 },
      ],
    },
    category: categories.draftBeer,
  },
  {
    id: "beer-05",
    name: "CANKARA IPA (ARTIGIANALE)",
    size: {
      id: "sz-beer-05",
      sizes: [
        { label: "0.2L", price: 4.5 },
        { label: "0.4L", price: 6.5 },
        { label: "CARAFFA (1.5L)", price: 22 },
      ],
    },
    category: categories.draftBeer,
  },

  {
    id: "bbeer-01",
    name: "BIRRA PEJA (KOSOVO)",
    price: 4.5,
    allergen: [1],
    category: categories.bottleBeer,
  },
  {
    id: "bbeer-02",
    name: "BIRRA KORÇA (ALBANIA)",
    price: 4.5,
    allergen: [1],
    category: categories.bottleBeer,
  },
  {
    id: "bbeer-06",
    name: "BIRRA TIRANA (ALBANIA)",
    price: 4.5,
    allergen: [1],
    category: categories.bottleBeer,
  },
  {
    id: "bbeer-04",
    name: "BIRRA LAŠKO (SLOVENIA)",
    price: 4.5,
    allergen: [1],
    category: categories.bottleBeer,
  },
  {
    id: "bbeer-05",
    name: "BIRRA HEINEKEN 0.0 (ANALCOLICA)",
    price: 4,
    allergen: [1],
    category: categories.bottleBeer,
  },

  {
    id: "nd-01",
    name: "ACQUA SAN BENEDETTO",
    size: {
      id: "sz-nd-01",
      sizes: [{ label: "(NATURALE / GASATA) - 0.75L", price: 3.5 }],
    },
    category: categories.drinks,
  },
  {
    id: "nd-04",
    name: "COCA COLA / COCA COLA ZERO",
    size: {
      id: "sz-nd-04",
      sizes: [{ label: "LATTINA", price: 3.5 }],
    },
    category: categories.drinks,
  },
  {
    id: "nd-03",
    name: "FANTA / SPRITE",
    size: {
      id: "sz-nd-03",
      sizes: [{ label: "LATTINA", price: 3.5 }],
    },
    category: categories.drinks,
  },
  {
    id: "nd-02",
    name: "THE SAN BENEDETTO",
    size: {
      id: "sz-nd-02",
      sizes: [{ label: "(LIMONE / PESCA) - LATTINA", price: 3.5 }],
    },
    category: categories.drinks,
  },
  {
    id: "nd-06",
    name: "SUCCHI",
    size: {
      id: "sz-nd-06",
      sizes: [{ label: "(MIRTILLO/PESCA / ALBICOCCA)", price: 3 }],
    },
    category: categories.drinks,
  },
  {
    id: "nd-07",
    name: "LEMONSODA",
    price: 3.5,
    category: categories.drinks,
  },
  {
    id: "nd-09",
    name: "FANTA EXOTIC",
    price: 3.5,
    category: categories.drinks,
  },
  {
    id: "nd-10",
    name: "JUPI ORANGE",
    price: 3.5,
    category: categories.drinks,
  },
  {
    id: "nd-11",
    name: "SCHWEPPES",
    price: 3.5,
    category: categories.drinks,
  },
  {
    id: "nd-12",
    name: "GOLDEN EAGLE",
    price: 3.5,
    category: categories.drinks,
  },
  {
    id: "nd-05",
    name: "TONICA SCHWEPPES",
    price: 3.5,
    category: categories.drinks,
  },
  {
    id: "nd-08",
    name: "RED BULL",
    size: {
      id: "sz-nd-08",
      sizes: [{ label: "LATTINA", price: 4.5 }],
    },
    category: categories.drinks,
  },

  {
    id: "apprt-01",
    name: "SPRITZ APEROL / SELECT",
    price: 4,
    category: categories.aperitivi,
  },
  {
    id: "apprt-02",
    name: "SPRITZ CAMPARI",
    price: 4,
    category: categories.aperitivi,
  },
  {
    id: "apprt-03",
    name: "PROSECCO D.O.C.G. (CALICE)",
    price: 4.5,
    category: categories.aperitivi,
  },
  {
    id: "apprt-04",
    name: "GINGER/CRODINO",
    price: 3.5,
    category: categories.aperitivi,
  },
  {
    id: "apprt-05",
    name: "GIN / VODKA PREMIUM",
    price: 10,
    category: categories.aperitivi,
  },
  {
    id: "apprt-06",
    name: "GIN / VODKA (BASE)",
    price: 8,
    category: categories.aperitivi,
  },
  {
    id: "apprt-07",
    name: "NEGRONI",
    price: 8,
    category: categories.aperitivi,
  },
  {
    id: "apprt-08",
    name: "AMERICANO",
    price: 8,
    category: categories.aperitivi,
  },
  {
    id: "apprt-09",
    name: "JACK DANIEL'S & COLA",
    price: 8,
    category: categories.aperitivi,
  },

  {
    id: "cff-01",
    name: "CAFFÈ ESPRESSO",
    price: 1.5,
    category: categories.caffe,
  },
  {
    id: "cff-02",
    name: "CAFFÈ MACCHIATO",
    price: 1.6,
    allergen: [7],
    category: categories.caffe,
  },
  {
    id: "cff-03",
    name: "CAFFÈ DECAFFEINATO",
    price: 1.6,
    category: categories.caffe,
  },
  {
    id: "cff-04",
    name: "MACCHIATONE",
    price: 1.7,
    category: categories.caffe,
  },
  {
    id: "cff-05",
    name: "CAPPUCCINO",
    price: 2,
    allergen: [7],
    category: categories.caffe,
  },
  {
    id: "cff-06",
    name: "LATTE MACCHIATO",
    price: 2.5,
    allergen: [7],
    category: categories.caffe,
  },
  {
    id: "cff-07",
    name: "CAFFÈ ORZO",
    price: 2.9,
    category: categories.caffe,
  },
  {
    id: "cff-08",
    name: "GINSENG",
    price: 1.5,
    category: categories.caffe,
  },
  {
    id: "cff-09",
    name: "CAFFÈ CORRETTO",
    price: 2.5,
    category: categories.caffe,
  },
  {
    id: "cff-10",
    name: "CAFFÈ TURCO",
    price: 2.5,
    category: categories.caffe,
  },
  {
    id: "cff-11",
    name: "QAJ (TÈ BALCANICO)",
    price: 2,
    category: categories.caffe,
  },

  {
    id: "grpp-01",
    name: "GRAPPA CANDOLINI",
    price: 4,
    category: categories.grappe,
  },
  {
    id: "grpp-02",
    name: "GRAPPA 903 BARRIQUE",
    price: 5.5,
    category: categories.grappe,
  },
  {
    id: "grpp-03",
    name: "STRAVECCHIO BRANCA",
    price: 5,
    category: categories.grappe,
  },
  {
    id: "grpp-04",
    name: "VECCHIA ROMAGNA",
    price: 4,
    category: categories.grappe,
  },
  {
    id: "grpp-05",
    name: "WHISKY JACK DANIEL'S",
    price: 6,
    category: categories.grappe,
  },
  {
    id: "grpp-06",
    name: "AMARI",
    price: 4,
    category: categories.grappe,
  },

  {
    id: "vsdc-01",
    name: "CALICE",
    price: 2,
    category: categories.vinoSDC,
  },
  {
    id: "vsdc-02",
    name: "CARAFFA 1/4 L",
    price: 3.5,
    category: categories.vinoSDC,
  },
  {
    id: "vsdc-03",
    name: "CARAFFA 1/2 L",
    price: 6,
    category: categories.vinoSDC,
  },
  {
    id: "vsdc-04",
    name: "CARAFFA 1 L",
    price: 11.5,
    category: categories.vinoSDC,
  },

  {
    id: "vr-01",
    name: "SAGRANTINO (TUDERNUM)",
    price: 55,
    category: categories.vinoRossi,
  },
  {
    id: "vr-02",
    name: "CHIANTI RISERVA (UGGIANO)",
    price: 35,
    category: categories.vinoRossi,
  },
  {
    id: "vr-03",
    name: "VALPOLICELLA (NICOLIS)",
    size: {
      id: "sz-vr-03",
      sizes: [
        { price: 24 },
        { label: "CALICE", price: 6 },
      ],
    },
    category: categories.vinoRossi,
  },
  {
    id: "vr-04",
    name: "ROSA ROSSA (PASSIONE SENTIMENTO)",
    size: {
      id: "sz-vr-04",
      sizes: [
        { price: 22 },
        { label: "CALICE", price: 5.5 },
      ],
    },
    category: categories.vinoRossi,
  },
  {
    id: "vr-05",
    name: "LAMBRUSCO (CHIARLI)",
    size: {
      id: "sz-vr-05",
      sizes: [
        { price: 20 },
        { label: "CALICE", price: 5 },
      ],
    },
    category: categories.vinoRossi,
  },
  {
    id: "vr-06",
    name: "PINOT / MERLOT (SOTTOVOCE BIO)",
    size: {
      id: "sz-vr-06",
      sizes: [
        { price: 18 },
        { label: "CALICE", price: 4.5 },
      ],
    },
    category: categories.vinoRossi,
  },
  {
    id: "vr-07",
    name: "CABERNET (SALMASO)",
    size: {
      id: "sz-05",
      sizes: [
        { price: 18 },
        { label: "CALICE", price: 4.5 },
      ],
    },
    category: categories.vinoRossi,
  },

  {
    id: "vb-01",
    name: "LUGANA ROVEGLIA (LOMBARDIA)",
    size: {
      id: "sz-06",
      sizes: [
        { price: 24 },
        { label: "CALICE", price: 6 },
      ],
    },
    category: categories.vinoBianchi,
  },
  {
    id: "vb-02",
    name: "PASSIONESENTIMENTO (BIANCO VENETO)",
    size: {
      id: "sz-07",
      sizes: [
        { price: 20 },
        { label: "CALICE", price: 5 },
      ],
    },
    category: categories.vinoBianchi,
  },
  {
    id: "vb-03",
    name: "SAUVIGNON SOTTOVOCE (VENETO BIO)",
    size: {
      id: "sz-08",
      sizes: [
        { price: 18 },
        { label: "CALICE", price: 4.5 },
      ],
    },
    category: categories.vinoBianchi,
  },

  {
    id: "bol-02",
    name: "FRANCIACORTA BRUT",
    size: {
      id: "sz-bol-02",
      sizes: [{ label: "BOTTIGLIA", price: 30 }],
    },
    category: categories.bollicine,
  },
  {
    id: "bol-03",
    name: "PROSECCO DOC EXTRA DRY",
    size: {
      id: "sz-bol-03",
      sizes: [
        { label: "BOTTIGLIA", price: 18 },
        { label: "CALICE", price: 4 },
      ],
    },
    category: categories.bollicine,
  },
  {
    id: "bol-04",
    name: "PROSECCO DOCG BRUT",
    size: {
      id: "sz-bol-04",
      sizes: [
        { label: "BOTTIGLIA", price: 25 },
        { label: "CALICE", price: 5 },
      ],
    },
    category: categories.bollicine,
  },
];
