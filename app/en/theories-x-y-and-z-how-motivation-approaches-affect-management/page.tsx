import type { Metadata } from "next";
import { TheoriesXyzArticlePage } from "../../../components/TheoriesXyzArticlePage";

export const metadata: Metadata = {
  title: "Theories X, Y, and Z - management and motivation | PMbility",
  description:
    "Learn the differences between theories X, Y, and Z in management and how to adapt leadership style to the team and organizational culture.",
  alternates: {
    canonical: "/en/theories-x-y-and-z-how-motivation-approaches-affect-management",
    languages: {
      pl: "/pl/teorie-x-y-i-z-jak-rozne-podejscia-do-motywacji-wplywaja-na-zarzadzanie",
      en: "/en/theories-x-y-and-z-how-motivation-approaches-affect-management"
    }
  }
};

export default function EnglishTheoriesXyzArticlePage() {
  return <TheoriesXyzArticlePage locale="en" />;
}
