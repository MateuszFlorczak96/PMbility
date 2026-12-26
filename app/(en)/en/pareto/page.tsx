import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { ParetoPage } from "@/components/ParetoPage";

const pageMetadata: Metadata = {
  title: "Pareto Calculator - online 80/20 analysis | PMbility",
  description:
    "Calculate percentage share, cumulative percentage, and key problem causes with the Pareto method. Interactive 80/20 calculator for Project Managers.",
  alternates: {
    canonical: "/en/pareto/",
    languages: {
      pl: "/pl/pareto/",
      en: "/en/pareto/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishParetoCalculatorPage() {
  return <PageContext path="/en/pareto" title={String(metadata.title)} description={metadata.description || ""}><ParetoPage locale="en" /></PageContext>;
}
