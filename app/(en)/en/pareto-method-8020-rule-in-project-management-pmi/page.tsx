import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { ParetoArticlePage } from "@/components/ParetoArticlePage";

const pageMetadata: Metadata = {
  title: "Pareto method in PMI - 80/20 analysis in projects | PMbility",
  description:
    "Learn how to use the Pareto chart and the 80/20 rule in PMI project management, quality analysis, and key issue identification.",
  alternates: {
    canonical: "/en/pareto-method-8020-rule-in-project-management-pmi/",
    languages: {
      pl: "/pl/metoda-pareto-zasada-8020-w-zarzadzaniu-projektami-pmi/",
      en: "/en/pareto-method-8020-rule-in-project-management-pmi/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishParetoArticlePage() {
  return <PageContext path="/en/pareto-method-8020-rule-in-project-management-pmi" title={String(metadata.title)} description={metadata.description || ""}><ParetoArticlePage locale="en" /></PageContext>;
}
