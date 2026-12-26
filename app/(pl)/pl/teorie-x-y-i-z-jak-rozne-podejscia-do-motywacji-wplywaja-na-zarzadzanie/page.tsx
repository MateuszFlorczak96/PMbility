import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { TheoriesXyzArticlePage } from "@/components/TheoriesXyzArticlePage";

const pageMetadata: Metadata = {
  title: "Teorie X, Y i Z - style zarządzania i motywacji | PMbility",
  description:
    "Poznaj różnice między teorią X, Y i Z w zarządzaniu oraz sprawdź, jak dopasować styl kierowania do zespołu i kultury organizacyjnej.",
  alternates: {
    canonical: "/pl/teorie-x-y-i-z-jak-rozne-podejscia-do-motywacji-wplywaja-na-zarzadzanie/",
    languages: {
      pl: "/pl/teorie-x-y-i-z-jak-rozne-podejscia-do-motywacji-wplywaja-na-zarzadzanie/",
      en: "/en/theories-x-y-and-z-how-motivation-approaches-affect-management/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishTheoriesXyzArticlePage() {
  return <PageContext path="/pl/teorie-x-y-i-z-jak-rozne-podejscia-do-motywacji-wplywaja-na-zarzadzanie" title={String(metadata.title)} description={metadata.description || ""}><TheoriesXyzArticlePage locale="pl" /></PageContext>;
}
