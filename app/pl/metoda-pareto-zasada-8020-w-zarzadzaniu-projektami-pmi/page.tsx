import type { Metadata } from "next";
import { ParetoArticlePage } from "../../../components/ParetoArticlePage";

export const metadata: Metadata = {
  title: "Metoda Pareto w PMI - analiza 80/20 w projektach | PMbility",
  description:
    "Dowiedz się, jak wykorzystać wykres Pareto i zasadę 80/20 w zarządzaniu projektami PMI, analizie jakości oraz identyfikacji kluczowych problemów.",
  alternates: {
    canonical: "/pl/metoda-pareto-zasada-8020-w-zarzadzaniu-projektami-pmi",
    languages: {
      pl: "/pl/metoda-pareto-zasada-8020-w-zarzadzaniu-projektami-pmi",
      en: "/en/pareto-method-8020-rule-in-project-management-pmi"
    }
  }
};

export default function PolishParetoArticlePage() {
  return <ParetoArticlePage locale="pl" />;
}
