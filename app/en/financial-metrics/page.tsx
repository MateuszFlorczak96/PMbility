import type { Metadata } from "next";
import { FinancialMetricsPage } from "../../../components/FinancialMetricsPage";

export const metadata: Metadata = {
  title: "Financial Metrics Calculator | PMbility",
  description:
    "Calculate gross profit, operating profit, net profit, net margin, EBITDA, ROA, ROE, debt ratio, and current ratio.",
  alternates: {
    canonical: "/en/financial-metrics",
    languages: {
      pl: "/pl/metryki-finansowe",
      en: "/en/financial-metrics"
    }
  }
};

export default function EnglishFinancialMetricsCalculatorPage() {
  return <FinancialMetricsPage locale="en" />;
}
