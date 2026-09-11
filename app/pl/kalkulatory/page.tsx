import type { Metadata } from "next";
import { CalculatorsPage, calculatorsCopy } from "../../../components/CalculatorsPage";

export const metadata: Metadata = {
  title: calculatorsCopy.pl.metaTitle,
  description: calculatorsCopy.pl.metaDescription,
  alternates: {
    canonical: "/pl/kalkulatory",
    languages: {
      pl: "/pl/kalkulatory",
      en: "/en/kalkulatory"
    }
  }
};

export default function PolishCalculatorsPage() {
  return <CalculatorsPage locale="pl" />;
}
