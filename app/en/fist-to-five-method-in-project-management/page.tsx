import type { Metadata } from "next";
import { FistToFiveArticlePage } from "../../../components/FistToFiveArticlePage";

export const metadata: Metadata = {
  title: "Fist to Five - decision-making method | PMbility",
  description:
    "Learn how the Fist to Five method works, how to interpret the 0-5 scale, and how to use it for fast team decisions.",
  alternates: {
    canonical: "/en/fist-to-five-method-in-project-management",
    languages: {
      pl: "/pl/fist-to-five-metoda-piesc-do-pieciu-w-zarzadzaniu-projektami",
      en: "/en/fist-to-five-method-in-project-management"
    }
  }
};

export default function EnglishFistToFiveArticlePage() {
  return <FistToFiveArticlePage locale="en" />;
}
