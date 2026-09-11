import type { Metadata } from "next";
import { HerzbergArticlePage } from "../../../components/HerzbergArticlePage";

export const metadata: Metadata = {
  title: "Teoria motywacji Herzberga - czynniki higieniczne i motywacyjne | PMbility",
  description:
    "Poznaj teorię motywacji Herzberga, czynniki higieniczne i motywacyjne oraz praktyczne zastosowanie w zarządzaniu zespołem projektowym.",
  alternates: {
    canonical: "/pl/teoria-motywacji-herzberga-jak-skutecznie-motywowac-zespol",
    languages: {
      pl: "/pl/teoria-motywacji-herzberga-jak-skutecznie-motywowac-zespol",
      en: "/en/herzbergs-motivation-theory-how-to-motivate-a-team-effectively"
    }
  }
};

export default function PolishHerzbergArticlePage() {
  return <HerzbergArticlePage locale="pl" />;
}
