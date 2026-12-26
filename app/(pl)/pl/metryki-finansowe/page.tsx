import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { FinancialMetricsPage } from "@/components/FinancialMetricsPage";

const pageMetadata: Metadata = {
  title: "Kalkulator metryk finansowych | PMbility",
  description:
    "Oblicz zysk brutto, zysk operacyjny, zysk netto, marżę netto, EBITDA, ROA, ROE, wskaźnik zadłużenia i wskaźnik bieżący.",
  alternates: {
    canonical: "/pl/metryki-finansowe/",
    languages: {
      pl: "/pl/metryki-finansowe/",
      en: "/en/financial-metrics/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishFinancialMetricsCalculatorPage() {
  return <PageContext path="/pl/metryki-finansowe" title={String(metadata.title)} description={metadata.description || ""}><FinancialMetricsPage locale="pl" /></PageContext>;
}
