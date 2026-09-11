import type { Metadata } from "next";
import { ParetoArticlePage } from "../../../components/ParetoArticlePage";

export const metadata: Metadata = {
  title: "Pareto method in PMI - 80/20 analysis in projects | PMbility",
  description:
    "Learn how to use the Pareto chart and the 80/20 rule in PMI project management, quality analysis, and key issue identification.",
  alternates: {
    canonical: "/en/pareto-method-8020-rule-in-project-management-pmi",
    languages: {
      pl: "/pl/metoda-pareto-zasada-8020-w-zarzadzaniu-projektami-pmi",
      en: "/en/pareto-method-8020-rule-in-project-management-pmi"
    }
  }
};

export default function EnglishParetoArticlePage() {
  return <ParetoArticlePage locale="en" />;
}
