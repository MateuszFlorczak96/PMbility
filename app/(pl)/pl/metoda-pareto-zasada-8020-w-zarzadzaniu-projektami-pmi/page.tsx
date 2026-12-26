import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { ParetoArticlePage } from "@/components/ParetoArticlePage";

const pageMetadata: Metadata = {
  title: "Metoda Pareto w PMI - analiza 80/20 w projektach | PMbility",
  description:
    "Dowiedz się, jak wykorzystać wykres Pareto i zasadę 80/20 w zarządzaniu projektami PMI, analizie jakości oraz identyfikacji kluczowych problemów.",
  alternates: {
    canonical: "/pl/metoda-pareto-zasada-8020-w-zarzadzaniu-projektami-pmi/",
    languages: {
      pl: "/pl/metoda-pareto-zasada-8020-w-zarzadzaniu-projektami-pmi/",
      en: "/en/pareto-method-8020-rule-in-project-management-pmi/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishParetoArticlePage() {
  return <PageContext path="/pl/metoda-pareto-zasada-8020-w-zarzadzaniu-projektami-pmi" title={String(metadata.title)} description={metadata.description || ""}><ParetoArticlePage locale="pl" /></PageContext>;
}
