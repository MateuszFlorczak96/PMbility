import type { Metadata } from "next";
import { FinancialMetricsArticlePage } from "../../../components/FinancialMetricsArticlePage";

export const metadata: Metadata = {
  title: "Financial metrics - key indicators of company health | PMbility",
  description:
    "Learn the most important financial metrics: revenue, gross profit, net profit, net margin, EBITDA, ROA, ROE, debt ratio, and liquidity.",
  alternates: {
    canonical: "/en/financial-metrics-key-indicators-of-company-health",
    languages: {
      pl: "/pl/metryki-finansowe-kluczowe-wskazniki-oceny-kondycji-firmy",
      en: "/en/financial-metrics-key-indicators-of-company-health"
    }
  }
};

export default function EnglishFinancialMetricsArticlePage() {
  return <FinancialMetricsArticlePage locale="en" />;
}
