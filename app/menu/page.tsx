"use client";

import { Container } from "@/components/layout/Container";
import MenuHeader from "./MenuHeader";
import FoodMenuContent from "./FoodMenuContent";
import { useState } from "react";
import DrinksMenuContent from "./DrinksMenuContent";
import { Footer } from "@/components/layout/Footer/Footer";
import AllergenLegend from "./AllergenLegend";
import { formatMenuPrice } from "./formatPrice";

const MenuPage: React.FC = () => {
  const [mode, setMode] = useState<"eat" | "drink">("eat");

  return (
    <div className="min-h-dvh bg-background relative py-8 ">
      <Container className="items-center justify-center flex flex-col gap-20 pt-[var(--header-height)] pb-16 sm:pb-20 lg:pb-28">
        <MenuHeader
          mode={mode}
          onToggle={() => setMode((prev) => (prev === "eat" ? "drink" : "eat"))}
        />

        <div className="w-full space-y-14 lg:space-y-20">
          <div className="space-y-1 text-center text-sm font-light lg:text-base">
            {mode === "eat" && (
              <p>
                <span aria-hidden="true">🥬 = </span>Piatti vegetariani.
              </p>
            )}
            <p>
              I numeri tra parentesi indicano gli allergeni. Consultare la
              legenda allergeni in fondo alla pagina.
            </p>
          </div>
          {mode === "eat" ? <FoodMenuContent /> : <DrinksMenuContent />}
          <div className="space-y-3 text-center text-sm leading-relaxed lg:text-base">
            <p className="font-semibold">COPERTO — {formatMenuPrice(2)}</p>
            <p>
              Per garantire continuità e qualità del servizio, alcune materie
              prime (ad esempio carni, prodotti a base di pollo, verdure e
              contorni) possono essere fresche oppure surgelate/congelate
              all’origine o in loco. Il personale è a disposizione per fornire
              informazioni dettagliate.
            </p>
          </div>
          <AllergenLegend />
        </div>
      </Container>
      <Footer />
    </div>
  );
};

export default MenuPage;
