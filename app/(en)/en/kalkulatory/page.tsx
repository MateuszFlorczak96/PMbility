import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { CalculatorsPage, calculatorsCopy } from "@/components/CalculatorsPage";

const pageMetadata: Metadata = {
  title: calculatorsCopy.en.metaTitle,
  description: calculatorsCopy.en.metaDescription,
  alternates: {
    canonical: "/en/kalkulatory/",
    languages: {
      pl: "/pl/kalkulatory/",
      en: "/en/kalkulatory/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishCalculatorsPage() {
  return <PageContext path="/en/kalkulatory" title={String(metadata.title)} description={metadata.description || ""}><CalculatorsPage locale="en" /></PageContext>;
}
