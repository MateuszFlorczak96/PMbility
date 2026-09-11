import type { Metadata } from "next";
import { ParetoPage } from "../../../components/ParetoPage";

export const metadata: Metadata = {
  title: "Pareto Calculator - online 80/20 analysis | PMbility",
  description:
    "Calculate percentage share, cumulative percentage, and key problem causes with the Pareto method. Interactive 80/20 calculator for Project Managers.",
  alternates: {
    canonical: "/en/pareto",
    languages: {
      pl: "/pl/pareto",
      en: "/en/pareto"
    }
  }
};

export default function EnglishParetoCalculatorPage() {
  return <ParetoPage locale="en" />;
}
