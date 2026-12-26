import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { FinancialMetricsArticlePage } from "@/components/FinancialMetricsArticlePage";

const pageMetadata: Metadata = {
  title: "Metryki finansowe - kluczowe wskaźniki firmy | PMbility",
  description:
    "Poznaj najważniejsze metryki finansowe: przychody, zysk brutto, zysk netto, marżę netto, EBITDA, ROA, ROE, zadłużenie i płynność.",
  alternates: {
    canonical: "/pl/metryki-finansowe-kluczowe-wskazniki-oceny-kondycji-firmy/",
    languages: {
      pl: "/pl/metryki-finansowe-kluczowe-wskazniki-oceny-kondycji-firmy/",
      en: "/en/financial-metrics-key-indicators-of-company-health/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishFinancialMetricsArticlePage() {
  return <PageContext path="/pl/metryki-finansowe-kluczowe-wskazniki-oceny-kondycji-firmy" title={String(metadata.title)} description={metadata.description || ""}><FinancialMetricsArticlePage locale="pl" /></PageContext>;
}
