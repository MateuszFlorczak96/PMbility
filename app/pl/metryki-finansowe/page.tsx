import type { Metadata } from "next";
import { FinancialMetricsPage } from "../../../components/FinancialMetricsPage";

export const metadata: Metadata = {
  title: "Kalkulator metryk finansowych | PMbility",
  description:
    "Oblicz zysk brutto, zysk operacyjny, zysk netto, marżę netto, EBITDA, ROA, ROE, wskaźnik zadłużenia i wskaźnik bieżący.",
  alternates: {
    canonical: "/pl/metryki-finansowe",
    languages: {
      pl: "/pl/metryki-finansowe",
      en: "/en/financial-metrics"
    }
  }
};

export default function PolishFinancialMetricsCalculatorPage() {
  return <FinancialMetricsPage locale="pl" />;
}
