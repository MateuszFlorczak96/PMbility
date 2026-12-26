import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { CalculatorsPage, calculatorsCopy } from "@/components/CalculatorsPage";

const pageMetadata: Metadata = {
  title: calculatorsCopy.pl.metaTitle,
  description: calculatorsCopy.pl.metaDescription,
  alternates: {
    canonical: "/pl/kalkulatory/",
    languages: {
      pl: "/pl/kalkulatory/",
      en: "/en/kalkulatory/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishCalculatorsPage() {
  return <PageContext path="/pl/kalkulatory" title={String(metadata.title)} description={metadata.description || ""}><CalculatorsPage locale="pl" /></PageContext>;
}
