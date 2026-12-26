import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { ParetoPage } from "@/components/ParetoPage";

const pageMetadata: Metadata = {
  title: "Kalkulator Pareto - analiza 80/20 online | PMbility",
  description:
    "Oblicz udział procentowy, procent skumulowany i kluczowe przyczyny problemów metodą Pareto. Interaktywny kalkulator 80/20 dla Project Managerów.",
  alternates: {
    canonical: "/pl/pareto/",
    languages: {
      pl: "/pl/pareto/",
      en: "/en/pareto/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishParetoCalculatorPage() {
  return <PageContext path="/pl/pareto" title={String(metadata.title)} description={metadata.description || ""}><ParetoPage locale="pl" /></PageContext>;
}
