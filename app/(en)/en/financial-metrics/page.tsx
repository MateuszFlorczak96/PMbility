import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { FinancialMetricsPage } from "@/components/FinancialMetricsPage";

const pageMetadata: Metadata = {
  title: "Financial Metrics Calculator | PMbility",
  description:
    "Calculate gross profit, operating profit, net profit, net margin, EBITDA, ROA, ROE, debt ratio, and current ratio.",
  alternates: {
    canonical: "/en/financial-metrics/",
    languages: {
      pl: "/pl/metryki-finansowe/",
      en: "/en/financial-metrics/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishFinancialMetricsCalculatorPage() {
  return <PageContext path="/en/financial-metrics" title={String(metadata.title)} description={metadata.description || ""}><FinancialMetricsPage locale="en" /></PageContext>;
}
