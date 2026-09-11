import type { Metadata } from "next";
import { PmisArticlePage } from "../../../components/PmisArticlePage";

export const metadata: Metadata = {
  title: "PMIS - system informacyjny w zarządzaniu projektem | PMbility",
  description:
    "Dowiedz się, czym jest Project Management Information System, jakie elementy obejmuje PMIS i jak wspiera kontrolę, raportowanie oraz współpracę w projekcie.",
  alternates: {
    canonical: "/pl/project-management-information-system-pmis-system-informacyjny-w-zarzadzaniu-projektem",
    languages: {
      pl: "/pl/project-management-information-system-pmis-system-informacyjny-w-zarzadzaniu-projektem",
      en: "/en/project-management-information-system-pmis-in-project-management"
    }
  }
};

export default function PolishPmisArticlePage() {
  return <PmisArticlePage locale="pl" />;
}
