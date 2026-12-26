import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { ConflictModelsArticlePage } from "@/components/ConflictModelsArticlePage";

const pageMetadata: Metadata = {
  title: "Modele konfliktu wg PMI - 6 strategii | PMbility",
  description:
    "Poznaj 6 strategii zarządzania konfliktem według PMI: konfrontację, kompromis, łagodzenie, przymus, wycofanie i współpracę.",
  alternates: {
    canonical: "/pl/modele-konfliktu-w-zarzadzaniu-projektami-6-strategii-wg-pmi/",
    languages: {
      pl: "/pl/modele-konfliktu-w-zarzadzaniu-projektami-6-strategii-wg-pmi/",
      en: "/en/conflict-models-in-project-management-6-strategies-according-to-pmi/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishConflictModelsArticlePage() {
  return <PageContext path="/pl/modele-konfliktu-w-zarzadzaniu-projektami-6-strategii-wg-pmi" title={String(metadata.title)} description={metadata.description || ""}><ConflictModelsArticlePage locale="pl" /></PageContext>;
}
