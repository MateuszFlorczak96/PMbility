import type { Metadata } from "next";
import { CalculatorsPage, calculatorsCopy } from "../../../components/CalculatorsPage";

export const metadata: Metadata = {
  title: calculatorsCopy.en.metaTitle,
  description: calculatorsCopy.en.metaDescription,
  alternates: {
    canonical: "/en/kalkulatory",
    languages: {
      pl: "/pl/kalkulatory",
      en: "/en/kalkulatory"
    }
  }
};

export default function EnglishCalculatorsPage() {
  return <CalculatorsPage locale="en" />;
}
