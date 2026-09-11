import type { Metadata } from "next";
import { EvmArticlePage } from "../../../components/EvmArticlePage";

export const metadata: Metadata = {
  title: "Earned Value Management (EVM) - formulas and indicators | PMbility",
  description:
    "Learn the Earned Value Management (EVM) formulas and indicators that help monitor project cost and schedule performance.",
  alternates: {
    canonical: "/en/earned-value-management-what-it-is-and-how-it-helps-project-management",
    languages: {
      pl: "/pl/earned-value-management-czym-jest-i-jak-pomaga-w-zarzadzaniu-projektami",
      en: "/en/earned-value-management-what-it-is-and-how-it-helps-project-management"
    }
  }
};

export default function EnglishEvmArticlePage() {
  return <EvmArticlePage locale="en" />;
}
