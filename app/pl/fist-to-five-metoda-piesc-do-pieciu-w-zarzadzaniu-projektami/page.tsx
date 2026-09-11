import type { Metadata } from "next";
import { FistToFiveArticlePage } from "../../../components/FistToFiveArticlePage";

export const metadata: Metadata = {
  title: "Fist to Five - metoda pięść do pięciu | PMbility",
  description:
    "Dowiedz się, jak działa metoda Fist to Five, jak interpretować skalę 0-5 i jak wykorzystać ją do szybkiego podejmowania decyzji w zespole.",
  alternates: {
    canonical: "/pl/fist-to-five-metoda-piesc-do-pieciu-w-zarzadzaniu-projektami",
    languages: {
      pl: "/pl/fist-to-five-metoda-piesc-do-pieciu-w-zarzadzaniu-projektami",
      en: "/en/fist-to-five-method-in-project-management"
    }
  }
};

export default function PolishFistToFiveArticlePage() {
  return <FistToFiveArticlePage locale="pl" />;
}
