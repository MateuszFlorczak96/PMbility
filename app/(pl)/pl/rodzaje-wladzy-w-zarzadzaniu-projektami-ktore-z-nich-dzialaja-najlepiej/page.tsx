import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { PowerTypesArticlePage } from "@/components/PowerTypesArticlePage";

const pageMetadata: Metadata = {
  title: "Rodzaje władzy w zarządzaniu projektami - 5 typów wpływu | PMbility",
  description:
    "Poznaj 5 rodzajów władzy lidera: formalną, referencyjną, ekspercką, nagradzającą i przymusu oraz ich zastosowanie w zarządzaniu projektami.",
  alternates: {
    canonical: "/pl/rodzaje-wladzy-w-zarzadzaniu-projektami-ktore-z-nich-dzialaja-najlepiej/",
    languages: {
      pl: "/pl/rodzaje-wladzy-w-zarzadzaniu-projektami-ktore-z-nich-dzialaja-najlepiej/",
      en: "/en/types-of-power-in-project-management-which-work-best/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishPowerTypesArticlePage() {
  return <PageContext path="/pl/rodzaje-wladzy-w-zarzadzaniu-projektami-ktore-z-nich-dzialaja-najlepiej" title={String(metadata.title)} description={metadata.description || ""}><PowerTypesArticlePage locale="pl" /></PageContext>;
}
