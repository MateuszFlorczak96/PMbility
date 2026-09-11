import type { Metadata } from "next";
import { FinancialMetricsArticlePage } from "../../../components/FinancialMetricsArticlePage";

export const metadata: Metadata = {
  title: "Metryki finansowe - kluczowe wskaźniki firmy | PMbility",
  description:
    "Poznaj najważniejsze metryki finansowe: przychody, zysk brutto, zysk netto, marżę netto, EBITDA, ROA, ROE, zadłużenie i płynność.",
  alternates: {
    canonical: "/pl/metryki-finansowe-kluczowe-wskazniki-oceny-kondycji-firmy",
    languages: {
      pl: "/pl/metryki-finansowe-kluczowe-wskazniki-oceny-kondycji-firmy",
      en: "/en/financial-metrics-key-indicators-of-company-health"
    }
  }
};

export default function PolishFinancialMetricsArticlePage() {
  return <FinancialMetricsArticlePage locale="pl" />;
}
