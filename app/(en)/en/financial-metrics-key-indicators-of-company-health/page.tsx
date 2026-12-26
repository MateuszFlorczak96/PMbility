import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { FinancialMetricsArticlePage } from "@/components/FinancialMetricsArticlePage";

const pageMetadata: Metadata = {
  title: "Financial metrics - key indicators of company health | PMbility",
  description:
    "Learn the most important financial metrics: revenue, gross profit, net profit, net margin, EBITDA, ROA, ROE, debt ratio, and liquidity.",
  alternates: {
    canonical: "/en/financial-metrics-key-indicators-of-company-health/",
    languages: {
      pl: "/pl/metryki-finansowe-kluczowe-wskazniki-oceny-kondycji-firmy/",
      en: "/en/financial-metrics-key-indicators-of-company-health/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishFinancialMetricsArticlePage() {
  return <PageContext path="/en/financial-metrics-key-indicators-of-company-health" title={String(metadata.title)} description={metadata.description || ""}><FinancialMetricsArticlePage locale="en" /></PageContext>;
}
