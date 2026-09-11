import type { Metadata } from "next";
import { PowerTypesArticlePage } from "../../../components/PowerTypesArticlePage";

export const metadata: Metadata = {
  title: "Rodzaje władzy w zarządzaniu projektami - 5 typów wpływu | PMbility",
  description:
    "Poznaj 5 rodzajów władzy lidera: formalną, referencyjną, ekspercką, nagradzającą i przymusu oraz ich zastosowanie w zarządzaniu projektami.",
  alternates: {
    canonical: "/pl/rodzaje-wladzy-w-zarzadzaniu-projektami-ktore-z-nich-dzialaja-najlepiej",
    languages: {
      pl: "/pl/rodzaje-wladzy-w-zarzadzaniu-projektami-ktore-z-nich-dzialaja-najlepiej",
      en: "/en/types-of-power-in-project-management-which-work-best"
    }
  }
};

export default function PolishPowerTypesArticlePage() {
  return <PowerTypesArticlePage locale="pl" />;
}
