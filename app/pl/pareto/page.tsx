import type { Metadata } from "next";
import { ParetoPage } from "../../../components/ParetoPage";

export const metadata: Metadata = {
  title: "Kalkulator Pareto - analiza 80/20 online | PMbility",
  description:
    "Oblicz udział procentowy, procent skumulowany i kluczowe przyczyny problemów metodą Pareto. Interaktywny kalkulator 80/20 dla Project Managerów.",
  alternates: {
    canonical: "/pl/pareto",
    languages: {
      pl: "/pl/pareto",
      en: "/en/pareto"
    }
  }
};

export default function PolishParetoCalculatorPage() {
  return <ParetoPage locale="pl" />;
}
