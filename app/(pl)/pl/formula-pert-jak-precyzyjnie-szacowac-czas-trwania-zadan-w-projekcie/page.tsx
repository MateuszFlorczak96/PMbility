import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { PertArticlePage } from "@/components/PertArticlePage";

const pageMetadata: Metadata = {
  title: "PERT - jak dokładnie szacować czas trwania zadań | PMbility",
  description:
    "Dowiedz się, czym jest technika PERT i jak stosować ją w projektach. Poznaj wzory na czas oczekiwany, wariancję i odchylenie standardowe.",
  alternates: {
    canonical: "/pl/formula-pert-jak-precyzyjnie-szacowac-czas-trwania-zadan-w-projekcie/",
    languages: {
      pl: "/pl/formula-pert-jak-precyzyjnie-szacowac-czas-trwania-zadan-w-projekcie/",
      en: "/en/pert-formula-how-to-estimate-task-duration-in-projects/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishPertArticlePage() {
  return <PageContext path="/pl/formula-pert-jak-precyzyjnie-szacowac-czas-trwania-zadan-w-projekcie" title={String(metadata.title)} description={metadata.description || ""}><PertArticlePage locale="pl" /></PageContext>;
}
