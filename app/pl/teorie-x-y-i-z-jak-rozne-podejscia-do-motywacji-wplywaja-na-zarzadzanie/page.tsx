import type { Metadata } from "next";
import { TheoriesXyzArticlePage } from "../../../components/TheoriesXyzArticlePage";

export const metadata: Metadata = {
  title: "Teorie X, Y i Z - style zarządzania i motywacji | PMbility",
  description:
    "Poznaj różnice między teorią X, Y i Z w zarządzaniu oraz sprawdź, jak dopasować styl kierowania do zespołu i kultury organizacyjnej.",
  alternates: {
    canonical: "/pl/teorie-x-y-i-z-jak-rozne-podejscia-do-motywacji-wplywaja-na-zarzadzanie",
    languages: {
      pl: "/pl/teorie-x-y-i-z-jak-rozne-podejscia-do-motywacji-wplywaja-na-zarzadzanie",
      en: "/en/theories-x-y-and-z-how-motivation-approaches-affect-management"
    }
  }
};

export default function PolishTheoriesXyzArticlePage() {
  return <TheoriesXyzArticlePage locale="pl" />;
}
