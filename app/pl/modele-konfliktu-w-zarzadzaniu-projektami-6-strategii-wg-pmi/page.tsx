import type { Metadata } from "next";
import { ConflictModelsArticlePage } from "../../../components/ConflictModelsArticlePage";

export const metadata: Metadata = {
  title: "Modele konfliktu wg PMI - 6 strategii | PMbility",
  description:
    "Poznaj 6 strategii zarządzania konfliktem według PMI: konfrontację, kompromis, łagodzenie, przymus, wycofanie i współpracę.",
  alternates: {
    canonical: "/pl/modele-konfliktu-w-zarzadzaniu-projektami-6-strategii-wg-pmi",
    languages: {
      pl: "/pl/modele-konfliktu-w-zarzadzaniu-projektami-6-strategii-wg-pmi",
      en: "/en/conflict-models-in-project-management-6-strategies-according-to-pmi"
    }
  }
};

export default function PolishConflictModelsArticlePage() {
  return <ConflictModelsArticlePage locale="pl" />;
}
