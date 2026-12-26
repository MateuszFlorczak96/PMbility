import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { PmisArticlePage } from "@/components/PmisArticlePage";

const pageMetadata: Metadata = {
  title: "PMIS - system informacyjny w zarządzaniu projektem | PMbility",
  description:
    "Dowiedz się, czym jest Project Management Information System, jakie elementy obejmuje PMIS i jak wspiera kontrolę, raportowanie oraz współpracę w projekcie.",
  alternates: {
    canonical: "/pl/project-management-information-system-pmis-system-informacyjny-w-zarzadzaniu-projektem/",
    languages: {
      pl: "/pl/project-management-information-system-pmis-system-informacyjny-w-zarzadzaniu-projektem/",
      en: "/en/project-management-information-system-pmis-in-project-management/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishPmisArticlePage() {
  return <PageContext path="/pl/project-management-information-system-pmis-system-informacyjny-w-zarzadzaniu-projektem" title={String(metadata.title)} description={metadata.description || ""}><PmisArticlePage locale="pl" /></PageContext>;
}
